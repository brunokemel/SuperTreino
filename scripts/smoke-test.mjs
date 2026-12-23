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
test("Treino IA envia o catálogo e troca apenas a ficha confirmada", async () => {
  const { trainingContext, replaceDay } = await server.ssrLoadModule("/src/features/trainingContext.ts");
  const app = {
    ...defaults,
    exercises: [exercise, { ...exercise, id: 987, name: "Remada" }],
    plan: [[1], [1], [], [], []],
    workoutTitles: defaults.days.map(d => d.title),
    prescriptions: { "0:1": { sets: 2 }, "1:1": { reps: "9" } },
  };
  const context = trainingContext(app, 0);
  assert.deepEqual(context.catalog[1], ["Remada", "Peito", "Barra"]);
  assert.deepEqual(context.week[0][1], [[1, 2, "10"]]);
  assert.ok(!JSON.stringify(context).includes("/midia/"));
  const items = [{ id: 987, name: "Remada", sets: 3, reps: "12" }];
  const next = replaceDay(app, 0, "Costas", items);
  assert.deepEqual(next.plan, [[987], [1], [], [], []]);
  assert.deepEqual(next.prescriptions, { "0:987": { sets: 3, reps: "12" }, "1:1": { reps: "9" } });
  assert.deepEqual(app.plan[0], [1]);
  assert.throws(() => replaceDay({...app, exercises: [exercise]}, 0, "Costas", items));
});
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
test("perfil mantém personalização, séries e histórico", (t) => {
  t.mock.timers.enable({
    apis: ["Date"],
    now: new Date(2026, 11, 21, 12).getTime(),
  });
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

test("compartilha só o treino e importa sem alterar o catálogo ou outros dias", async () => {
  const { snapshot, importWorkout } = await server.ssrLoadModule(
    "/src/features/community/workoutCopy.ts",
  );
  const current = {
    ...defaults,
    workoutTitles: ["A", "B", "C", "D", "E"],
    prescriptions: { "0:1": { sets: 6 }, "1:1": { sets: 2 } },
  };
  const copy = snapshot("Força", [
    { ...exercise, name: "Supino adaptado", sets: 5, reps: "8" },
    { ...exercise, id: 99, sets: 3 },
  ]);
  assert.equal(copy.exercises[0].demo, undefined);
  assert.equal(copy.exercises[0].image, undefined);
  const result = importWorkout(current, 1, copy);
  const [custom, original] = result.plan[1];
  assert.notEqual(custom, 1);
  assert.equal(original, 1);
  assert.equal(result.exercises.length, 2);
  assert.equal(result.exercises[0].name, "Supino");
  assert.deepEqual(result.prescriptions["1:" + custom], { sets: 5, reps: "8" });
  assert.deepEqual(result.prescriptions["1:1"], { sets: 3, reps: "10" });
  assert.deepEqual(result.prescriptions["0:1"], { sets: 6 });
  assert.deepEqual(result.workoutTitles, ["A", "Força", "C", "D", "E"]);
  assert.deepEqual(current.plan[1], []);
  assert.deepEqual(importWorkout(result, 1, copy), result);
});

test("menu, envio, grupos e telas de carregamento", async (t) => {
  t.mock.timers.enable({
    apis: ["Date"],
    now: new Date(2026, 11, 21, 12).getTime(),
  });
  const { Loading } = await server.ssrLoadModule(
    "/src/features/profile/Loading.tsx",
  );
  const { ShareWorkout, Inbox } = await server.ssrLoadModule(
    "/src/features/community/Sharing.tsx",
  );
  const { Groups } = await server.ssrLoadModule(
    "/src/features/community/Groups.tsx",
  );
  assert.match(render().html, /Treinos recebidos/);
  assert.match(render(WorkoutEditor).html, /Compartilhar treino/);
  assert.match(render(ShareWorkout).html, /Usuário de destino/);
  assert.match(render(Inbox).html, /Buscando treinos/);
  assert.match(render(Groups).html, /Grupos de treino/);
  assert.match(render(Catalog).html, /class="loading"/);
  for (const stage of [0, 1, 2]) {
    const html = renderToString(React.createElement(Loading, { stage }));
    assert.match(html, /role="status"/);
    assert.equal(html.match(/aria-current="step"/g).length, 1);
  }
});

test("login completo usa uma requisição e a API antiga mantém o fallback", async (t) => {
  const { login } = await server.ssrLoadModule("/src/services/auth.ts");
  const { loadAccount } = await server.ssrLoadModule("/src/services/api.ts");
  const perfil = { id: "1", login: "ana", nome: "Ana", versao: 0, dados: null };
  const urls = [];
  const responses = [
    { token: "abc", perfil, catalogo: defaults },
    perfil,
    defaults,
    { ...perfil, catalogo: defaults },
  ];
  const storage = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: { setItem() {} },
  });
  t.after(() => {
    if (storage) Object.defineProperty(globalThis, "sessionStorage", storage);
    else delete globalThis.sessionStorage;
  });
  t.mock.method(globalThis, "fetch", async (url, options) => {
    urls.push(url.split("/").at(-1));
    if (url.endsWith("/login"))
      assert.equal(JSON.parse(options.body).inicio, true);
    return Response.json(responses.shift());
  });
  const result = await login("ana", "teste");
  const first = await loadAccount(result.token, {
    ...result.perfil,
    catalogo: result.catalogo,
  });
  assert.deepEqual(urls, ["login"]);
  assert.equal(first.user.initialName, "Ana");
  assert.deepEqual(await loadAccount("abc"), first);
  assert.deepEqual(await loadAccount("abc"), first);
  assert.deepEqual(urls, [
    "login",
    "perfil?inicio=1",
    "catalogo",
    "perfil?inicio=1",
  ]);
});

test("semana do grupo mantém dias ausentes e séries independentes no mesmo exercício", async () => {
  const { importWeek, snapshot } = await server.ssrLoadModule(
    "/src/features/community/workoutCopy.ts",
  );
  const current = {
    ...defaults,
    workoutTitles: ["A", "B", "C", "D", "E"],
    prescriptions: { "0:1": { sets: 4 } },
  };
  const custom = { ...exercise, id: 72, name: "Remada adaptada" };
  const week = {
    1: snapshot("Costas", [custom]),
    4: snapshot("Misto", [{ ...custom, sets: 2, reps: "15" }, exercise]),
  };
  const result = importWeek(current, week);
  assert.deepEqual(result.workoutTitles, ["A", "Costas", "C", "D", "Misto"]);
  assert.equal(result.exercises.length, 2);
  const [id] = result.plan[1];
  assert.deepEqual(result.plan[4], [id, 1]);
  assert.deepEqual(result.prescriptions["1:" + id], { sets: 4, reps: "10" });
  assert.deepEqual(result.prescriptions["4:" + id], { sets: 2, reps: "15" });
  assert.deepEqual(result.plan[0], [1]);
  assert.deepEqual(result.prescriptions["0:1"], { sets: 4 });
  assert.deepEqual(current.plan[1], []);
});

test("sala abre no dia local, permite descanso, comentários e cópia da semana", async (t) => {
  const { weekday } = await server.ssrLoadModule("/src/data/workouts.ts");
  const { Room } = await server.ssrLoadModule(
    "/src/features/community/Room.tsx",
  );
  for (let i = 0; i < 7; i++)
    assert.equal(weekday(new Date(2026, 11, 21 + i, 0, 1)), i);
  t.mock.timers.enable({
    apis: ["Date"],
    now: new Date(2026, 11, 22, 12).getTime(),
  });
  const group = {
    id: "1",
    login: "atleta",
    membros: ["bia"],
    treinos: { 1: { title: "Quadríceps", exercises: [exercise] } },
  };
  const show = (day) =>
    render(() =>
      React.createElement(Room, { group, day, busy: false, setDay: () => {} }),
    ).html;
  const html = show(weekday());
  assert.match(html, /Quadríceps/);
  assert.match(html, /aria-current="date" aria-pressed="true"/);
  assert.match(html, /Pegar treino/);
  assert.match(html, /Usar como treino principal/);
  assert.match(html, /Enviar comentário/);
  assert.match(html.replaceAll("<!-- -->", ""), /@bia/);
  const sunday = show(6);
  assert.match(sunday, /Dia de descanso/);
  assert.doesNotMatch(sunday, /Pegar treino/);
  assert.match(sunday, /Usar como treino principal/);
});
