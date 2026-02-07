'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import type { Task } from '@/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const TaskManager = () => {
  const supabase = createSupabaseBrowserClient();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    const { data } = await supabase.auth.getSession();
    const userId = data.session?.user.id;
    if (!userId) return;

    const response = await fetch(`/api/tasks?userId=${userId}`);
    const payload = await response.json();
    setTasks(payload.tasks ?? []);
  };

  useEffect(() => {
    loadTasks().catch(() => toast.error('Unable to load tasks.'));
  }, []);

  const handleAddTask = async () => {
    if (!title.trim()) return;
    setLoading(true);

    const { data } = await supabase.auth.getSession();
    const userId = data.session?.user.id;
    if (!userId) {
      toast.error('Please sign in again.');
      setLoading(false);
      return;
    }

    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, title })
    });

    setLoading(false);
    if (!response.ok) {
      toast.error('Failed to add task.');
      return;
    }

    setTitle('');
    await loadTasks();
  };

  const toggleTask = async (task: Task) => {
    const response = await fetch('/api/tasks', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: task.id, updates: { status: task.status === 'pending' ? 'completed' : 'pending' } })
    });

    if (!response.ok) {
      toast.error('Unable to update task.');
      return;
    }

    await loadTasks();
  };

  return (
    <Card className="glass-panel space-y-4 p-6">
      <div>
        <h3 className="text-lg font-semibold">Task Manager</h3>
        <p className="text-xs text-white/50">Automations and reminders.</p>
      </div>
      <div className="flex gap-2">
        <Input
          placeholder="Add a new task"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <Button onClick={handleAddTask} disabled={loading}>
          Add
        </Button>
      </div>
      <div className="space-y-3">
        {tasks.length === 0 && (
          <p className="text-xs text-white/40">No tasks yet.</p>
        )}
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => toggleTask(task)}
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm"
          >
            <span>
              <span className="font-medium">{task.title}</span>
              <span className="block text-xs text-white/50">
                {task.status === 'completed' ? 'Completed' : 'Pending'}
              </span>
            </span>
            <span
              className={`h-2 w-2 rounded-full ${
                task.status === 'completed' ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
          </button>
        ))}
      </div>
    </Card>
  );
};
