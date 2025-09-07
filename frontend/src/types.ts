export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'doing' | 'done';
  created_at: string;
  updated_at: string;
}

export interface TaskCreate {
  title: string;
  description?: string;
}

export interface TaskUpdate {
  title?: string;
  description?: string;
  status?: 'todo' | 'doing' | 'done';
}

export interface AIAnalysisRequest {
  text: string;
  type: 'rewrite' | 'summarize' | 'prioritize';
}

export interface AIAnalysisResponse {
  result: string;
  type: string;
}

export interface Column {
  id: 'todo' | 'doing' | 'done';
  title: string;
  color: string;
}
