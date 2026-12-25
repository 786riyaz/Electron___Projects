-- Partial progress for tasks (already applied if you ran your own migration)
alter table public.tasks
  add column if not exists progress_done  smallint,
  add column if not exists progress_total smallint;
alter table public.tasks drop constraint if exists tasks_progress_check;
update public.tasks set progress_done = least(90, round(progress_done * 10.0 / progress_total) * 10), progress_total = 100
where progress_total is not null and progress_total <> 100;
alter table public.tasks add constraint tasks_progress_check check (
  (progress_done is null and progress_total is null) or
  (progress_total between 2 and 100 and progress_done between 1 and progress_total - 1)
);
