import assert from "node:assert/strict";
import { test, after } from "node:test";
import React from "react";
import { renderToString } from "react-dom/server";
import { ThemeProvider, ServerStyleSheet } from "styled-components";
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
const { default: App } = await server.ssrLoadModule("/src/App.tsx");
const { theme } = await server.ssrLoadModule("/src/styles/theme.ts");
const { AppContext } = await server.ssrLoadModule("/src/state/AppContext.tsx");
const { useAppState } = await server.ssrLoadModule("/src/state/useAppState.ts");
const { Catalog } = await server.ssrLoadModule(
  "/src/features/catalog/Catalog.tsx",
);
const { WorkoutEditor } = await server.ssrLoadModule(
  "/src/features/workouts/WorkoutEditor.tsx",
);
const { WorkoutSession } = await server.ssrLoadModule(
  "/src/features/workouts/WorkoutSession.tsx",
);
const { Progress } = await server.ssrLoadModule(
  "/src/features/progress/Progress.tsx",
);
const { LoginForm } = await server.ssrLoadModule(
  "/src/features/profile/LoginForm.tsx",
);

after(async () => {
  await server.close();
});

const { Session } = await server.ssrLoadModule(
  "/src/features/profile/Session.tsx",
);
const { AccountContext } = await server.ssrLoadModule("/src/state/Account.ts");
const { setCatalog } = await server.ssrLoadModule("/src/data/workouts.ts");
const exercise = {
  id: 1,
  name: "Supino",
  group: "Peito",
  equipment: "Barra",
  sets: 4,
  reps: "10",
  demo: "/midia/1.mp4",
  image: "/capas/1.webp",
};
const defaults = {
  exercises: [exercise],
  plan: [[1], [], [], [], []],
  reminders: [],
  days: [
    "Peito e tríceps",
    "Quadríceps",
    "Costas e bíceps",
    "Posterior e panturrilha",
    "Ombros completos",
  ].map((title, i) => ({ name: title, short: String(i), title, groups: [] })),
};
setCatalog(defaults);
function render(Component = App, dados = null, overrides = {}) {
  const sheet = new ServerStyleSheet();
  const account = {
    id: "1",
    login: "atleta",
    initialName: "Atleta",
    versao: dados ? 1 : 0,
    dados,
  };
  function Preview() {
    const state = useAppState();
    return React.createElement(
      AppContext.Provider,
      { value: { ...state, ...overrides } },
      React.createElement(Component),
    );
  }
  try {
    const html = renderToString(
      sheet.collectStyles(
        React.createElement(
          ThemeProvider,
          { theme },
          React.createElement(
            AccountContext.Provider,
            { value: account },
            React.createElement(Preview),
          ),
        ),
      ),
    );
    return { html, css: sheet.getStyleTags() };
  } finally {
    sheet.seal();
  }
}
test("sem sessão mostra só usuário e senha", () => {
  const html = renderToString(
    React.createElement(Session, null, React.createElement(App)),
  );
  assert.match(html, /autocomplete="username"/i);
  assert.match(html, /type="password"/);
  assert.doesNotMatch(html, /visitante|demonstração|Começar meu treino/i);
});
test("divisão carregada da API e tema", () => {
  const { html, css } = render();
  for (const day of defaults.days) assert.ok(html.includes(day.title));
  assert.ok(css.includes("#f46b35"));
});
test("perfil mantém personalização, séries e histórico", () => {
  const dados = {
    ...defaults,
    name: "Ana",
    color: 2,
    workoutTitles: ["Treino da Ana", "B", "C", "D", "E"],
    prescriptions: { "0:1": { sets: 5, reps: "8–10" } },
    history: [{ date: "2026-12-21T18:00:00Z", day: 0 }],
  };
  assert.match(render(App, dados).html, /Treino da Ana/);
  assert.match(render(WorkoutEditor, dados).html, /value="5"/);
  assert.match(render(WorkoutSession, dados).html, /8–10/);
  assert.match(render(Progress, dados).html, /Concluído/);
  assert.match(
    render(LoginForm, dados).html,
    /Camisa roxa" aria-pressed="true"/,
  );
});
test("catálogo restaura capas sem acessar URLs antigas do perfil", () => {
  const html = render(
    Catalog,
    {
      exercises: [
        {
          ...exercise,
          image: "https://example.org/antiga.gif",
          name: "Meu supino",
        },
      ],
    },
    { page: "Catálogo" },
  ).html;
  assert.match(html, /Meu supino/);
  assert.match(html, /capas\/1.webp/);
  assert.doesNotMatch(html, /antiga.gif/);
});
