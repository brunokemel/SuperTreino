import { Demo } from "./Demo";
import { ArrowRight, Pencil, Plus, Search } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { groups, days } from "../../data/workouts";
import { CatalogContainer } from "./Catalog.styles";
export function Catalog() {
  const {
    page,
    exercises,
    plan,
    setPlan,
    day,
    filter,
    setFilter,
    query,
    setQuery,
    setModal,
    setNotice,
    shown,
    navigate,
    setEditingExercise,
  } = useApp();
  return (
    <CatalogContainer>
      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <h2>
              Explore o catálogo
              <span className="tiny-tag neutral">
                {exercises.length} EXERCÍCIOS
              </span>
            </h2>
            <p>
              Demonstrações por{" "}
              <a
                href="https://www.strengthlog.com/exercise-directory/"
                target="_blank"
                rel="noreferrer"
              >
                <u>StrengthLog</u>
              </a>
            </p>
          </div>
          {page === "Visão geral" ? (
            <button
              className="text-button"
              onClick={() => navigate("Catálogo")}
            >
              Ver catálogo completo
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              className="button primary compact"
              onClick={() => {
                setEditingExercise(null);
                setModal("exercise");
              }}
            >
              <Plus size={16} />
              Novo exercício
            </button>
          )}
        </div>
        <div className="catalog-controls">
          <label className="search-box">
            <Search size={18} />
            <input
              aria-label="Buscar exercícios"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar exercício, músculo ou equipamento..."
            />
          </label>
          <div className="filter-tabs">
            {["Todos", ...groups].map((f) => (
              <button
                className={filter === f ? "selected" : ""}
                key={f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="catalog-grid">
          {shown.slice(0, page === "Visão geral" ? 4 : undefined).map((e) => (
            <article className="catalog-card" key={e.id}>
              <div className="catalog-image">
                <Demo exercise={e} cover />
                <span>{e.group}</span>
                <button
                  className="add"
                  aria-label={`Adicionar ${e.name} ao treino`}
                  onClick={() => {
                    if (plan[day].includes(e.id)) {
                      setNotice(
                        "Esse exercício já está no treino selecionado.",
                      );
                      return;
                    }
                    setPlan(
                      plan.map((ids, i) => (i === day ? [...ids, e.id] : ids)),
                    );
                    setNotice(
                      `${e.name} adicionado a ${days[day].name.toLowerCase()}.`,
                    );
                  }}
                >
                  <Plus size={18} />
                </button>
              </div>
              <div className="catalog-card-body">
                <span>{e.equipment.toUpperCase()}</span>
                <h3>{e.name}</h3>
                <div>
                  <span>
                    {e.sets} séries <i>•</i> {e.reps} repetições
                  </span>
                  <button
                    className="icon-button"
                    aria-label={`Editar ${e.name}`}
                    onClick={() => {
                      setEditingExercise(e);
                      setModal("exercise");
                    }}
                  >
                    <Pencil size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {!shown.length && (
          <div className="empty-state">
            <Search size={28} />
            <h3>Nenhum exercício encontrado</h3>
            <p>Tente outro nome ou grupo muscular.</p>
          </div>
        )}
        {page === "Catálogo" && (
          <p className="catalog-hint">
            O botão + adiciona ao treino de {days[day].name.toLowerCase()}.{" "}
            <button
              className="text-button"
              onClick={() => navigate("Meus treinos")}
            >
              Alterar dia
            </button>
          </p>
        )}
      </section>
    </CatalogContainer>
  );
}
