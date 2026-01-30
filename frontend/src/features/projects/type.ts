export type Project = {
  id: number;
  name: string;
  manager_id: string;
  start_date: string;
  end_date: string;
  status: string;
  created_at: string;
  updated_at: string;
  issues: Issue[];
};

export type Issue = {
  id: number;
  project_id: number;
  title: string;
  description: string;
  type: string;
  status: string;
  priority: number;
  assigned_id: number;
  working_hours: string;
  created_at: string;
  updated_at: string;
};
