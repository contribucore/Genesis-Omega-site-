-- Per-account chat quotas. This table and its function are server-only.
create table if not exists public.genesis_chat_usage_limits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  minute_window timestamptz not null,
  minute_count integer not null default 0 check (minute_count >= 0),
  day_window date not null,
  day_count integer not null default 0 check (day_count >= 0),
  updated_at timestamptz not null default now()
);
alter table public.genesis_chat_usage_limits enable row level security;
revoke all on public.genesis_chat_usage_limits from anon, authenticated;
grant all on public.genesis_chat_usage_limits to service_role;

create or replace function public.consume_genesis_chat_quota(p_user_id uuid, p_now timestamptz default now())
returns table (allowed boolean, retry_after_seconds integer, reason text)
language plpgsql security definer set search_path = public
as $$
declare
  v_minute timestamptz := date_trunc('minute', p_now);
  v_day date := (p_now at time zone 'UTC')::date;
  v_minute_count integer;
  v_day_count integer;
begin
  if p_user_id is null then
    return query select false, 60, 'invalid_user';
    return;
  end if;
  insert into public.genesis_chat_usage_limits
    (user_id, minute_window, minute_count, day_window, day_count, updated_at)
  values (p_user_id, v_minute, 1, v_day, 1, p_now)
  on conflict (user_id) do update set
    minute_count = case when public.genesis_chat_usage_limits.minute_window = excluded.minute_window
      then public.genesis_chat_usage_limits.minute_count + 1 else 1 end,
    minute_window = excluded.minute_window,
    day_count = case when public.genesis_chat_usage_limits.day_window = excluded.day_window
      then public.genesis_chat_usage_limits.day_count + 1 else 1 end,
    day_window = excluded.day_window,
    updated_at = excluded.updated_at
  returning minute_count, day_count into v_minute_count, v_day_count;
  if v_minute_count > 10 then
    return query select false, greatest(1, 60 - extract(second from p_now)::integer), 'per_minute_limit';
  elsif v_day_count > 100 then
    return query select false,
      greatest(1, extract(epoch from ((date_trunc('day', p_now at time zone 'UTC') + interval '1 day') at time zone 'UTC' - p_now))::integer),
      'daily_limit';
  else
    return query select true, 0, 'ok';
  end if;
end;
$$;
revoke all on function public.consume_genesis_chat_quota(uuid, timestamptz) from public, anon, authenticated;
grant execute on function public.consume_genesis_chat_quota(uuid, timestamptz) to service_role;
