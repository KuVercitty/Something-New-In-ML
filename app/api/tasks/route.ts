import { NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) {
    return new Response('Missing userId', { status: 400 });
  }

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    return new Response(error.message, { status: 500 });
  }

  return Response.json({ tasks: data });
}

export async function POST(request: NextRequest) {
  const supabase = createSupabaseServerClient();
  const body = await request.json();
  const { userId, title, description, dueDate } = body;

  const { data, error } = await supabase
    .from('tasks')
    .insert({
      user_id: userId,
      title,
      description,
      due_date: dueDate,
      status: 'pending'
    })
    .select()
    .single();

  if (error) {
    return new Response(error.message, { status: 500 });
  }

  return Response.json({ task: data });
}

export async function PATCH(request: NextRequest) {
  const supabase = createSupabaseServerClient();
  const body = await request.json();
  const { id, updates } = body;

  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return new Response(error.message, { status: 500 });
  }

  return Response.json({ task: data });
}

export async function DELETE(request: NextRequest) {
  const supabase = createSupabaseServerClient();
  const body = await request.json();
  const { id } = body;

  const { error } = await supabase.from('tasks').delete().eq('id', id);
  if (error) {
    return new Response(error.message, { status: 500 });
  }

  return Response.json({ ok: true });
}
