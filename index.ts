export type Priority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  title: string;
  client: string;
  deadline: string;
  countdown: string;
  priority: Priority;
  status: TaskStatus;
  assignedTo: string;
  notes?: string;
  crmStage?: string;
  completedAt?: string;
  ownerId?: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface Deal {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  value: string;
  status: string;
  owner: string;
  lastContacted?: string;
  history: Array<{
    date: string;
    type: 'Call' | 'Email' | 'Meeting' | 'Note';
    note: string;
  }>;
  ownerId?: string;
  stageId?: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface PipelineStage {
  id: string;
  name: string;
  deals: Deal[];
}

export interface activity {
  id: string;
  text: string;
  time: string;
  icon: string;
}

export interface KPI {
  label: string;
  value: string;
  trend: string;
  isPositive: boolean;
  icon: string;
}
