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
-- Catálogo inicial (14 recursos).
--
-- Corre este ficheiro no SQL Editor do Supabase DEPOIS de schema.sql.
-- É idempotente: podes corrê-lo mais do que uma vez sem duplicar recursos,
-- porque cada recurso é identificado pelo slug (upsert).
--
-- Recursos com status 'published' e link público ficam logo visíveis.
-- Recursos com status 'draft' e url null são fichas «link a ligar»: só o
-- administrador os vê, até lhes ligares o endereço público e os publicares
-- na área do administrador do site.
-- ============================================================================

insert into public.resources
  (slug, title, category, area, age_group, theme, description, url, author, format, tags, featured, status)
values
  ('o-ensino-ecologico-do-lancamento-na-passada', 'O ensino ecológico do lançamento na passada', 'Artigos', 'Técnica individual', 'Minibasquetebol e formação', 'Lançamento na passada', 'Ensinar o lançamento na passada a partir de uma referência de coordenação estável, progredindo depois para a variabilidade e a adaptação ao jogo, em vez de impor um padrão rígido de apoios.', 'https://mriosilva.substack.com/p/o-ensino-ecologico-do-lancamento', 'Mário Silva', 'Artigo online', array['ensino ecológico', 'lançamento na passada', 'coordenação', 'zero step']::text[], true, 'published'),
  ('os-dados-nao-treinam-jogadores-os-treinadores-sim', 'Os dados não treinam jogadores. Os treinadores, sim!', 'Artigos', 'Avaliação e testes', 'Sub-14', 'Avaliação e análise do jogo', 'Como transformar o boxscore de um jogo Sub-14 em análise, prioridades de treino e objetivos mensuráveis, sem reduzir o jogador aos números.', 'https://mriosilva.substack.com/p/os-dados-nao-treinam-jogadores-os', 'Mário Silva', 'Artigo online', array['boxscore', 'avaliação', 'análise de jogo', 'prioridades de treino']::text[], true, 'published'),
  ('formar-no-jogo-livro', 'Formar no Jogo — Ideias e práticas para treinadores de basquetebol de formação', 'Formação', 'Planeamento e metodologia', 'Treinadores e formadores', 'Formação de treinadores', 'Livro sobre formar jogadores e treinadores: o treinador, como se aprende, o jogo no treino, formar treinadores e organizar a formação. A vitória pode ser o objetivo da competição, mas a evolução é o objetivo permanente da formação.', 'https://www.amazon.es/-/pt/dp/B0HVCT1PNH/', 'Mário Silva', 'Livro', array['formação', 'metodologia', 'treinadores', 'livro']::text[], true, 'published'),
  ('formar-no-jogo-video', 'Formar no Jogo — vídeo de apresentação do livro', 'Vídeos', 'Planeamento e metodologia', 'Treinadores e formadores', 'Formação de treinadores', 'Vídeo curto de apresentação do livro «Formar no Jogo» e da sua ideia central para o basquetebol de formação.', 'https://www.instagram.com/reel/DhKcgxapTIN/', 'Mário Silva', 'Vídeo curto', array['livro', 'formação', 'apresentação']::text[], false, 'published'),
  ('os-dados-nao-treinam-jogadores-video', 'Os dados não treinam jogadores — vídeo do artigo', 'Vídeos', 'Avaliação e testes', 'Sub-14', 'Avaliação e análise do jogo', 'Vídeo curto de apresentação do artigo sobre como usar os dados e o boxscore ao serviço do treino Sub-14.', 'https://www.instagram.com/reel/DhHmXHVPDVd/', 'Mário Silva', 'Vídeo curto', array['boxscore', 'avaliação', 'Sub-14']::text[], false, 'published'),
  ('documento-treinadores-lancamento-na-passada', 'Documento para treinadores — Lançamento na passada', 'Exercícios', 'Técnica individual', 'Minibasquetebol e formação', 'Lançamento na passada', 'Documento de apoio ao treinador para ensinar o lançamento na passada com progressão, variabilidade e ligação ao jogo. Link público ainda por ligar.', null, 'Mário Silva', 'Documento PDF', array['lançamento na passada', 'progressão', 'ensino ecológico']::text[], false, 'draft'),
  ('documento-treinadores-lancamento-exterior', 'Documento para treinadores — Lançamento exterior', 'Exercícios', 'Técnica individual', 'Formação', 'Lançamento exterior', 'Documento de apoio ao treinador sobre o ensino do lançamento exterior, com progressão prática e exercícios para o pavilhão. Link público ainda por ligar.', null, 'Mário Silva', 'Documento PDF', array['lançamento exterior', 'tiro', 'progressão']::text[], false, 'draft'),
  ('dossier-avaliacao-u14-sub12-curso-grau-1', 'Dossier de avaliação U14 e Sub-12 — Curso de Treinadores Grau 1', 'Formação', 'Avaliação e testes', 'Sub-14 e Sub-12', 'Avaliação e análise do jogo', 'Dossier de formação com o método de avaliação U14 a partir do boxscore e a versão simplificada para o minibasquetebol Sub-12. Link público ainda por ligar.', null, 'Mário Silva', 'Documento PDF', array['avaliação', 'boxscore', 'curso de treinadores', 'minibasquetebol']::text[], false, 'draft'),
  ('ficha-avaliacao-sub12-minibasquetebol', 'Ficha de avaliação Sub-12 — Minibasquetebol', 'Formação', 'Minibasquetebol', 'Sub-12', 'Avaliação e análise do jogo', 'Ficha simples de observação e avaliação no minibasquetebol, sem rankings nem estatísticas individuais, centrada em sinais coletivos e numa prioridade de treino. Link público ainda por ligar.', null, 'Mário Silva', 'Documento PDF', array['minibasquetebol', 'avaliação', 'observação']::text[], false, 'draft'),
  ('rotina-pos-jogo-treinador-minibasquetebol', 'Rotina Pós-Jogo do Treinador de Minibasquetebol', 'Formação', 'Minibasquetebol', 'Sub-12', 'Rotina do treinador', 'Do apito final ao primeiro treino do microciclo: registo, análise, caderno do treinador e preparação da semana. Link público ainda por ligar.', null, 'Mário Silva', 'Documento PDF', array['minibasquetebol', 'rotina', 'microciclo', 'reflexão']::text[], false, 'draft'),
  ('formato-campeonato-sub13', 'Campeonato Sub-13 — proposta de formato', 'Formação', 'Regulamentos e documentação', 'Sub-13', 'Organização de competições', 'Proposta de formato de campeonato sub-13 como ponte entre o minibasquetebol e o sub-14, com grupos equilibrados e classificação de todos os lugares. Link público ainda por ligar.', null, 'Mário Silva', 'Documento PDF', array['sub-13', 'competição', 'formato']::text[], false, 'draft'),
  ('regulamento-campeonato-sub13', 'Regulamento do Campeonato Sub-13 — proposta', 'Formação', 'Regulamentos e documentação', 'Sub-13', 'Organização de competições', 'Proposta articulada de regulamento do campeonato sub-13, com regras de jogo, rotação obrigatória e defesa individual. Link público ainda por ligar.', null, 'Mário Silva', 'Documento PDF', array['sub-13', 'regulamento', 'competição']::text[], false, 'draft'),
  ('jornada-mensal-skills-sub13', 'Jornada Mensal de Skills Sub-13', 'Exercícios', 'Técnica individual', 'Sub-13', 'Skills Challenge', 'Competição mensal de skills em estafeta, uma vez por mês e sem fase de preparação, adaptada ao escalão sub-13. Link público ainda por ligar.', null, 'Mário Silva', 'Documento e registo', array['skills', 'sub-13', 'estafeta', 'jornada mensal']::text[], false, 'draft'),
  ('mais-jogo-menos-cones-filme', 'Mais Jogo, Menos Cones — filme', 'Vídeos', 'Planeamento e metodologia', 'Minibasquetebol e formação', 'Metodologia de treino', 'Filme sobre treinar mais através do jogo e de contextos com oposição, em vez de exercícios fechados entre cones. Link público ainda por ligar.', null, 'Mário Silva', 'Vídeo', array['metodologia', 'jogo', 'treino', 'ensino ecológico']::text[], false, 'draft')
on conflict (slug) do update set
  title       = excluded.title,
  category    = excluded.category,
  area        = excluded.area,
  age_group   = excluded.age_group,
  theme       = excluded.theme,
  description = excluded.description,
  url         = excluded.url,
  author      = excluded.author,
  format      = excluded.format,
  tags        = excluded.tags,
  featured    = excluded.featured,
  status      = excluded.status,
  updated_at  = now();

-- Conferência rápida (opcional): deve devolver 14 recursos no total.
-- select status, count(*) from public.resources group by status order by status;
