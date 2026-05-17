import express from "express";
import path from "path";
import cors from "cors";
import xmlrpc from "xmlrpc";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Odoo XML-RPC Helper
  const odooConfig = {
    url: process.env.ODOO_URL || '',
    db: process.env.ODOO_DB || '',
    username: process.env.ODOO_USERNAME || '',
    password: process.env.ODOO_PASSWORD || '',
  };

  const getOdooUid = (config = odooConfig): Promise<number> => {
    return new Promise((resolve, reject) => {
      const common = xmlrpc.createSecureClient({ url: `${config.url}/xmlrpc/2/common` });
      common.methodCall('authenticate', [config.db, config.username, config.password, {}], (err: any, value: any) => {
        if (err) reject(err);
        resolve(value);
      });
    });
  };

  const odooCall = async (model: string, method: string, args: any[] = [], kwargs: any = {}, req?: express.Request) => {
    let db = odooConfig.db;
    let uid: number;
    let password = odooConfig.password;

    const clientUserHeader = req?.headers['x-odoo-user'];
    if (clientUserHeader) {
      try {
        const clientUser = JSON.parse(clientUserHeader as string);
        db = clientUser.db || db;
        uid = clientUser.uid;
      } catch (e) {
        console.error('Failed to parse odoo user header');
      }
    }

    if (!uid!) {
      uid = await getOdooUid({ ...odooConfig, db });
    }

    const models = xmlrpc.createSecureClient({ url: `${odooConfig.url}/xmlrpc/2/object` });
    return new Promise((resolve, reject) => {
      models.methodCall('execute_kw', [db, uid, password, model, method, args, kwargs], (err: any, value: any) => {
        if (err) reject(err);
        resolve(value);
      });
    });
  };

  // API Routes
  app.post("/api/auth/login", async (req, res) => {
    const { username, password, db } = req.body;
    const targetDb = db || odooConfig.db;

    if (!targetDb) {
      return res.status(400).json({ 
        error: "Mohon masukkan nama Database Odoo.",
        showDbField: true
      });
    }

    try {
      const common = xmlrpc.createSecureClient({ url: `${odooConfig.url}/xmlrpc/2/common` });
      common.methodCall('authenticate', [targetDb, username, password, {}], (err: any, uid: any) => {
        if (err) {
          console.error('Odoo Auth Error:', err);
          let errorMessage = err.message || 'Unknown error';
          
          if (errorMessage.includes('database') && errorMessage.includes('does not exist')) {
            errorMessage = `Database "${targetDb}" tidak ditemukan di server Odoo. Pastikan nama database sudah benar di menu Settings > Secrets.`;
          } else if (errorMessage.includes('XML-RPC fault')) {
             errorMessage = `Kesalahan koneksi Odoo (XML-RPC fault). Periksa apakah URL dan Database Name sudah sesuai.`;
          }

          return res.status(500).json({ 
            error: `Gagal terhubung ke Odoo: ${errorMessage}`,
            showDbField: true 
          });
        }
        if (!uid) {
          return res.status(401).json({ error: "Username atau password salah untuk database ini." });
        }
        res.json({ uid, username, db: targetDb });
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/crm/leads", async (req, res) => {
    try {
      const leads = await odooCall('crm.lead', 'search_read', [[]], { fields: ['name', 'partner_id', 'email_from', 'phone', 'expected_revenue', 'stage_id', 'description'] }, req);
      res.json(leads);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/sales/orders", async (req, res) => {
    try {
      const orders = await odooCall('sale.order', 'search_read', [[]], { fields: ['name', 'partner_id', 'amount_total', 'state', 'date_order'] }, req);
      res.json(orders);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/accounting/invoices", async (req, res) => {
    try {
      const invoices = await odooCall('account.move', 'search_read', [[['move_type', '=', 'out_invoice']]], { fields: ['name', 'partner_id', 'amount_total', 'payment_state', 'invoice_date'] }, req);
      res.json(invoices);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/customers", async (req, res) => {
    try {
      const partners = await odooCall('res.partner', 'search_read', [[]], { fields: ['name', 'email', 'phone', 'city', 'country_id'] }, req);
      res.json(partners);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/crm/activities", async (req, res) => {
    try {
      const activities = await odooCall('mail.activity', 'search_read', [[]], { fields: ['res_name', 'summary', 'date_deadline', 'user_id', 'state'] }, req);
      res.json(activities);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/crm/leads", async (req, res) => {
    try {
      const { 
        companyName, 
        contactPerson, 
        phone, 
        email, 
        category, 
        product, 
        value, 
        deadline, 
        notes, 
        source, 
        stageId 
      } = req.body;

      const description = `
Customer Category: ${category || '-'}
Interested Product: ${product || '-'}
Marketing Source: ${source || '-'}
Follow-up Deadline: ${deadline || '-'}

Notes:
${notes || '-'}
      `.trim();

      const odooPayload: any = {
        name: companyName || 'New Opportunity',
        partner_name: companyName,
        contact_name: contactPerson,
        phone: phone,
        email_from: email,
        expected_revenue: parseFloat(value) || 0,
        description: description,
      };

      if (stageId) {
        odooPayload.stage_id = parseInt(stageId);
      }
      if (deadline) {
        odooPayload.date_deadline = deadline;
      }

      const leadId = await odooCall('crm.lead', 'create', [odooPayload], {}, req);
      res.json({ id: leadId, success: true });
    } catch (error: any) {
      console.error('Failed to create lead in Odoo:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/crm/leads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { stage_id } = req.body;
      await odooCall('crm.lead', 'write', [[parseInt(id)], { stage_id: parseInt(stage_id) }], {}, req);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/crm/leads/:id/history", async (req, res) => {
    try {
      const { id } = req.params;
      const messages = await odooCall('mail.message', 'search_read', [[['model', '=', 'crm.lead'], ['res_id', '=', parseInt(id)]]], { fields: ['date', 'body', 'message_type'], order: 'date desc' }, req);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/crm/leads/:id/email", async (req, res) => {
    try {
      const { id } = req.params;
      const { subject, body } = req.body;
      
      await odooCall('crm.lead', 'message_post', [parseInt(id)], { 
        body: body,
        subject: subject,
        message_type: 'email',
        subtype_xmlid: 'mail.mt_comment'
      }, req);
      
      res.json({ success: true });
    } catch (error: any) {
      console.error('Email error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/crm/log-call", async (req, res) => {
    try {
      const { leadId, notes } = req.body;
      
      // Get activity types to find 'call'
      const activityTypes = await odooCall('mail.activity.type', 'search_read', [[['name', 'ilike', 'call']]], { limit: 1 }, req);
      const typeId = activityTypes[0]?.id || 1; // Fallback to 1 if not found

      const activityData = {
        res_id: parseInt(leadId),
        res_model: 'crm.lead',
        activity_type_id: typeId,
        summary: 'Call from CRM App',
        note: notes || 'Call logged from custom interface',
        date_deadline: new Date().toISOString().split('T')[0]
      };

      const activityId = await odooCall('mail.activity', 'create', [activityData], {}, req);
      
      // Also log a message in chatter
      await odooCall('crm.lead', 'message_post', [parseInt(leadId)], { 
        body: notes || 'Made a call',
        subject: 'Call Logged'
      }, req);

      res.json({ id: activityId });
    } catch (error: any) {
      console.error('Log call error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/crm/stages", async (req, res) => {
    try {
      const stages = await odooCall('crm.stage', 'search_read', [[]], { fields: ['name', 'sequence'] }, req);
      res.json(stages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/marketing/campaigns", async (req, res) => {
    try {
      const campaigns = await odooCall('mailing.mailing', 'search_read', [[]], { fields: ['name', 'subject', 'state', 'sent', 'delivered', 'opened', 'clicked'] }, req);
      res.json(campaigns);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
