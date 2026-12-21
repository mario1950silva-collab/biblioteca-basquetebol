-- ============================================================================
-- ⚠️ EVOLUÇÃO OPCIONAL FUTURA — NÃO CORRER PARA ARRANCAR.
-- A nova versão funciona sobre a tabela EXISTENTE `links` do projeto
-- Supabase atual, preservando todos os recursos. Este ficheiro só faz
-- sentido numa evolução futura para uma tabela `resources` com ficha
-- completa (escalão, tema, autor/fonte, etiquetas, estado...), depois de
-- planear a migração dos dados de `links`. Ver README.md.
-- ============================================================================

-- ============================================================================
-- Recursos para Treinadores – Biblioteca de Basquetebol
-- Estrutura da base de dados no Supabase.
--
-- Como usar (ver README.md para o passo a passo completo):
--   1. No Supabase, abre SQL Editor > New query.
--   2. Cola todo este ficheiro e prime Run.
--   3. Depois corre supabase/seed.sql para carregar o catálogo inicial.
--   4. Cria o teu utilizador em Authentication > Users e marca-o como
--      administrador com o bloco comentado no fim deste ficheiro.
--
-- Segurança: a leitura pública só vê recursos publicados. Adicionar, editar,
-- eliminar e ver rascunhos é reservado a utilizadores autenticados marcados
-- como administradores na tabela profiles. Nunca uses a chave service_role
-- no site nem no GitHub.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- Tabela de recursos da biblioteca
-- ----------------------------------------------------------------------------
create table if not exists public.resources (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  category    text not null check (category in ('Vídeos', 'Artigos', 'Exercícios', 'Formação')),
  area        text not null check (area in (
                'Minibasquetebol',
                'Técnica individual',
                'Tática individual e coletiva',
                'Preparação física',
                'Scouting e análise de jogo',
                'Avaliação e testes',
                'Planeamento e metodologia',
                'Regulamentos e documentação'
              )),
  age_group   text not null,
  theme       text not null,
  description text not null,
  url         text,
  author      text not null default 'Mário Silva',
  format      text,
  tags        text[] not null default '{}',
  featured    boolean not null default false,
  status      text not null default 'draft' check (status in ('draft', 'published')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint resources_slug_formato check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint resources_url_formato check (url is null or url ~ '^https?://')
);

comment on table public.resources is 'Recursos da Biblioteca de Basquetebol (vídeos, artigos, exercícios e formação).';
comment on column public.resources.slug is 'Identificador curto e único, ex.: lancamento-na-passada.';
comment on column public.resources.status is 'draft = rascunho (só administrador); published = consulta livre.';
comment on column public.resources.url is 'Link público do recurso; null enquanto estiver «link a ligar».';

-- ----------------------------------------------------------------------------
-- Perfis: quem é administrador
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  email      text,
  is_admin   boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Perfil de cada utilizador autenticado; is_admin=true pode gerir a biblioteca.';

-- ----------------------------------------------------------------------------
-- Atualização automática de updated_at
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists resources_set_updated_at on public.resources;
create trigger resources_set_updated_at
  before update on public.resources
  for each row execute function public.set_updated_at();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Índices para pesquisa e filtros
-- ----------------------------------------------------------------------------
create index if not exists resources_status_idx     on public.resources (status);
create index if not exists resources_category_idx   on public.resources (category);
create index if not exists resources_area_idx       on public.resources (area);
create index if not exists resources_age_group_idx  on public.resources (age_group);
create index if not exists resources_theme_idx      on public.resources (theme);
create index if not exists resources_featured_idx   on public.resources (featured);
create index if not exists resources_created_at_idx on public.resources (created_at desc);
create index if not exists resources_tags_idx       on public.resources using gin (tags);

-- ----------------------------------------------------------------------------
-- Função auxiliar: o utilizador atual é administrador?
-- security definer para poder ler profiles sem cair em recursão de RLS.
-- ----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_admin = true
  );
$$;

-- ----------------------------------------------------------------------------
-- Row Level Security
-- ----------------------------------------------------------------------------
alter table public.resources enable row level security;
alter table public.profiles  enable row level security;

-- Permissões base (a RLS abaixo é que decide linha a linha).
grant select on public.resources to anon, authenticated;
grant insert, update, delete on public.resources to authenticated;
grant select on public.profiles to authenticated;

-- Recursos: leitura pública apenas dos publicados; administrador vê tudo.
drop policy if exists "resources leitura publica publicados" on public.resources;
create policy "resources leitura publica publicados"
  on public.resources
  for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

-- Recursos: só o administrador adiciona.
drop policy if exists "resources insert admin" on public.resources;
create policy "resources insert admin"
  on public.resources
  for insert
  to authenticated
  with check (public.is_admin());

-- Recursos: só o administrador edita.
drop policy if exists "resources update admin" on public.resources;
create policy "resources update admin"
  on public.resources
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Recursos: só o administrador elimina.
drop policy if exists "resources delete admin" on public.resources;
create policy "resources delete admin"
  on public.resources
  for delete
  to authenticated
  using (public.is_admin());

-- Perfis: cada utilizador lê o seu perfil; o administrador lê todos.
-- Não há política de insert/update para utilizadores comuns, por isso
-- ninguém se consegue promover a administrador a partir do site.
drop policy if exists "profiles leitura propria ou admin" on public.profiles;
create policy "profiles leitura propria ou admin"
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

-- ============================================================================
-- MARCAR O ADMINISTRADOR (fazer uma vez, depois de criar a conta)
-- ----------------------------------------------------------------------------
-- 1. No Supabase: Authentication > Users > Add user, cria a tua conta com
--    email e palavra-passe (confirma o email se for pedido).
-- 2. Volta ao SQL Editor, retira os "--" das linhas abaixo, substitui
--    o-teu-email@exemplo.pt pelo email dessa conta e prime Run.
--
-- insert into public.profiles (id, email, is_admin)
-- select id, email, true
-- from auth.users
-- where email = 'o-teu-email@exemplo.pt'
-- on conflict (id) do update
--   set email = excluded.email,
--       is_admin = true;
--
-- 3. Confirma com:  select email, is_admin from public.profiles;
--    Deves ver o teu email com is_admin = true.
-- ============================================================================
