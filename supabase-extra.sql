-- إضافات اختيارية: تقدم الطالب ودالة تغيير الصلاحيات
create table if not exists public.student_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 points integer not null default 0 check (points >= 0),
 completed_lessons text[] not null default '{}',
 attempts integer not null default 0 check (attempts >= 0),
 updated_at timestamptz not null default now()
);
alter table public.student_progress enable row level security;

drop policy if exists "students read own progress or staff" on public.student_progress;
create policy "students read own progress or staff" on public.student_progress for select to authenticated
 using (user_id = auth.uid() or public.my_role() in ('owner','developer','moderator'));
drop policy if exists "students insert own progress" on public.student_progress;
create policy "students insert own progress" on public.student_progress for insert to authenticated
 with check (user_id = auth.uid());
drop policy if exists "students update own progress" on public.student_progress;
create policy "students update own progress" on public.student_progress for update to authenticated
 using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.set_user_role(target_user uuid, new_role text)
returns void language plpgsql security definer set search_path=public as $$
begin
 if public.my_role() <> 'owner' then raise exception 'Only owner can change roles'; end if;
 if new_role not in ('owner','developer','moderator','student') then raise exception 'Invalid role'; end if;
 update public.profiles set role=new_role where id=target_user;
 if not found then raise exception 'Profile not found'; end if;
end; $$;
revoke all on function public.set_user_role(uuid,text) from public;
grant execute on function public.set_user_role(uuid,text) to authenticated;
