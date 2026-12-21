// Configuração da Biblioteca de Basquetebol — projeto Supabase ATUAL do Mario.
//
// A nova versão lê e escreve na tabela existente `links`
// (id, titulo, url, categoria, descricao, created_at), preservando todos
// os recursos atuais. Não é preciso criar tabelas novas para arrancar.
//
// A chave abaixo é a chave publishable, já pública no código do
// repositório biblioteca-basquetebol. É própria para uso no browser:
// a segurança depende das políticas Row Level Security do Supabase.
//
// ATENÇÃO: NUNCA coloques aqui a chave "service_role": ela ignora todas
// as regras de segurança e nunca deve aparecer num site público nem num
// repositório GitHub.
window.BIBLIOTECA_CONFIG = {
  SUPABASE_URL: "https://wrgzkigbhqxgxwwyjwex.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Ne7czWmW3_bXIawxblbT2g_6jGxgwPX"
};
