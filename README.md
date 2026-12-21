# Recursos para Treinadores – Biblioteca de Basquetebol

**Aprender. Ensinar. Evoluir.**

Nova versão da Biblioteca de Basquetebol, adaptada à biblioteca **atual**
do Mario: funciona sobre o mesmo projeto Supabase e a mesma tabela
`links`, preservando todos os recursos existentes. Não é preciso criar
projeto novo, criar tabelas novas nem carregar catálogos para arrancar.

- **Repositório alvo:** `mario1950silva-collab/biblioteca-basquetebol`
  (público, branch `main`, GitHub Pages a partir da raiz).
- **Base de dados:** tabela existente `links`
  (`id, titulo, url, categoria, descricao, created_at`), lida por ordem
  `created_at` descendente, como na versão atual.
- **Consulta livre** para todos; **adicionar/editar/eliminar** apenas com
  login de administrador (Supabase Auth), sujeito às políticas RLS.

> ⚠️ **Segurança:** o `config.js` já vem preenchido com o URL do projeto
> e a chave **publishable** — a mesma chave pública que já está no código
> do repositório atual. É própria para o browser. A chave
> **service_role** ignora todas as regras de segurança: nunca a coloques
> no site, no GitHub, nem a partilhes com ninguém.

---

## Como a nova versão usa os dados atuais

| Campo em `links` | Como aparece no site |
|---|---|
| `titulo` | Título do cartão e da ficha |
| `url` | Botão «Abrir recurso» |
| `categoria` | Categoria do recurso, tal como está guardada |
| `descricao` | Descrição no cartão e na ficha |
| `created_at` | «Registado em» e ordenação «Mais recentes» |

- A **pesquisa** e o **filtro de categoria** usam as categorias reais
  que vierem da base de dados. As 4 categorias propostas (Vídeos,
  Artigos, Exercícios, Formação) e as 8 áreas (Minibasquetebol, Técnica
  individual, Tática individual e coletiva, Preparação física, Scouting
  e análise de jogo, Avaliação e testes, Planeamento e metodologia,
  Regulamentos e documentação) funcionam como atalhos/filtros quando
  houver correspondências — por exemplo, um recurso com categoria
  «Minibasquetebol» aparece também no filtro dessa área. Categorias
  fora destas listas ganham cartão próprio: **nenhum recurso fica
  escondido** por ter outra categoria.
- **Escalão e tema** ainda não existem na ficha atual, por isso esses
  filtros aparecem desativados, com a nota «a acrescentar na ficha».
  Não são inventados valores por recurso. O autor/fonte é apresentado
  como «Biblioteca de Basquetebol».
- Se a ligação ao Supabase falhar (ou o `config.js` estiver vazio), o
  site mostra o **catálogo inicial local** (`catalogo-inicial.json`,
  14 recursos) em modo de pré-visualização, assinalado no ecrã. Com o
  `config.js` preenchido, a fonte principal são os `links` existentes.

## O que vem neste pacote

| Ficheiro | Para que serve |
|---|---|
| `index.html` | Página principal (substitui o `index.html` atual) |
| `styles.css` | Aspeto visual (telemóvel e computador) |
| `app.js` | Pesquisa, filtros, fichas, login e gestão sobre `links` |
| `config.js` | URL + chave publishable do projeto Supabase atual (já preenchido) |
| `config.example.js` | Modelo de configuração com placeholders |
| `catalogo-inicial.json` | Catálogo local de pré-visualização/fallback (14 recursos) |
| `supabase/links-admin-rls.sql` | **Opcional:** RLS de leitura pública + escrita só do administrador, para a tabela `links` |
| `supabase/schema.sql`, `supabase/seed.sql` | **Evolução opcional futura** (tabela `resources` com ficha completa). **Não correr para arrancar** — ver abaixo |
| `.gitignore`, `.nojekyll`, `LICENSE.md` | Ficheiros de apoio do repositório |

---

## Antes de publicar: cópia de segurança

1. No Supabase, abre **Table Editor > links > Export** e guarda o
   CSV/JSON fora do GitHub, com a data no nome do ficheiro. (Depois de
   publicada a nova versão, também podes exportar em **Área do
   administrador > Exportar catálogo (JSON)**, no formato original da
   tabela.)
2. Confirma no GitHub que o repositório `biblioteca-basquetebol` está
   como esperas (branch `main`, `index.html` atual). O histórico Git é
   a tua forma de reverter (ver «Como reverter»).

## Publicar no GitHub Pages (repositório atual)

1. No repositório `biblioteca-basquetebol`, prime **Add file > Upload
   files**.
2. Arrasta os ficheiros deste pacote para a **raiz** do repositório:
   `index.html` (substitui o atual), `styles.css`, `app.js`,
   `config.js`, `config.example.js`, `catalogo-inicial.json`,
   `.gitignore`, `.nojekyll`, `LICENSE.md`, `README.md` e a pasta
   `supabase`. Confirma que o `index.html` fica na raiz, não dentro de
   outra pasta.
3. Prime **Commit changes** (por exemplo, mensagem: «Nova Biblioteca de
   Basquetebol sobre a tabela links»).
4. Em **Settings > Pages**, confirma **Deploy from a branch**, branch
   `main`, pasta `/ (root)`. Se já estava ativo para a versão atual,
   não precisas de mudar nada: o endereço público mantém-se.
5. Aguarda um ou dois minutos e abre o endereço público com
   recarregamento forçado (Ctrl/Cmd + Shift + R) para não veres a
   versão antiga em cache.

## Testar como visitante e como administrador

**Visitante (sem login):**

1. Abre o endereço público numa janela anónima/privada.
2. Deves ver os recursos atuais da tabela `links`, pesquisar por título
   ou descrição, filtrar pelas categorias reais e abrir fichas/links.
3. Se aparecer o aviso de **pré-visualização**, a leitura de `links`
   falhou — confirma o `config.js` publicado e as políticas de leitura
   no Supabase. Os dados guardados não são afetados por este aviso.

**Administrador:**

1. Prime **Área do administrador** e entra com o teu utilizador do
   Supabase Auth (o mesmo projeto atual; se ainda não tiveres
   utilizador, cria-o em **Authentication > Users > Add user**).
   Em **Authentication > Providers > Email**, podes desativar
   **Allow new users to sign up** para ninguém criar contas.
2. Testa **Adicionar** um recurso de ensaio (título, link, categoria,
   descrição — os campos atuais), **Editar** e **Eliminar**.
3. Prime **Exportar catálogo (JSON)** e guarda o ficheiro como cópia de
   segurança.
4. Se a escrita for recusada por permissões (RLS), a app mostra o erro
   e a consulta pública continua a funcionar. Nesse caso, corre o
   passo seguinte.

## RLS opcional para a tabela `links`

Só se a escrita do administrador for recusada:

1. Faz a cópia de segurança indicada acima.
2. Abre `supabase/links-admin-rls.sql`, substitui
   `SUBSTITUIR-EMAIL-ADMIN@exemplo.pt` pelo teu email de administrador
   (nas três políticas de escrita) — ou marca o teu utilizador em
   `profiles` com o bloco comentado no fim do ficheiro.
3. No Supabase: **SQL Editor > New query**, cola o ficheiro e prime
   **Run**. É idempotente, não apaga dados nem altera as colunas de
   `links`: leitura pública para todos; insert/update/delete só para o
   administrador autenticado.
4. Repete o teste de administrador.

## Como reverter

Se algo correr mal depois de publicar, o histórico Git guarda a versão
anterior:

- **Forma simples:** no repositório, abre o commit anterior
  (**Commits**), ou usa **History** do `index.html` para ver/recuperar
  a versão antiga do ficheiro e faz um novo commit com ela.
- Os ficheiros novos (`styles.css`, `app.js`, etc.) podem ficar no
  repositório sem efeito se o `index.html` antigo voltar.
- A base de dados não é alterada pela publicação do site: reverter o
  site não mexe nos recursos de `links`. Se tiveres corrido o RLS
  opcional, as políticas ficam — são compatíveis com a leitura pública
  da versão antiga.

## Adicionar recursos no dia a dia

1. **Vídeo (YouTube):** carrega o vídeo (público ou «não listado») e
   copia o endereço.
2. **Documento (Google Drive):** carrega o PDF, **Partilhar** >
   **«Qualquer pessoa com o link»** (leitor) e copia o link. Testa-o
   numa janela anónima: se pedir login, os visitantes também ficam
   bloqueados.
3. No site, entra como administrador, prime **Adicionar recurso**,
   preenche título, link, categoria e descrição e guarda. Usa
   categorias consistentes (as sugestões incluem as 4 categorias, as
   8 áreas e as categorias já existentes) para os filtros funcionarem
   bem.

## Evolução opcional futura: ficha completa (`resources`)

`supabase/schema.sql` e `supabase/seed.sql` preparam uma tabela
`resources` com ficha completa (categoria, área, escalão, tema,
autor/fonte, formato, etiquetas, destaque, estado publicado/rascunho).
**Não são necessários para esta publicação** e não devem ser corridos
sem planear a migração dos dados de `links` para `resources` e a
adaptação do `app.js`. Ficam no pacote apenas como ponto de partida
para essa evolução, quando escalão/tema passarem a fazer parte da
ficha.

## Checklist curta de publicação

- [ ] Cópia de segurança de `links` exportada e guardada.
- [ ] Ficheiros enviados para a raiz de `biblioteca-basquetebol`
      (`main`), com `index.html` substituído.
- [ ] GitHub Pages ativo em `main` / raiz; endereço público abre a
      nova versão (sem cache antiga).
- [ ] Visitante vê os recursos atuais, pesquisa, filtra e abre links.
- [ ] Administrador entra, adiciona/edita/elimina um recurso de
      ensaio (RLS opcional corrido só se a escrita for recusada).
- [ ] JSON exportado e guardado depois do teste.
- [ ] Se algo falhar: reverter pelo histórico Git (os dados em
      `links` ficam intactos).

---

## Notas técnicas (para quem for manter o site)

- Sem processo de build: HTML, CSS e JavaScript simples. O cliente
  Supabase é carregado por CDN (`@supabase/supabase-js@2`).
- Leitura: `links` (`id,titulo,url,categoria,descricao,created_at`),
  `created_at` descendente. Escrita do administrador: insert/update/
  delete em `links` com os mesmos campos. A segurança depende das
  políticas RLS, não de esconder a chave publishable.
- Categorias e áreas propostas são atalhos; os filtros de categoria
  são dinâmicos a partir dos dados. Escalão/tema só ativam se houver
  valores (hoje, apenas no catálogo local de pré-visualização).
- `catalogo-inicial.json` e o catálogo embutido em `app.js` contêm os
  mesmos 14 recursos locais de fallback.
