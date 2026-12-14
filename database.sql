-- Execute no SQL Editor do Supabase.
-- Antes de usar: substitua professor@escola.com pelo e-mail do professor.
create table if not exists public.participations (
  id bigint generated always as identity primary key,
  nickname text not null check (char_length(nickname) between 2 and 20),
  created_at timestamptz not null default now()
);

alter table public.participations enable row level security;

-- Visitantes podem registrar um apelido fictício, mas não podem ler os registros.
drop policy if exists "public can register participation" on public.participations;
create policy "public can register participation"
on public.participations
for insert
to anon
with check (
  char_length(nickname) between 2 and 20
  and nickname !~* '(@|https?://)'
);

-- Somente o e-mail do professor autorizado pode consultar os registros.
drop policy if exists "authorized teacher can read" on public.participations;
create policy "authorized teacher can read"
on public.participations
for select
to authenticated
using (auth.jwt() ->> 'email' = 'professor@escola.com');

-- Não existe política pública para alterar ou apagar registros.
