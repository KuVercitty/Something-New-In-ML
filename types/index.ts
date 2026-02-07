export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

export type Task = {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  due_date?: string | null;
  status: 'pending' | 'completed';
  created_at: string;
};
