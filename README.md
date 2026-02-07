# Jarvis AI Personal Assistant

A futuristic, voice-enabled AI personal assistant built with Next.js 14, Supabase, and OpenAI. Designed for fast, streaming conversations and a glassmorphism dashboard UI.

## ✨ Features
- Streaming AI chat with personality engine
- Voice assistant mode with wake word detection
- Task manager with Supabase persistence
- User preferences + memory system
- Google + email authentication via Supabase
- Web search integration (Serper)
- Production-ready architecture for Vercel

## 🧰 Tech Stack
- **Next.js 14** (App Router, Server Routes)
- **TypeScript + Tailwind CSS**
- **ShadCN-inspired UI** components
- **Framer Motion** animations
- **Supabase** (auth + database)
- **OpenAI** GPT + TTS

---

## ✅ Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🔐 Environment Variables
Create a `.env.local` file with:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
SERPER_API_KEY=
```

---

## 🗄️ Supabase Schema
Create the following tables in Supabase:

```sql
create table user_preferences (
  user_id uuid primary key,
  language text,
  voice text,
  wake_word text,
  updated_at timestamp with time zone default now()
);

create table tasks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade,
  title text not null,
  description text,
  due_date timestamp with time zone,
  status text default 'pending',
  created_at timestamp with time zone default now()
);

create table conversation_memory (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade,
  summary text not null,
  created_at timestamp with time zone default now()
);
```

Enable Row Level Security and add policies for authenticated users.

---

## 🔑 API Key Configuration
- **OpenAI:** Used for chat streaming and TTS
- **Serper:** Web search results (optional)

---

## 🚀 Deployment on Vercel
1. Push the repository to GitHub.
2. Import into Vercel.
3. Add all environment variables in Vercel Project Settings.
4. Deploy.

---

## 🧪 Testing & Linting
```bash
npm run lint
npm run test
```

---

## 🧭 Usage
- Log in with email or Google
- Use the **Command Chat** panel for AI conversations
- Toggle the **Voice Orb** to activate listening
- Manage tasks in the **Task Manager**
- Adjust preferences in **User Settings**

---

## 📂 Folder Structure
```
/app
/components
/hooks
/lib
/types
/utils
/styles
```

---

## ⚡ Notes
- Wake word detection relies on the browser SpeechRecognition API.
- Voice playback uses OpenAI TTS (`/api/voice/tts`).
- Web search uses Serper (`/api/web-search`).

