"use strict";

/* Recursos para Treinadores – Biblioteca de Basquetebol
   Site estático (GitHub Pages) + Supabase ATUAL do Mario.
   Fonte principal: tabela existente `links`
   (id, titulo, url, categoria, descricao, created_at), ordenada por
   created_at desc — todos os recursos atuais são preservados, sem criar
   tabelas novas nem correr seed para arrancar.
   O catálogo inicial local só aparece em modo de pré-visualização
   (config.js vazio) ou se a ligação ao Supabase falhar.
   A chave usada no browser é apenas a publishable (já pública no
   repositório biblioteca-basquetebol); a segurança real está nas
   políticas Row Level Security do Supabase. Ver
   supabase/links-admin-rls.sql (opcional) e README.md. */

const CATEGORIAS = [
  { nome: "Vídeos", icone: "▶️", descricao: "Treinos e demonstrações" },
  { nome: "Artigos", icone: "📰", descricao: "Conhecimento e investigação" },
  { nome: "Exercícios", icone: "🏀", descricao: "Prática e metodologia" },
  { nome: "Formação", icone: "🎓", descricao: "Recursos para treinadores" }
];

const AREAS = [
  "Minibasquetebol",
  "Técnica individual",
  "Tática individual e coletiva",
  "Preparação física",
  "Scouting e análise de jogo",
  "Avaliação e testes",
  "Planeamento e metodologia",
  "Regulamentos e documentação"
];

/* Catálogo inicial local (o mesmo de catalogo-inicial.json).
   Só serve de pré-visualização/fallback: com o config.js preenchido, a
   fonte principal são os registos existentes na tabela `links`. */
const CATALOGO_INICIAL = [
  {
    "slug": "o-ensino-ecologico-do-lancamento-na-passada",
    "title": "O ensino ecológico do lançamento na passada",
    "category": "Artigos",
    "area": "Técnica individual",
    "age_group": "Minibasquetebol e formação",
    "theme": "Lançamento na passada",
    "description": "Ensinar o lançamento na passada a partir de uma referência de coordenação estável, progredindo depois para a variabilidade e a adaptação ao jogo, em vez de impor um padrão rígido de apoios.",
    "url": "https://mriosilva.substack.com/p/o-ensino-ecologico-do-lancamento",
    "author": "Mário Silva",
    "format": "Artigo online",
    "tags": [
      "ensino ecológico",
      "lançamento na passada",
      "coordenação",
      "zero step"
    ],
    "featured": true,
    "status": "published"
  },
  {
    "slug": "os-dados-nao-treinam-jogadores-os-treinadores-sim",
    "title": "Os dados não treinam jogadores. Os treinadores, sim!",
    "category": "Artigos",
    "area": "Avaliação e testes",
    "age_group": "Sub-14",
    "theme": "Avaliação e análise do jogo",
    "description": "Como transformar o boxscore de um jogo Sub-14 em análise, prioridades de treino e objetivos mensuráveis, sem reduzir o jogador aos números.",
    "url": "https://mriosilva.substack.com/p/os-dados-nao-treinam-jogadores-os",
    "author": "Mário Silva",
    "format": "Artigo online",
    "tags": [
      "boxscore",
      "avaliação",
      "análise de jogo",
      "prioridades de treino"
    ],
    "featured": true,
    "status": "published"
  },
  {
    "slug": "formar-no-jogo-livro",
    "title": "Formar no Jogo — Ideias e práticas para treinadores de basquetebol de formação",
    "category": "Formação",
    "area": "Planeamento e metodologia",
    "age_group": "Treinadores e formadores",
    "theme": "Formação de treinadores",
    "description": "Livro sobre formar jogadores e treinadores: o treinador, como se aprende, o jogo no treino, formar treinadores e organizar a formação. A vitória pode ser o objetivo da competição, mas a evolução é o objetivo permanente da formação.",
    "url": "https://www.amazon.es/-/pt/dp/B0HVCT1PNH/",
    "author": "Mário Silva",
    "format": "Livro",
    "tags": [
      "formação",
      "metodologia",
      "treinadores",
      "livro"
    ],
    "featured": true,
    "status": "published"
  },
  {
    "slug": "formar-no-jogo-video",
    "title": "Formar no Jogo — vídeo de apresentação do livro",
    "category": "Vídeos",
    "area": "Planeamento e metodologia",
    "age_group": "Treinadores e formadores",
    "theme": "Formação de treinadores",
    "description": "Vídeo curto de apresentação do livro «Formar no Jogo» e da sua ideia central para o basquetebol de formação.",
    "url": "https://www.instagram.com/reel/DhKcgxapTIN/",
    "author": "Mário Silva",
    "format": "Vídeo curto",
    "tags": [
      "livro",
      "formação",
      "apresentação"
    ],
    "featured": false,
    "status": "published"
  },
  {
    "slug": "os-dados-nao-treinam-jogadores-video",
    "title": "Os dados não treinam jogadores — vídeo do artigo",
    "category": "Vídeos",
    "area": "Avaliação e testes",
    "age_group": "Sub-14",
    "theme": "Avaliação e análise do jogo",
    "description": "Vídeo curto de apresentação do artigo sobre como usar os dados e o boxscore ao serviço do treino Sub-14.",
    "url": "https://www.instagram.com/reel/DhHmXHVPDVd/",
    "author": "Mário Silva",
    "format": "Vídeo curto",
    "tags": [
      "boxscore",
      "avaliação",
      "Sub-14"
    ],
    "featured": false,
    "status": "published"
  },
  {
    "slug": "documento-treinadores-lancamento-na-passada",
    "title": "Documento para treinadores — Lançamento na passada",
    "category": "Exercícios",
    "area": "Técnica individual",
    "age_group": "Minibasquetebol e formação",
    "theme": "Lançamento na passada",
    "description": "Documento de apoio ao treinador para ensinar o lançamento na passada com progressão, variabilidade e ligação ao jogo. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Documento PDF",
    "tags": [
      "lançamento na passada",
      "progressão",
      "ensino ecológico"
    ],
    "featured": false,
    "status": "draft"
  },
  {
    "slug": "documento-treinadores-lancamento-exterior",
    "title": "Documento para treinadores — Lançamento exterior",
    "category": "Exercícios",
    "area": "Técnica individual",
    "age_group": "Formação",
    "theme": "Lançamento exterior",
    "description": "Documento de apoio ao treinador sobre o ensino do lançamento exterior, com progressão prática e exercícios para o pavilhão. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Documento PDF",
    "tags": [
      "lançamento exterior",
      "tiro",
      "progressão"
    ],
    "featured": false,
    "status": "draft"
  },
  {
    "slug": "dossier-avaliacao-u14-sub12-curso-grau-1",
    "title": "Dossier de avaliação U14 e Sub-12 — Curso de Treinadores Grau 1",
    "category": "Formação",
    "area": "Avaliação e testes",
    "age_group": "Sub-14 e Sub-12",
    "theme": "Avaliação e análise do jogo",
    "description": "Dossier de formação com o método de avaliação U14 a partir do boxscore e a versão simplificada para o minibasquetebol Sub-12. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Documento PDF",
    "tags": [
      "avaliação",
      "boxscore",
      "curso de treinadores",
      "minibasquetebol"
    ],
    "featured": false,
    "status": "draft"
  },
  {
    "slug": "ficha-avaliacao-sub12-minibasquetebol",
    "title": "Ficha de avaliação Sub-12 — Minibasquetebol",
    "category": "Formação",
    "area": "Minibasquetebol",
    "age_group": "Sub-12",
    "theme": "Avaliação e análise do jogo",
    "description": "Ficha simples de observação e avaliação no minibasquetebol, sem rankings nem estatísticas individuais, centrada em sinais coletivos e numa prioridade de treino. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Documento PDF",
    "tags": [
      "minibasquetebol",
      "avaliação",
      "observação"
    ],
    "featured": false,
    "status": "draft"
  },
  {
    "slug": "rotina-pos-jogo-treinador-minibasquetebol",
    "title": "Rotina Pós-Jogo do Treinador de Minibasquetebol",
    "category": "Formação",
    "area": "Minibasquetebol",
    "age_group": "Sub-12",
    "theme": "Rotina do treinador",
    "description": "Do apito final ao primeiro treino do microciclo: registo, análise, caderno do treinador e preparação da semana. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Documento PDF",
    "tags": [
      "minibasquetebol",
      "rotina",
      "microciclo",
      "reflexão"
    ],
    "featured": false,
    "status": "draft"
  },
  {
    "slug": "formato-campeonato-sub13",
    "title": "Campeonato Sub-13 — proposta de formato",
    "category": "Formação",
    "area": "Regulamentos e documentação",
    "age_group": "Sub-13",
    "theme": "Organização de competições",
    "description": "Proposta de formato de campeonato sub-13 como ponte entre o minibasquetebol e o sub-14, com grupos equilibrados e classificação de todos os lugares. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Documento PDF",
    "tags": [
      "sub-13",
      "competição",
      "formato"
    ],
    "featured": false,
    "status": "draft"
  },
  {
    "slug": "regulamento-campeonato-sub13",
    "title": "Regulamento do Campeonato Sub-13 — proposta",
    "category": "Formação",
    "area": "Regulamentos e documentação",
    "age_group": "Sub-13",
    "theme": "Organização de competições",
    "description": "Proposta articulada de regulamento do campeonato sub-13, com regras de jogo, rotação obrigatória e defesa individual. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Documento PDF",
    "tags": [
      "sub-13",
      "regulamento",
      "competição"
    ],
    "featured": false,
    "status": "draft"
  },
  {
    "slug": "jornada-mensal-skills-sub13",
    "title": "Jornada Mensal de Skills Sub-13",
    "category": "Exercícios",
    "area": "Técnica individual",
    "age_group": "Sub-13",
    "theme": "Skills Challenge",
    "description": "Competição mensal de skills em estafeta, uma vez por mês e sem fase de preparação, adaptada ao escalão sub-13. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Documento e registo",
    "tags": [
      "skills",
      "sub-13",
      "estafeta",
      "jornada mensal"
    ],
    "featured": false,
    "status": "draft"
  },
  {
    "slug": "mais-jogo-menos-cones-filme",
    "title": "Mais Jogo, Menos Cones — filme",
    "category": "Vídeos",
    "area": "Planeamento e metodologia",
    "age_group": "Minibasquetebol e formação",
    "theme": "Metodologia de treino",
    "description": "Filme sobre treinar mais através do jogo e de contextos com oposição, em vez de exercícios fechados entre cones. Link público ainda por ligar.",
    "url": null,
    "author": "Mário Silva",
    "format": "Vídeo",
    "tags": [
      "metodologia",
      "jogo",
      "treino",
      "ensino ecológico"
    ],
    "featured": false,
    "status": "draft"
  }  ,
  {
    slug: "coach-mario-silva-blog",
    title: "Coach Mário Silva — blog",
    category: "Formação",
    area: "Planeamento e metodologia",
    ageGroup: "Todos",
    theme: "Formação de treinadores",
    description: "Blog de Mário Silva sobre ensinar a jogar: formar jogadores que pensam, decidem e compreendem o jogo, e a reflexão que deu origem ao livro «Formar no Jogo».",
    url: "https://coachmariosilva.blogspot.pt/",
    author: "Mário Silva",
    format: "Blog",
    status: "published",
    featured: false,
    tags: ["blog", "formação de treinadores", "formar no jogo"]
  }  ,
  {
      "slug": "bater-contra-a-parede",
      "title": "Bater contra a parede — a defesa do «Muro»",
      "category": "Exercícios",
      "area": "Tática individual e coletiva",
      "ageGroup": "Todos",
      "theme": "Defesa 1x1",
      "description": "A defesa do «Muro»: impedir o atacante de ultrapassar o defensor no drible, com postura baixa, joelhos fletidos, peso na ponta dos pés e deslocamentos laterais rápidos.",
      "url": "https://drive.google.com/file/d/1M76mygHWq3Lr89KZE7kqMqhDLQSBo1d7/view",
      "author": "Mário Silva",
      "format": "PDF",
      "status": "published",
      "featured": false,
      "tags": [
          "defesa",
          "1x1",
          "muro",
          "drible"
      ]
  }  ,
  {
      "slug": "1x1-dinamico-robez",
      "title": "1x1 Dinâmico",
      "category": "Exercícios",
      "area": "Técnica individual",
      "ageGroup": "Minibasquetebol",
      "theme": "1x1 e tomada de decisão",
      "description": "Jogo de 1x1 dinâmico que ativa a tomada de decisão imediata ao receber a bola com espaço para lançar ou driblar para marcar.",
      "url": "https://drive.google.com/file/d/1_dSlqX2LPzYGD-fVKUssFiQy1d8EYZbZ/view?usp=drive_link",
      "author": "Robez",
      "format": "PDF",
      "status": "published",
      "featured": false,
      "tags": [
          "1x1",
          "tomada de decisão",
          "minibasquetebol"
      ]
  }  ,
  {
      "slug": "guia-do-lancamento-robez",
      "title": "Guia do lançamento",
      "category": "Exercícios",
      "area": "Técnica individual",
      "ageGroup": "Minibasquetebol",
      "theme": "Lançamento",
      "description": "Pequeno guia de primeiros socorros do lançamento, nascido de quatro anos de observação e trabalho diário com a geração de 2012 do Celta Baloncesto Feminino, do benjamim ao alevim.",
      "url": "https://2sesenta.com/el-tiro-en-minibasket/",
      "author": "Robez",
      "format": "Documento",
      "status": "published",
      "featured": false,
      "tags": [
          "lançamento",
          "minibasquetebol",
          "guia"
      ]
  }  ,
  {
      "slug": "ganhar-espacos-sub10-robez",
      "title": "Ganhar espaços nos Sub-10",
      "category": "Exercícios",
      "area": "Minibasquetebol",
      "ageGroup": "Sub-10",
      "theme": "Conceito espacial",
      "description": "Ideias iniciais para introduzir nos jovens do minibasquetebol o conceito espacial: ensinar a jogar basquetebol ganhando espaços.",
      "url": "https://2sesenta.com/wp-content/uploads/2024/11/spacing-premini-robez.pdf",
      "author": "Robez",
      "format": "PDF",
      "status": "published",
      "featured": false,
      "tags": [
          "espaço",
          "sub-10",
          "minibasquetebol"
      ]
  }  ,
  {
      "slug": "a-bola-e-nossa",
      "title": "A bola é nossa",
      "category": "Artigos",
      "area": "Minibasquetebol",
      "ageGroup": "Minibasquetebol",
      "theme": "Defesa e educação emocional",
      "description": "O minibasquetebol como educação emocional e comportamental: empatia, resiliência, trabalho em equipa e «agressividade» defensiva — a bola é nossa.",
      "url": "https://ideiasparaobasquetebol.blogspot.com/2024/09/a-bola-e-nossa-por-mario-silva.html",
      "author": "Mário Silva",
      "format": "Artigo",
      "status": "published",
      "featured": false,
      "tags": [
          "minibasquetebol",
          "defesa",
          "emoções",
          "agressividade"
      ]
  }  ,
  {
      "slug": "100-minis",
      "title": "100 Minis — minibasquetebol",
      "category": "Formação",
      "area": "Minibasquetebol",
      "ageGroup": "Minibasquetebol",
      "theme": "Área técnica e recursos",
      "description": "Site de referência do minibasquetebol em Portugal, com área técnica para treinadores: documentação, clinics, vídeos, livros, regras e regulamentos. Parte dos conteúdos requer conta 100 Minis.",
      "url": "https://www.100minis.pt/",
      "author": "100 Minis",
      "format": "Site",
      "status": "published",
      "featured": true,
      "tags": [
          "minibasquetebol",
          "100 minis",
          "área técnica"
      ]
  }
];

const config = window.BIBLIOTECA_CONFIG || {};
const supabaseLigado = Boolean(config.SUPABASE_URL && config.SUPABASE_ANON_KEY);
let clienteSupabase = null;
if (supabaseLigado && window.supabase && typeof window.supabase.createClient === "function") {
  try {
    clienteSupabase = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
  } catch (erro) {
    // Sem cliente JS ainda é possível ler publicamente via REST direto
    // (ver carregarViaRest); só a área do administrador fica desativada.
    console.error("Não foi possível criar o cliente Supabase:", erro);
    clienteSupabase = null;
  }
}
/* Pré-visualização local só quando não há configuração. Com config
   preenchido, a leitura pública tenta o cliente Supabase e, se ele
   falhar/demorar/devolver vazio, confirma via REST direto antes de
   recorrer ao catálogo local. */
const modoPreview = !supabaseLigado;
const TIMEOUT_LEITURA_MS = 8000;
const TIMEOUT_SESSAO_MS = 5000;

const estado = {
  recursos: [],
  pesquisa: "",
  categoria: "",
  area: "",
  escalao: "",
  tema: "",
  ordenacao: "recentes",
  utilizador: null,
  isAdmin: false,
  fonte: "local" // "links" (Supabase atual) ou "local" (pré-visualização/fallback)
};

const $ = (id) => document.getElementById(id);

function escapar(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizar(texto) {
  return String(texto ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function mostrarErro(mensagem) {
  const aviso = $("aviso-erro");
  aviso.textContent = mensagem;
  aviso.hidden = !mensagem;
}

/* ---------- Carregamento de dados ---------- */

/* Mapeamento de um registo da tabela `links` para o modelo visual.
   Não inventa campos que a tabela não tem (escalão, tema, autor...):
   ficam vazios e a interface só mostra o que existe. A categoria real
   é mantida tal como está, mesmo fora das listas propostas. */
function mapearLink(linha) {
  const categoria = (linha.categoria || "").trim() || "Sem categoria";
  return {
    id: linha.id,
    slug: "link-" + linha.id,
    title: linha.titulo || "(sem título)",
    category: categoria,
    area: AREAS.includes(categoria) ? categoria : "",
    age_group: "",
    theme: "",
    description: linha.descricao || "",
    url: linha.url || null,
    author: "Biblioteca de Basquetebol",
    format: "",
    tags: [],
    featured: false,
    status: "published",
    created_at: linha.created_at || null,
    _origem: "links",
    _categoriaOriginal: linha.categoria || ""
  };
}

function usarCatalogoLocal() {
  estado.fonte = "local";
  estado.recursos = CATALOGO_INICIAL.map((r) => ({ ...r, _origem: "local" }));
}

function comTimeout(promessa, ms, descricao) {
  let temporizador;
  const limite = new Promise((_, rejeitar) => {
    temporizador = setTimeout(
      () => rejeitar(new Error(descricao + " demorou mais de " + Math.round(ms / 1000) + " segundos")),
      ms
    );
  });
  return Promise.race([Promise.resolve(promessa), limite])
    .finally(() => clearTimeout(temporizador));
}

function aplicarLinks(linhas) {
  mostrarErro("");
  estado.fonte = "links";
  const daTabela = (linhas || []).map(mapearLink);
  // Recursos do autor já publicados noutras plataformas (artigos,
  // livro e vídeos) entram também na biblioteca, sem duplicar os que
  // já estiverem registados na tabela `links`.
  const urlsExistentes = new Set(daTabela.map((r) => r.url).filter(Boolean));
  const titulosExistentes = new Set(daTabela.map((r) => normalizar(r.title)));
  const publicados = CATALOGO_INICIAL
    .filter((r) => r.status === "published" && r.url)
    .filter((r) => !urlsExistentes.has(r.url) && !titulosExistentes.has(normalizar(r.title)))
    .map((r) => ({ ...r, _origem: "catalogo" }));
  estado.recursos = [...daTabela, ...publicados];
}

/* Leitura pública direta via REST, independente do cliente JS e de
   qualquer sessão. Usa apenas a chave publishable do config.js. */
async function carregarViaRest() {
  const base = String(config.SUPABASE_URL).replace(/\/+$/, "");
  const url = base + "/rest/v1/links?select=id,titulo,url,categoria,descricao,created_at&order=created_at.desc";
  const controlador = typeof AbortController === "function" ? new AbortController() : null;
  const temporizador = controlador
    ? setTimeout(() => controlador.abort(), TIMEOUT_LEITURA_MS)
    : null;
  try {
    const resposta = await fetch(url, {
      headers: {
        apikey: config.SUPABASE_ANON_KEY,
        Authorization: "Bearer " + config.SUPABASE_ANON_KEY,
        Accept: "application/json"
      },
      signal: controlador ? controlador.signal : undefined
    });
    if (!resposta.ok) {
      throw new Error("REST respondeu " + resposta.status + " " + (resposta.statusText || ""));
    }
    const dados = await resposta.json();
    if (!Array.isArray(dados)) throw new Error("REST não devolveu uma lista de recursos");
    return dados;
  } finally {
    if (temporizador) clearTimeout(temporizador);
  }
}

let promessaCarregamento = null;
let recarregarPendente = false;

/* Carregamento público dos recursos. NUNCA depende da sessão/admin:
   1) cliente Supabase JS (com timeout);
   2) se falhar, demorar, não existir ou devolver vazio, confirma via
      REST direto (um vazio do cliente pode esconder registos que a
      leitura pública anónima vê);
   3) só se o REST também falhar é que usa o catálogo local, com erro
      visível. Chamadas concorrentes são coalescidas. */
function carregarRecursos() {
  if (promessaCarregamento) {
    recarregarPendente = true;
    return promessaCarregamento;
  }
  promessaCarregamento = (async () => {
    do {
      recarregarPendente = false;
      await carregarRecursosUmaVez();
    } while (recarregarPendente);
  })().finally(() => { promessaCarregamento = null; });
  return promessaCarregamento;
}

async function carregarRecursosUmaVez() {
  if (modoPreview) {
    usarCatalogoLocal();
    return;
  }

  let erroCliente = null;
  if (clienteSupabase) {
    try {
      const { data, error } = await comTimeout(
        clienteSupabase
          .from("links")
          .select("id,titulo,url,categoria,descricao,created_at")
          .order("created_at", { ascending: false }),
        TIMEOUT_LEITURA_MS,
        "A leitura dos recursos"
      );
      if (error) throw error;
      if (Array.isArray(data) && data.length > 0) {
        aplicarLinks(data);
        return;
      }
      // Vazio não é prova de biblioteca vazia: confirma via REST abaixo.
      erroCliente = new Error("o cliente Supabase devolveu 0 recursos");
    } catch (erro) {
      erroCliente = erro;
    }
  } else {
    erroCliente = new Error("o cliente Supabase JS não está disponível");
  }

  try {
    const linhas = await carregarViaRest();
    aplicarLinks(linhas);
  } catch (erroRest) {
    if (erroCliente && /devolveu 0 recursos/.test(erroCliente.message)) {
      // O cliente respondeu (vazio) e só a confirmação REST falhou:
      // mantém o resultado do cliente em vez de esconder a biblioteca
      // atrás do catálogo local.
      console.error("Confirmação REST falhou:", erroRest);
      aplicarLinks([]);
      return;
    }
    mostrarErro(
      "Não foi possível carregar os recursos da Biblioteca atual (tabela links: " +
      (erroCliente ? erroCliente.message : "erro desconhecido") +
      "; leitura direta: " + erroRest.message +
      "). A mostrar o catálogo inicial local em pré-visualização."
    );
    usarCatalogoLocal();
  }
}

/* Sessão/admin: independente da leitura pública. Corre em paralelo,
   com timeout próprio, e nunca bloqueia nem apaga os recursos já
   apresentados. A gestão fica disponível a quem iniciar sessão; são
   as políticas RLS da tabela `links` que decidem se a escrita é
   aceite (ver supabase/links-admin-rls.sql). */
let promessaSessao = null;
function atualizarSessao() {
  if (promessaSessao) return promessaSessao;
  promessaSessao = (async () => {
    if (!clienteSupabase) {
      estado.utilizador = null;
      estado.isAdmin = false;
    } else {
      try {
        const { data, error } = await comTimeout(
          clienteSupabase.auth.getSession(),
          TIMEOUT_SESSAO_MS,
          "A verificação da sessão"
        );
        if (error) throw error;
        estado.utilizador = data && data.session ? data.session.user : null;
        estado.isAdmin = Boolean(estado.utilizador);
      } catch (erro) {
        // Sessão lenta/falhada não pode esconder a biblioteca pública.
        console.error("Não foi possível verificar a sessão:", erro);
        estado.utilizador = null;
        estado.isAdmin = false;
      }
    }
    desenharAdmin();
    desenharListaAdmin();
  })().finally(() => { promessaSessao = null; });
  return promessaSessao;
}

function aplicarSessao(sessao) {
  estado.utilizador = sessao && sessao.user ? sessao.user : null;
  estado.isAdmin = Boolean(estado.utilizador);
  desenharAdmin();
  desenharListaAdmin();
}

/* Arranque/recarga: recursos primeiro e sem esperar pela sessão;
   a sessão é verificada em paralelo e só atualiza a área admin. */
async function recarregar() {
  const sessao = atualizarSessao();
  await carregarRecursos();
  desenharTudo();
  void sessao;
}

/* ---------- Filtros e ordenação ---------- */

function valoresUnicos(campo) {
  return [...new Set(estado.recursos.map((r) => r[campo]).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "pt"));
}

function recursosFiltrados() {
  const termo = normalizar(estado.pesquisa.trim());
  const filtrados = estado.recursos.filter((r) => {
    if (estado.categoria && r.category !== estado.categoria) return false;
    if (estado.area && r.area !== estado.area && r.category !== estado.area) return false;
    if (estado.escalao && r.age_group !== estado.escalao) return false;
    if (estado.tema && r.theme !== estado.tema) return false;
    if (termo) {
      const texto = normalizar([
        r.title, r.description, r.category, r.area, r.age_group, r.theme,
        r.author, r.format, (r.tags || []).join(" ")
      ].join(" "));
      if (!texto.includes(termo)) return false;
    }
    return true;
  });

  const porTitulo = (a, b) => a.title.localeCompare(b.title, "pt");
  if (estado.ordenacao === "titulo") filtrados.sort(porTitulo);
  else if (estado.ordenacao === "recentes") {
    filtrados.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")) || porTitulo(a, b));
  } else {
    filtrados.sort((a, b) => Number(b.featured) - Number(a.featured)
      || String(b.created_at || "").localeCompare(String(a.created_at || ""))
      || porTitulo(a, b));
  }
  return filtrados;
}

function limparFiltros() {
  estado.pesquisa = "";
  estado.categoria = "";
  estado.area = "";
  estado.escalao = "";
  estado.tema = "";
  $("pesquisa").value = "";
  desenharTudo();
}

/* ---------- Desenho da página ---------- */

function preencherSelect(select, valores, valorAtual) {
  const primeira = select.options[0];
  select.innerHTML = "";
  select.appendChild(primeira);
  for (const valor of valores) {
    const opcao = document.createElement("option");
    opcao.value = valor;
    opcao.textContent = valor;
    select.appendChild(opcao);
  }
  select.value = valores.includes(valorAtual) ? valorAtual : "";
}

function desenharContadores() {
  const contar = (categoria) => estado.recursos.filter((r) => r.category === categoria).length;
  $("contador-total").textContent = estado.recursos.length;
  $("contador-videos").textContent = contar("Vídeos");
  $("contador-artigos").textContent = contar("Artigos");
  $("contador-exercicios").textContent = contar("Exercícios");
  $("contador-formacao").textContent = contar("Formação");
}

function desenharCategorias() {
  const propostas = CATEGORIAS.map((c) => ({ ...c }));
  // Categorias reais da tabela `links` fora das 4 propostas também têm
  // cartão próprio: nenhum recurso fica escondido por ter outra categoria.
  const extras = valoresUnicos("category")
    .filter((nome) => !CATEGORIAS.some((c) => c.nome === nome))
    .map((nome) => ({ nome, icone: "📚", descricao: "Categoria da Biblioteca atual" }));
  $("grelha-categorias").innerHTML = [...propostas, ...extras].map((c) => {
    const quantidade = estado.recursos.filter((r) => r.category === c.nome).length;
    const ativo = estado.categoria === c.nome ? " ativo" : "";
    return `<button type="button" class="cartao-categoria${ativo}" data-categoria="${escapar(c.nome)}" aria-pressed="${estado.categoria === c.nome}">
      <span class="icone" aria-hidden="true">${c.icone}</span>
      <h3>${escapar(c.nome)}</h3>
      <p>${escapar(c.descricao)}</p>
      <span class="quantidade">${quantidade} ${quantidade === 1 ? "recurso" : "recursos"}</span>
    </button>`;
  }).join("");
}

function desenharAreas() {
  $("lista-areas").innerHTML = AREAS.map((area) => {
    const quantidade = estado.recursos.filter((r) => r.area === area || r.category === area).length;
    const ativo = estado.area === area ? " ativo" : "";
    return `<button type="button" class="area-chip${ativo}" data-area="${escapar(area)}" aria-pressed="${estado.area === area}">${escapar(area)} <small>${quantidade}</small></button>`;
  }).join("");
}

function selos(r) {
  let html = `<span class="selo selo-categoria">${escapar(r.category)}</span>`;
  if (r.featured) html += `<span class="selo selo-destaque">Destaque</span>`;
  if (r._origem === "local" && r.status === "draft") html += `<span class="selo selo-rascunho">Rascunho</span>`;
  return html;
}

function etiquetas(r) {
  if (!r.tags || !r.tags.length) return "";
  return `<div class="etiquetas">${r.tags.map((t) => `<span class="etiqueta">${escapar(t)}</span>`).join("")}</div>`;
}

function formatarData(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("pt-PT");
}

function cartaoRecurso(r) {
  const acao = r.url
    ? `<a class="botao botao-primario botao-pequeno" href="${escapar(r.url)}" target="_blank" rel="noopener noreferrer">Abrir recurso ↗</a>`
    : `<span class="link-a-ligar">Link a ligar</span>`;
  const meta = [];
  if (r.area) meta.push(`<strong>Área:</strong> ${escapar(r.area)}`);
  if (r.age_group) meta.push(`<strong>Escalão:</strong> ${escapar(r.age_group)}`);
  if (r.theme) meta.push(`<strong>Tema:</strong> ${escapar(r.theme)}`);
  if (r.author) meta.push(`<strong>Autor/fonte:</strong> ${escapar(r.author)}`);
  if (r.format) meta.push(`<strong>Formato:</strong> ${escapar(r.format)}`);
  const data = formatarData(r.created_at);
  if (data) meta.push(`<strong>Registado em:</strong> ${data}`);
  return `<article class="cartao-recurso">
    <div class="selos">${selos(r)}</div>
    <h3>${escapar(r.title)}</h3>
    ${r.description ? `<p class="descricao">${escapar(r.description)}</p>` : ""}
    ${meta.length ? `<p class="meta">${meta.join("<br>")}</p>` : ""}
    ${etiquetas(r)}
    <div class="cartao-acoes">
      ${acao}
      <button type="button" class="botao botao-secundario botao-pequeno" data-detalhe="${escapar(r.slug)}">Ver ficha</button>
    </div>
  </article>`;
}

function desenharBiblioteca() {
  // Categoria: valores reais presentes nos dados (dinâmicos), incluindo
  // categorias fora das listas propostas.
  preencherSelect($("filtro-categoria"), valoresUnicos("category"), estado.categoria);
  if (estado.categoria && !$("filtro-categoria").value) estado.categoria = "";
  // Área: as 8 áreas propostas como atalhos, mais áreas reais extra.
  const areas = [...AREAS, ...valoresUnicos("area").filter((a) => !AREAS.includes(a))];
  preencherSelect($("filtro-area"), areas, estado.area);
  // Escalão/tema: a tabela `links` não tem estes campos. Os filtros só
  // ficam ativos se houver dados (ex.: catálogo local); senão ficam
  // desativados com nota, sem inventar valores por recurso.
  const escaloes = valoresUnicos("age_group");
  const temas = valoresUnicos("theme");
  preencherSelect($("filtro-escalao"), escaloes, estado.escalao);
  preencherSelect($("filtro-tema"), temas, estado.tema);
  $("filtro-escalao").disabled = escaloes.length === 0;
  $("filtro-tema").disabled = temas.length === 0;
  if (!escaloes.length) estado.escalao = "";
  if (!temas.length) estado.tema = "";
  const nota = $("nota-escalao-tema");
  if (nota) nota.hidden = !(escaloes.length === 0 && temas.length === 0);
  $("ordenacao").value = estado.ordenacao;

  const filtrados = recursosFiltrados();
  $("grelha-recursos").innerHTML = filtrados.map(cartaoRecurso).join("");
  $("estado-vazio").hidden = filtrados.length > 0;
  $("resultado-contagem").textContent =
    `A mostrar ${filtrados.length} de ${estado.recursos.length} ${estado.recursos.length === 1 ? "recurso" : "recursos"}`;
}

function desenharTudo() {
  $("aviso-preview").hidden = estado.fonte !== "local";
  desenharContadores();
  desenharCategorias();
  desenharAreas();
  desenharBiblioteca();
  desenharAdmin();
  desenharListaAdmin();
}

/* ---------- Ficha de detalhes ---------- */

function abrirDetalhe(slug) {
  const r = estado.recursos.find((item) => item.slug === slug);
  if (!r) return;
  const acao = r.url
    ? `<p><a class="botao botao-primario" href="${escapar(r.url)}" target="_blank" rel="noopener noreferrer">Abrir recurso ↗</a></p>`
    : `<p class="link-a-ligar">Link a ligar — este recurso ainda não tem endereço público.</p>`;
  const linhas = [`<dt>Categoria</dt><dd>${escapar(r.category)}</dd>`];
  if (r.area) linhas.push(`<dt>Área</dt><dd>${escapar(r.area)}</dd>`);
  if (r.age_group) linhas.push(`<dt>Escalão</dt><dd>${escapar(r.age_group)}</dd>`);
  if (r.theme) linhas.push(`<dt>Tema</dt><dd>${escapar(r.theme)}</dd>`);
  if (r.author) linhas.push(`<dt>Autor/fonte</dt><dd>${escapar(r.author)}</dd>`);
  if (r.format) linhas.push(`<dt>Formato</dt><dd>${escapar(r.format)}</dd>`);
  const data = formatarData(r.created_at);
  if (data) linhas.push(`<dt>Registado em</dt><dd>${data}</dd>`);
  if (r._origem === "local") {
    linhas.push(`<dt>Estado</dt><dd>${r.status === "published" ? "Publicado" : "Rascunho (pré-visualização local)"}</dd>`);
  }
  $("detalhe-conteudo").innerHTML = `
    <div class="selos">${selos(r)}</div>
    <h2 id="detalhe-titulo">${escapar(r.title)}</h2>
    ${r.description ? `<p>${escapar(r.description)}</p>` : ""}
    <dl class="detalhe-meta">${linhas.join("")}</dl>
    ${etiquetas(r)}
    ${acao}`;
  $("dialogo-detalhes").showModal();
}

/* ---------- Área do administrador ---------- */

function desenharAdmin() {
  $("admin-preview").hidden = estado.fonte === "links" && Boolean(clienteSupabase);
  $("form-login").hidden = !clienteSupabase || Boolean(estado.utilizador);
  $("admin-sessao").hidden = !estado.utilizador;
  if (estado.utilizador) $("admin-email").textContent = estado.utilizador.email || "";
  const nota = $("admin-nota-rls");
  if (nota) nota.hidden = !estado.utilizador;
  $("novo-recurso").disabled = !(clienteSupabase && estado.isAdmin && estado.fonte === "links");
  $("admin-lista").hidden = !(clienteSupabase && estado.isAdmin && estado.fonte === "links");
  if (!estado.isAdmin) $("form-recurso").hidden = true;
}

function desenharListaAdmin() {
  if (!(clienteSupabase && estado.isAdmin && estado.fonte === "links")) return;
  const ordenados = estado.recursos.filter((r) => r._origem === "links").sort((a, b) => a.title.localeCompare(b.title, "pt"));
  $("admin-recursos").innerHTML = ordenados.map((r) => `
    <div class="admin-linha">
      <p><strong>${escapar(r.title)}</strong>
      <small>${escapar(r.category)}${r.url ? "" : " · sem link"}</small></p>
      <div class="admin-linha-acoes">
        <button type="button" class="botao botao-secundario botao-pequeno" data-editar="${escapar(r.slug)}">Editar</button>
        <button type="button" class="botao botao-perigo" data-eliminar="${escapar(r.slug)}">Eliminar</button>
      </div>
    </div>`).join("");
}

function preencherSugestoesCategoria() {
  const sugestoes = [...new Set([
    ...CATEGORIAS.map((c) => c.nome),
    ...AREAS,
    ...valoresUnicos("category")
  ])].sort((a, b) => a.localeCompare(b, "pt"));
  $("lista-categorias").innerHTML = sugestoes.map((c) => `<option value="${escapar(c)}"></option>`).join("");
}

function abrirFormularioRecurso(recurso) {
  preencherSugestoesCategoria();
  $("form-recurso-titulo").textContent = recurso ? "Editar recurso" : "Adicionar recurso";
  $("recurso-id").value = recurso && recurso.id ? recurso.id : "";
  $("recurso-titulo").value = recurso ? recurso.title : "";
  $("recurso-url").value = recurso && recurso.url ? recurso.url : "";
  $("recurso-categoria").value = recurso ? (recurso._categoriaOriginal || recurso.category) : "";
  $("recurso-descricao").value = recurso ? recurso.description : "";
  $("recurso-mensagem").textContent = "";
  $("form-recurso").hidden = false;
  $("form-recurso").scrollIntoView({ behavior: "smooth", block: "start" });
}

function mensagemFormulario(texto, tipo) {
  const el = $("recurso-mensagem");
  el.textContent = texto;
  el.className = "mensagem " + (tipo || "");
}

function erroEscrita(error) {
  return "Não foi possível guardar na tabela links: " + error.message +
    ". A consulta pública continua a funcionar. Se a recusa for de permissões (RLS), " +
    "corre o ficheiro supabase/links-admin-rls.sql no SQL Editor do Supabase (ver README).";
}

async function guardarRecurso(evento) {
  evento.preventDefault();
  if (!clienteSupabase || !estado.isAdmin || estado.fonte !== "links") return;
  const id = $("recurso-id").value;
  const dados = {
    titulo: $("recurso-titulo").value.trim(),
    url: $("recurso-url").value.trim(),
    categoria: $("recurso-categoria").value.trim(),
    descricao: $("recurso-descricao").value.trim()
  };
  const pedido = id
    ? clienteSupabase.from("links").update(dados).eq("id", id)
    : clienteSupabase.from("links").insert(dados);
  const { error } = await pedido;
  if (error) {
    mensagemFormulario(erroEscrita(error), "erro");
    return;
  }
  mensagemFormulario("Recurso guardado.", "ok");
  $("form-recurso").hidden = true;
  await carregarRecursos();
  desenharTudo();
}

async function eliminarRecurso(slug) {
  const r = estado.recursos.find((item) => item.slug === slug);
  if (!r || !clienteSupabase || !estado.isAdmin || estado.fonte !== "links") return;
  if (!window.confirm(`Eliminar definitivamente «${r.title}» da Biblioteca?`)) return;
  const { error } = await clienteSupabase.from("links").delete().eq("id", r.id);
  if (error) {
    window.alert(erroEscrita(error));
    return;
  }
  await carregarRecursos();
  desenharTudo();
}

function exportarJson() {
  // Com a fonte em `links`, exporta no formato original da tabela,
  // pronto para cópia de segurança/reimportação.
  const dados = estado.fonte === "links"
    ? estado.recursos.map((r) => ({
        id: r.id,
        titulo: r.title,
        url: r.url,
        categoria: r._categoriaOriginal,
        descricao: r.description,
        created_at: r.created_at
      }))
    : estado.recursos;
  const conteudo = JSON.stringify(dados, null, 2);
  const blob = new Blob([conteudo], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "catalogo-biblioteca-basquetebol.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/* ---------- Eventos ---------- */

function ligarEventos() {
  $("form-pesquisa").addEventListener("submit", (evento) => {
    evento.preventDefault();
    estado.pesquisa = $("pesquisa").value;
    desenharBiblioteca();
    $("biblioteca").scrollIntoView({ behavior: "smooth" });
  });
  $("pesquisa").addEventListener("input", (evento) => {
    estado.pesquisa = evento.target.value;
    desenharBiblioteca();
  });

  $("grelha-categorias").addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-categoria]");
    if (!botao) return;
    estado.categoria = estado.categoria === botao.dataset.categoria ? "" : botao.dataset.categoria;
    desenharTudo();
    $("biblioteca").scrollIntoView({ behavior: "smooth" });
  });
  $("lista-areas").addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-area]");
    if (!botao) return;
    estado.area = estado.area === botao.dataset.area ? "" : botao.dataset.area;
    desenharTudo();
    $("biblioteca").scrollIntoView({ behavior: "smooth" });
  });

  $("filtro-categoria").addEventListener("change", (e) => { estado.categoria = e.target.value; desenharTudo(); });
  $("filtro-area").addEventListener("change", (e) => { estado.area = e.target.value; desenharTudo(); });
  $("filtro-escalao").addEventListener("change", (e) => { estado.escalao = e.target.value; desenharBiblioteca(); });
  $("filtro-tema").addEventListener("change", (e) => { estado.tema = e.target.value; desenharBiblioteca(); });
  $("ordenacao").addEventListener("change", (e) => { estado.ordenacao = e.target.value; desenharBiblioteca(); });
  $("limpar-filtros").addEventListener("click", limparFiltros);
  $("estado-vazio-limpar").addEventListener("click", limparFiltros);

  $("grelha-recursos").addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-detalhe]");
    if (botao) abrirDetalhe(botao.dataset.detalhe);
  });

  document.querySelectorAll("[data-fechar]").forEach((botao) => {
    botao.addEventListener("click", () => botao.closest("dialog").close());
  });
  document.querySelectorAll("dialog").forEach((dialogo) => {
    dialogo.addEventListener("click", (evento) => {
      if (evento.target === dialogo) dialogo.close();
    });
  });

  $("abrir-admin").addEventListener("click", () => {
    desenharAdmin();
    desenharListaAdmin();
    $("dialogo-admin").showModal();
    // Reconfirma a sessão em segundo plano (sem bloquear a biblioteca).
    void atualizarSessao();
  });
  $("exportar-json").addEventListener("click", exportarJson);
  $("novo-recurso").addEventListener("click", () => abrirFormularioRecurso(null));
  $("cancelar-recurso").addEventListener("click", () => { $("form-recurso").hidden = true; });
  $("form-recurso").addEventListener("submit", guardarRecurso);
  $("admin-recursos").addEventListener("click", (evento) => {
    const editar = evento.target.closest("[data-editar]");
    const eliminar = evento.target.closest("[data-eliminar]");
    if (editar) abrirFormularioRecurso(estado.recursos.find((r) => r.slug === editar.dataset.editar));
    if (eliminar) eliminarRecurso(eliminar.dataset.eliminar);
  });

  $("form-login").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const mensagem = $("login-mensagem");
    if (!clienteSupabase) {
      mensagem.textContent = "O cliente Supabase não está disponível; a gestão está desativada, mas a consulta pública continua a funcionar.";
      mensagem.className = "mensagem erro";
      return;
    }
    mensagem.textContent = "A entrar…";
    mensagem.className = "mensagem";
    const { data, error } = await clienteSupabase.auth.signInWithPassword({
      email: $("login-email").value.trim(),
      password: $("login-password").value
    });
    if (error) {
      mensagem.textContent = "Não foi possível entrar: " + error.message;
      mensagem.className = "mensagem erro";
      return;
    }
    mensagem.textContent = "";
    // Sessão nova só atualiza a área admin; os recursos públicos já
    // estão carregados e não são recarregados por causa do login.
    // (Se a fonte ainda for local, tenta outra vez a leitura pública.)
    aplicarSessao(data ? data.session : null);
    if (estado.fonte !== "links") void recarregar();
  });

  $("botao-sair").addEventListener("click", async () => {
    if (clienteSupabase) await clienteSupabase.auth.signOut();
    aplicarSessao(null);
  });

  if (clienteSupabase) {
    /* Só eventos relevantes, usando a sessão entregue pelo callback.
       Nunca chamar getSession()/recarregar() aqui dentro: o evento
       inicial (INITIAL_SESSION) e refreshes de token disparavam
       recarregamentos concorrentes que podiam bloquear a leitura
       pública dos recursos. */
    clienteSupabase.auth.onAuthStateChange((evento, sessao) => {
      if (evento === "SIGNED_IN" || evento === "USER_UPDATED") {
        aplicarSessao(sessao);
        if (estado.fonte !== "links") void recarregar();
      } else if (evento === "SIGNED_OUT") {
        aplicarSessao(null);
      }
      // INITIAL_SESSION / TOKEN_REFRESHED / restantes: ignorar.
      // A sessão inicial é verificada em paralelo por atualizarSessao().
    });
  }
}

ligarEventos();
recarregar();
