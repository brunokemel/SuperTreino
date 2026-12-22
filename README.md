# Super Treinos

Aplicativo de treinos em React, TypeScript, Vite e styled-components. Tema preto, laranja e branco, com layout responsivo.

## Rodar localmente

```sh
npm install
npm run dev
```

## Verificação

```sh
npm test
npm run build
```

Os smoke tests verificam renderização, tema, restauração do perfil, divisão personalizada e histórico. Não substituem testes de interação no navegador.

## Funcionalidades

- Visão geral com divisão de segunda a sexta.
- Nome do treino, exercícios, séries e repetições personalizados por dia.
- Catálogo pesquisável, filtros por grupo muscular, cadastro, edição e exclusão de exercícios.
- Sessão de treino com cronômetro, marcação dos exercícios e histórico.
- Lembretes diários com ativação, exclusão e notificações enquanto o aplicativo estiver aberto.
- Cadastro e login por e-mail e senha com Supabase Auth.

O visitante usa o armazenamento local. Cada conta sincroniza nome, camisa, catálogo, divisão, séries, lembretes e histórico com a API. O primeiro acesso inicia uma divisão padrão para evitar importar dados de outra pessoa no mesmo navegador. A sincronização lê ao entrar e salva após edições. Se outra aba gravar primeiro, o app sinaliza conflito. Aguarde “Sincronizado” antes de fechar. Fotos continuam no projeto.

## Estrutura

```text
src/
  components/layout/   # Navegação, cabeçalho e rodapé
  components/ui/       # Modal, indicadores e componentes reutilizáveis
  features/            # Dashboard, catálogo, treinos, lembretes, perfil e evolução
  data/                # Catálogo inicial e divisão semanal
  hooks/               # Persistência local e acessibilidade do modal
  services/            # Supabase Auth e cliente da API
  state/               # Contexto e estado compartilhado
  styles/              # Tema e estilos globais
  types/               # Tipos do domínio
```

Componentes e estilos ficam em arquivos separados. Estilos específicos ficam junto à funcionalidade correspondente.

## Conexão com a API

Configure as três variáveis de `.env.example` em `.env.local`. Use a chave pública anon do mesmo projeto Supabase da API. Sem configuração, o app funciona em modo local. Inicie a API com `npm start` em `C:\Codes\BOLAO_COPA\api`. A rota `/api/v1/treinos/perfil` usa GET e PUT autenticados. Veja `docs/super-treinos.md` na API.

Nunca coloque senhas, chaves privadas ou credenciais do banco em variáveis `VITE_`: elas são públicas no bundle.

## Vercel

Importe este repositório na Vercel. O `vercel.json` configura:

- Framework: Vite.
- Build: `npm run build`.
- Saída: `dist`.
- Fallback para o aplicativo.

Publique a API com a origem do site em `TREINOS_FRONTEND_ORIGINS`. Autorize o endereço de retorno no Supabase Auth. Configure na Vercel `VITE_API_URL` com a origem HTTPS da API, `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`. Gere um novo build.

Imagens ilustrativas hospedadas no Unsplash e fontes no Google Fonts requerem acesso à internet. A divisão inicial é demonstrativa; ajuste a execução e as cargas com um profissional.

## Demonstrações e avatares

As 56 demonstrações usam URLs externas do [StrengthLog](https://www.strengthlog.com/exercise-directory/). O diretório permite reutilização com link e crédito em projetos não comerciais. As capas são quadros estáticos em WebP servidos por URLs locais. As animações carregam ao abrir a demonstração. A execução ampliada oferece acesso à página original. Exercícios personalizados não recebem demonstração automática.

O avatar e sua camisa usam o e-mail do perfil local. Para substituir o rosto, veja [fotos dos atletas](src/features/profile/faces/README.md).
