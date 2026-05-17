import { useState, useEffect } from 'react';
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface OdooLead {
  id: number;
  name: string;
  partner_id: [number, string] | false;
  email_from: string | false;
  phone: string | false;
  planned_revenue: number;
  stage_id: [number, string];
  description: string | false;
}

export interface OdooOrder {
  id: number;
  name: string;
  partner_id: [number, string];
  amount_total: number;
  state: string;
  date_order: string;
}

export interface OdooInvoice {
  id: number;
  name: string;
  partner_id: [number, string];
  amount_total: number;
  payment_state: string;
  invoice_date: string;
}

export interface OdooCustomer {
  id: number;
  name: string;
  email: string | false;
  phone: string | false;
  city: string | false;
  country_id: [number, string] | false;
}

const getAuthHeaders = () => {
  const user = localStorage.getItem('odoo_user');
  if (user) {
    return { 'x-odoo-user': user };
  }
  return {};
};

export function useOdooLeads() {
  const [leads, setLeads] = useState<OdooLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLeads() {
      try {
        const response = await fetch('/api/crm/leads', {
          headers: getAuthHeaders()
        });
        if (!response.ok) throw new Error('Failed to fetch Odoo leads');
        const data = await response.json();
        setLeads(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLeads();
  }, []);

  return { leads, setLeads, loading, error };
}

export function useOdooSales() {
  const [orders, setOrders] = useState<OdooOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await fetch('/api/sales/orders', {
          headers: getAuthHeaders()
        });
        if (!response.ok) throw new Error('Failed to fetch Odoo orders');
        const data = await response.json();
        setOrders(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  return { orders, loading, error };
}

export function useOdooAccounting() {
  const [invoices, setInvoices] = useState<OdooInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchInvoices() {
      try {
        const response = await fetch('/api/accounting/invoices', {
          headers: getAuthHeaders()
        });
        if (!response.ok) throw new Error('Failed to fetch Odoo invoices');
        const data = await response.json();
        setInvoices(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchInvoices();
  }, []);

  return { invoices, loading, error };
}

export function useOdooCustomers() {
  const [customers, setCustomers] = useState<OdooCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCustomers() {
      try {
        const response = await fetch('/api/customers', {
          headers: getAuthHeaders()
        });
        if (!response.ok) throw new Error('Failed to fetch Odoo customers');
        const data = await response.json();
        setCustomers(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCustomers();
  }, []);

  return { customers, loading, error };
}

export interface OdooCampaign {
  id: number;
  name: string;
  subject: string;
  state: 'draft' | 'in_queue' | 'sending' | 'done';
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
}

export function useOdooMarketing() {
  const [campaigns, setCampaigns] = useState<OdooCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCampaigns() {
      try {
        const response = await fetch('/api/marketing/campaigns', {
          headers: getAuthHeaders()
        });
        if (!response.ok) throw new Error('Failed to fetch Odoo campaigns');
        const data = await response.json();
        setCampaigns(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCampaigns();
  }, []);

  return { campaigns, loading, error };
}

export interface OdooActivity {
  id: number;
  res_name: string;
  summary: string | false;
  date_deadline: string;
  user_id: [number, string];
  state: string;
}

export function useOdooActivities() {
  const [activities, setActivities] = useState<OdooActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchActivities() {
      try {
        const response = await fetch('/api/crm/activities', {
          headers: getAuthHeaders()
        });
        if (!response.ok) throw new Error('Failed to fetch Odoo activities');
        const data = await response.json();
        setActivities(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchActivities();
  }, []);

  return { activities, loading, error };
}

export interface OdooStage {
  id: number;
  name: string;
  sequence: number;
}

export function useOdooStages() {
  const [stages, setStages] = useState<OdooStage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStages() {
      try {
        const response = await fetch('/api/crm/stages', {
          headers: getAuthHeaders()
        });
        if (!response.ok) throw new Error('Failed to fetch CRM stages');
        const data = await response.json();
        setStages(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchStages();
  }, []);

  return { stages, loading, error };
}

export async function logOdooCall(leadId: string, notes: string) {
  const response = await fetch('/api/crm/log-call', {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ leadId, notes })
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to log call to Odoo');
  }
  const result = await response.json();

  // Dual-sync: write to Firebase
  try {
    await addDoc(collection(db, 'crm_activities'), {
      leadId,
      notes,
      type: 'Call',
      createdAt: serverTimestamp()
    });
  } catch (err) {
    console.warn('Firebase sync failed (log call)', err);
  }

  return result;
}

export async function logOdooEmail(leadId: string, subject: string, body: string) {
  const response = await fetch(`/api/crm/leads/${leadId}/email`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ subject, body })
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to send email via Odoo');
  }
  const result = await response.json();

  // Dual-sync: write to Firebase
  try {
    await addDoc(collection(db, 'crm_activities'), {
      leadId,
      notes: `Subject: ${subject}\n\n${body}`,
      type: 'Email',
      createdAt: serverTimestamp()
    });
  } catch (err) {
    console.warn('Firebase sync failed (log email)', err);
  }

  return result;
}

export async function updateLeadStage(leadId: string, stageId: string) {
  const response = await fetch(`/api/crm/leads/${leadId}`, {
    method: 'PUT',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ stage_id: stageId })
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to update lead stage');
  }
  const result = await response.json();

  // Dual-sync: update in Firebase
  try {
    // Assuming document ID is the same as leadId or we query by odooId.
    // For simplicity, we just save a log to an updates collection since we didn't store the firestore doc ID.
    await addDoc(collection(db, 'crm_stage_updates'), {
      leadId,
      stageId,
      updatedAt: serverTimestamp()
    });
  } catch (err) {
    console.warn('Firebase sync failed (update stage)', err);
  }

  return result;
}

export async function createOdooLead(dealData: any) {
  const response = await fetch('/api/crm/leads', {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dealData)
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create lead in Odoo');
  }
  const result = await response.json();

  // Dual-sync: write to Firebase
  try {
    await addDoc(collection(db, 'crm_leads'), {
      ...dealData,
      odooId: result.id,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    console.warn('Firebase sync failed (create lead)', err);
  }

  return result;
}
