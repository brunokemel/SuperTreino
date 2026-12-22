import assert from "node:assert/strict";
import { test, after } from "node:test";
import React from "react";
import { renderToString } from "react-dom/server";
import { ThemeProvider, ServerStyleSheet } from "styled-components";
import { createServer } from "vite";

const storage = new Map();
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
};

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

test("contas novas e existentes não herdam dados do visitante", async () => {
  const { AccountContext } = await server.ssrLoadModule(
    "/src/state/Account.ts",
  );
  storage.set("st-name", JSON.stringify("Visitante"));
  storage.set(
    "st-history",
    JSON.stringify([{ day: 0, date: new Date().toISOString() }]),
  );
  function Snapshot() {
    const { name, history, variants, profileId } = useAppState();
    return [name, history.length, variants[profileId]].join("|");
  }
  function snapshot(dados) {
    return renderToString(
      React.createElement(
        AccountContext.Provider,
        {
          value: {
            id: "abc",
            email: "teste@example.org",
            initialName: "Nova",
            versao: dados ? 1 : 0,
            dados,
          },
        },
        React.createElement(Snapshot),
      ),
    );
  }
  try {
    assert.equal(snapshot(null), "Nova|0|");
    assert.equal(snapshot({ name: "Ana", color: 0, history: [] }), "Ana|0|0");
  } finally {
    storage.clear();
  }
});

test("catálogo salvo usa capas estáticas mesmo com nomes personalizados", async () => {
  const { initialExercises } = await server.ssrLoadModule(
    "/src/data/workouts.ts",
  );
  const exercise = initialExercises[1];
  storage.set("st-catalog-version", "2");
  storage.set(
    "st-exercises",
    JSON.stringify([{ ...exercise, name: "Meu supino", image: exercise.demo }]),
  );
  try {
    const { html } = render(Catalog, { page: "Catálogo" });
    assert.match(html, /src="\/capas\/2\.webp"/);
    assert.match(html, /Meu supino/);
    assert.doesNotMatch(html, /src="[^"]*\.gif/);
  } finally {
    storage.clear();
  }
});

function render(Component = App, overrides = {}) {
  const sheet = new ServerStyleSheet();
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
          React.createElement(Preview),
        ),
      ),
    );
    return { html, css: sheet.getStyleTags() };
  } finally {
    sheet.seal();
  }
}

test("dashboard renders the five-day split and styled-components theme", () => {
  storage.clear();
  const { html, css } = render();
  for (const title of [
    "Peito e tríceps",
    "Quadríceps",
    "Costas e bíceps",
    "Posterior e panturrilha",
    "Ombros completos",
  ])
    assert.ok(html.includes(title), title);
  assert.ok(html.includes("Começar meu treino"));
  assert.ok(css.includes("#f46b35"));
});

test("local profile, custom day title and prescriptions restore correctly", () => {
  storage.clear();
  storage.set("st-name", JSON.stringify("Bruna"));
  storage.set(
    "st-workout-titles",
    JSON.stringify([
      "Peito personalizado",
      "Quadríceps",
      "Costas e bíceps",
      "Posterior",
      "Ombros",
    ]),
  );
  storage.set(
    "st-prescriptions",
    JSON.stringify({ "0:1": { sets: 5, reps: "8–10" } }),
  );
  const { html } = render();
  assert.ok(html.includes("Bruna"));
  assert.ok(html.includes("Peito personalizado"));
  assert.ok(html.includes("8–10"));
  assert.ok(render(WorkoutEditor).html.includes('value="5"'));
  assert.ok(render(WorkoutSession).html.includes("Peito personalizado"));
  storage.clear();
});

test("catalog, workout, login and progress views render without runtime errors", () => {
  storage.clear();
  assert.ok(
    render(Catalog, { page: "Catálogo" }).html.includes("Novo exercício"),
  );
  assert.ok(render(WorkoutEditor).html.includes("Adicionar exercício"));
  assert.ok(render(WorkoutSession).html.includes('disabled=""'));
  assert.ok(render(LoginForm).html.includes("Entrar na demonstração"));
  assert.ok(render(Progress).html.includes("Seu primeiro capítulo"));
});

test("completed workout history is restored from local storage", () => {
  storage.clear();
  storage.set(
    "st-history",
    JSON.stringify([{ date: "2026-12-21T18:00:00.000Z", day: 0 }]),
  );
  assert.ok(render(Progress).html.includes("Concluído"));
  storage.clear();
});

test("catálogo antigo mantém edições e exclusões e recebe as novas demonstrações uma vez", async () => {
  storage.clear();
  const { initialExercises } = await server.ssrLoadModule(
    "/src/data/workouts.ts",
  );
  assert.equal(new Set(initialExercises.map((e) => e.demo)).size, 56);
  assert.ok(
    initialExercises.every(
      (e) =>
        e.demo?.startsWith("https://") &&
        e.source?.startsWith("https://www.strengthlog.com/"),
    ),
  );
  storage.set(
    "st-exercises",
    JSON.stringify([{ ...initialExercises[0], sets: 7, demo: undefined }]),
  );
  const catalog = () => render(Catalog, { page: "Catálogo" }).html;
  const html = catalog();
  assert.match(html, /Ver execução de Supino reto com barra/);
  assert.match(html, /Elevação pélvica/);
  assert.doesNotMatch(html, /Supino inclinado com halteres/);
  assert.match(render(WorkoutEditor).html, /value="7"/);
  storage.set("st-catalog-version", "2");
  assert.doesNotMatch(catalog(), /Elevação pélvica/);
  storage.clear();
});
test("avatar recupera a camisa do perfil e identifica a foto sem expor o e-mail no nome", async () => {
  const { profileKey } = await server.ssrLoadModule(
    "/src/features/profile/Avatar.tsx",
  );
  const id = "teste@example.org";
  assert.equal(profileKey(id), profileKey(" TESTE@example.org "));
  assert.notEqual(profileKey(id), profileKey("outra@example.org"));
  const html = render(LoginForm, { profileId: id, variants: { [id]: 2 } }).html;
  assert.ok(html.includes(profileKey(id)));
  assert.match(html, /Camisa roxa" aria-pressed="true"/);
});
