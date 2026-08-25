create table tarefas (
  id bigint generated always as identity primary key,
  titulo text not null,
  concluida bool default false,
  created_at timestamptz default now()
);

alter table tarefas enable row level security;

create policy "anon full access (dev)"
on tarefas
for all
to anon
using (true)
with check (true);
