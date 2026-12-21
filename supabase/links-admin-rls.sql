-- ============================================================================
-- Recursos para Treinadores – Biblioteca de Basquetebol
-- Políticas de segurança (RLS) OPCIONAIS para a tabela EXISTENTE `links`.
--
-- QUANDO USAR: só se, depois de publicares a nova versão, o login de
-- administrador funcionar mas adicionar/editar/eliminar for recusado por
-- permissões. Se a escrita já funcionar, NÃO precisas de correr isto.
--
-- O que faz:
--   * Leitura pública de `links` (consulta livre, como hoje).
--   * Insert/update/delete apenas para utilizador autenticado marcado
--     como administrador em public.profiles (is_admin = true) OU com o
--     email de administrador indicado abaixo.
--   * NÃO apaga dados, NÃO altera as colunas de `links` e pode ser
--     corrido mais do que uma vez (idempotente).
--
-- ANTES DE CORRER:
--   1. Exporta uma cópia de segurança (site: Área do administrador >
--      Exportar catálogo (JSON); ou Supabase: Table Editor > links >
--      Export).
--   2. Substitui 'SUBSTITUIR-EMAIL-ADMIN@exemplo.pt' pelo teu email de
--      administrador (o mesmo de Authentication > Users), nas três
--      políticas de escrita abaixo. Se preferires usar só a tabela
--      profiles, marca o teu utilizador com o bloco comentado no fim.
--   3. Corre no Supabase: SQL Editor > New query > colar > Run.
--   4. Testa no site: consulta pública sem login e escrita com login.
--
-- Nunca uses a chave service_role no site nem no GitHub.
-- ============================================================================

-- Tabela de perfis (só para marcar quem é administrador; não toca em links)
create table if not exists public.profiles (
  id       uuid primary key references auth.users (id) on delete cascade,
  email    text,
  is_admin boolean not null default false
);

alter table public.profiles enable row level security;

drop policy if exists "profiles: cada utilizador le o seu perfil" on public.profiles;
create policy "profiles: cada utilizador le o seu perfil"
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid());

grant select on public.profiles to authenticated;

-- Tabela existente da Biblioteca atual
alter table public.links enable row level security;

-- Leitura pública (visitantes e administrador)
drop policy if exists "links: leitura publica" on public.links;
create policy "links: leitura publica"
  on public.links
  for select
  to anon, authenticated
  using (true);

-- Escrita apenas para administrador autenticado
drop policy if exists "links: admin insere" on public.links;
create policy "links: admin insere"
  on public.links
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.is_admin
    )
    or (auth.jwt() ->> 'email') = 'SUBSTITUIR-EMAIL-ADMIN@exemplo.pt'
  );

drop policy if exists "links: admin atualiza" on public.links;
create policy "links: admin atualiza"
  on public.links
  for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.is_admin
    )
    or (auth.jwt() ->> 'email') = 'SUBSTITUIR-EMAIL-ADMIN@exemplo.pt'
  )
  with check (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.is_admin
    )
    or (auth.jwt() ->> 'email') = 'SUBSTITUIR-EMAIL-ADMIN@exemplo.pt'
  );

drop policy if exists "links: admin elimina" on public.links;
create policy "links: admin elimina"
  on public.links
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.is_admin
    )
    or (auth.jwt() ->> 'email') = 'SUBSTITUIR-EMAIL-ADMIN@exemplo.pt'
  );

grant select on public.links to anon, authenticated;
grant insert, update, delete on public.links to authenticated;

-- ----------------------------------------------------------------------------
-- Marcar o teu utilizador como administrador (opcional, se usares profiles).
-- Descomenta, substitui o email e corre depois de criares o utilizador em
-- Authentication > Users:
--
-- insert into public.profiles (id, email, is_admin)
-- select id, email, true
-- from auth.users
-- where email = 'SUBSTITUIR-EMAIL-ADMIN@exemplo.pt'
-- on conflict (id) do update
--   set email = excluded.email,
--       is_admin = true;
-- ----------------------------------------------------------------------------
