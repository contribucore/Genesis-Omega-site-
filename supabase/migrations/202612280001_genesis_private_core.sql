-- Genesis Omega private core foundation.
-- User-owned records are protected by PostgreSQL Row Level Security.
create table if not exists public.genesis_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New conversation',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint genesis_conversations_id_user_unique unique (id, user_id)
);
create index if not exists genesis_conversations_user_updated_idx
  on public.genesis_conversations (user_id, updated_at desc);

create table if not exists public.genesis_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  constraint genesis_messages_conversation_owner_fk
    foreign key (conversation_id, user_id)
    references public.genesis_conversations(id, user_id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null check (char_length(content) between 1 and 20000),
  created_at timestamptz not null default now()
);
create index if not exists genesis_messages_conversation_created_idx
  on public.genesis_messages (conversation_id, created_at asc);

alter table public.genesis_conversations enable row level security;
alter table public.genesis_messages enable row level security;

create policy "Users can read their own conversations"
  on public.genesis_conversations for select using (auth.uid() = user_id);
create policy "Users can create their own conversations"
  on public.genesis_conversations for insert with check (auth.uid() = user_id);
create policy "Users can update their own conversations"
  on public.genesis_conversations for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can delete their own conversations"
  on public.genesis_conversations for delete using (auth.uid() = user_id);

create policy "Users can read their own messages"
  on public.genesis_messages for select using (auth.uid() = user_id);
create policy "Users can add their own user messages"
  on public.genesis_messages for insert with check (auth.uid() = user_id and role = 'user');
create policy "Users can delete their own messages"
  on public.genesis_messages for delete using (auth.uid() = user_id);
-- No anonymous/public access policies are created.
