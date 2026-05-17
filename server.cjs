var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_cors = __toESM(require("cors"), 1);
var import_xmlrpc = __toESM(require("xmlrpc"), 1);
var import_vite = require("vite");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use((0, import_cors.default)());
  app.use(import_express.default.json());
  const odooConfig = {
    url: process.env.ODOO_URL || "",
    db: process.env.ODOO_DB || "",
    username: process.env.ODOO_USERNAME || "",
    password: process.env.ODOO_PASSWORD || ""
  };
  const getOdooUid = (config = odooConfig) => {
    return new Promise((resolve, reject) => {
      const common = import_xmlrpc.default.createSecureClient({ url: `${config.url}/xmlrpc/2/common` });
      common.methodCall("authenticate", [config.db, config.username, config.password, {}], (err, value) => {
        if (err) reject(err);
        resolve(value);
      });
    });
  };
  const odooCall = async (model, method, args = [], kwargs = {}, req) => {
    let db = odooConfig.db;
    let uid;
    let password = odooConfig.password;
    const clientUserHeader = req?.headers["x-odoo-user"];
    if (clientUserHeader) {
      try {
        const clientUser = JSON.parse(clientUserHeader);
        db = clientUser.db || db;
        uid = clientUser.uid;
      } catch (e) {
        console.error("Failed to parse odoo user header");
      }
    }
    if (!uid) {
      uid = await getOdooUid({ ...odooConfig, db });
    }
    const models = import_xmlrpc.default.createSecureClient({ url: `${odooConfig.url}/xmlrpc/2/object` });
    return new Promise((resolve, reject) => {
      models.methodCall("execute_kw", [db, uid, password, model, method, args, kwargs], (err, value) => {
        if (err) reject(err);
        resolve(value);
      });
    });
  };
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
      const common = import_xmlrpc.default.createSecureClient({ url: `${odooConfig.url}/xmlrpc/2/common` });
      common.methodCall("authenticate", [targetDb, username, password, {}], (err, uid) => {
        if (err) {
          console.error("Odoo Auth Error:", err);
          let errorMessage = err.message || "Unknown error";
          if (errorMessage.includes("database") && errorMessage.includes("does not exist")) {
            errorMessage = `Database "${targetDb}" tidak ditemukan di server Odoo. Pastikan nama database sudah benar di menu Settings > Secrets.`;
          } else if (errorMessage.includes("XML-RPC fault")) {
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
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/crm/leads", async (req, res) => {
    try {
      const leads = await odooCall("crm.lead", "search_read", [[]], { fields: ["name", "partner_id", "email_from", "phone", "expected_revenue", "stage_id", "description"] }, req);
      res.json(leads);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/sales/orders", async (req, res) => {
    try {
      const orders = await odooCall("sale.order", "search_read", [[]], { fields: ["name", "partner_id", "amount_total", "state", "date_order"] }, req);
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/accounting/invoices", async (req, res) => {
    try {
      const invoices = await odooCall("account.move", "search_read", [[["move_type", "=", "out_invoice"]]], { fields: ["name", "partner_id", "amount_total", "payment_state", "invoice_date"] }, req);
      res.json(invoices);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/customers", async (req, res) => {
    try {
      const partners = await odooCall("res.partner", "search_read", [[]], { fields: ["name", "email", "phone", "city", "country_id"] }, req);
      res.json(partners);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/crm/activities", async (req, res) => {
    try {
      const activities = await odooCall("mail.activity", "search_read", [[]], { fields: ["res_name", "summary", "date_deadline", "user_id", "state"] }, req);
      res.json(activities);
    } catch (error) {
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
Customer Category: ${category || "-"}
Interested Product: ${product || "-"}
Marketing Source: ${source || "-"}
Follow-up Deadline: ${deadline || "-"}

Notes:
${notes || "-"}
      `.trim();
      const odooPayload = {
        name: companyName || "New Opportunity",
        partner_name: companyName,
        contact_name: contactPerson,
        phone,
        email_from: email,
        expected_revenue: parseFloat(value) || 0,
        description
      };
      if (stageId) {
        odooPayload.stage_id = parseInt(stageId);
      }
      if (deadline) {
        odooPayload.date_deadline = deadline;
      }
      const leadId = await odooCall("crm.lead", "create", [odooPayload], {}, req);
      res.json({ id: leadId, success: true });
    } catch (error) {
      console.error("Failed to create lead in Odoo:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app.put("/api/crm/leads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { stage_id } = req.body;
      await odooCall("crm.lead", "write", [[parseInt(id)], { stage_id: parseInt(stage_id) }], {}, req);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/crm/leads/:id/history", async (req, res) => {
    try {
      const { id } = req.params;
      const messages = await odooCall("mail.message", "search_read", [[["model", "=", "crm.lead"], ["res_id", "=", parseInt(id)]]], { fields: ["date", "body", "message_type"], order: "date desc" }, req);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app.post("/api/crm/leads/:id/email", async (req, res) => {
    try {
      const { id } = req.params;
      const { subject, body } = req.body;
      await odooCall("crm.lead", "message_post", [parseInt(id)], {
        body,
        subject,
        message_type: "email",
        subtype_xmlid: "mail.mt_comment"
      }, req);
      res.json({ success: true });
    } catch (error) {
      console.error("Email error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app.post("/api/crm/log-call", async (req, res) => {
    try {
      const { leadId, notes } = req.body;
      const activityTypes = await odooCall("mail.activity.type", "search_read", [[["name", "ilike", "call"]]], { limit: 1 }, req);
      const typeId = activityTypes[0]?.id || 1;
      const activityData = {
        res_id: parseInt(leadId),
        res_model: "crm.lead",
        activity_type_id: typeId,
        summary: "Call from CRM App",
        note: notes || "Call logged from custom interface",
        date_deadline: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
      };
      const activityId = await odooCall("mail.activity", "create", [activityData], {}, req);
      await odooCall("crm.lead", "message_post", [parseInt(leadId)], {
        body: notes || "Made a call",
        subject: "Call Logged"
      }, req);
      res.json({ id: activityId });
    } catch (error) {
      console.error("Log call error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/crm/stages", async (req, res) => {
    try {
      const stages = await odooCall("crm.stage", "search_read", [[]], { fields: ["name", "sequence"] }, req);
      res.json(stages);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/marketing/campaigns", async (req, res) => {
    try {
      const campaigns = await odooCall("mailing.mailing", "search_read", [[]], { fields: ["name", "subject", "state", "sent", "delivered", "opened", "clicked"] }, req);
      res.json(campaigns);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
