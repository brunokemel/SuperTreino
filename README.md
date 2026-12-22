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
- Perfil de demonstração. Sem autenticação real nesta etapa.

Dados persistem no `localStorage` deste navegador. O compartilhamento entre amigos, autenticação, sincronização e notificações com o app fechado dependem do backend.

## Estrutura

```text
src/
  components/layout/   # Navegação, cabeçalho e rodapé
  components/ui/       # Modal, indicadores e componentes reutilizáveis
  features/            # Dashboard, catálogo, treinos, lembretes, perfil e evolução
  data/                # Catálogo inicial e divisão semanal
  hooks/               # Persistência local e acessibilidade do modal
  services/            # Cliente HTTP para a futura API
  state/               # Contexto e estado compartilhado
  styles/              # Tema e estilos globais
  types/               # Tipos do domínio
```

Componentes e estilos ficam em arquivos separados. Estilos específicos ficam junto à funcionalidade correspondente.

## Conectar API depois

Copie `.env.example` para `.env.local` e informe `VITE_API_URL`. O cliente está em `src/services/api.ts`. Os dados ainda são locais; configurar a variável não conecta automaticamente as funcionalidades. Endpoints, autenticação e contratos precisam ser integrados conforme sua API.

Nunca coloque senhas, chaves privadas ou credenciais do banco em variáveis `VITE_`: elas são públicas no bundle.

## Vercel

Importe este repositório na Vercel. O `vercel.json` configura:

- Framework: Vite.
- Build: `npm run build`.
- Saída: `dist`.
- Fallback para o aplicativo.

Quando integrar a API, configure `VITE_API_URL` nas variáveis de ambiente da Vercel e faça outro deploy. Publicação não foi executada nesta etapa.

Imagens ilustrativas hospedadas no Unsplash e fontes no Google Fonts requerem acesso à internet. A divisão inicial é demonstrativa; ajuste a execução e as cargas com um profissional.

## Demonstrações e avatares

As 56 demonstrações usam URLs externas do [StrengthLog](https://www.strengthlog.com/exercise-directory/). O diretório permite reutilização com link e crédito em projetos não comerciais. As capas são quadros estáticos em WebP servidos por URLs locais. As animações carregam ao abrir a demonstração. A execução ampliada oferece acesso à página original. Exercícios personalizados não recebem demonstração automática.

O avatar e sua camisa usam o e-mail do perfil local. Para substituir o rosto, veja [fotos dos atletas](src/features/profile/faces/README.md).
