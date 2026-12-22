import { useRef, useState } from "react";
import { CirclePlay, ExternalLink, X } from "lucide-react";
import type { Exercise } from "../../types";
import { Viewer, Launch } from "./Demo.styles";

function Cover({ exercise }: { exercise: Exercise }) {
  const [state, setState] = useState("loading");
  if (state === "error") return <small>Imagem indisponível</small>;
  return (
    <img
      src={exercise.image}
      alt={exercise.name}
      loading="lazy"
      className={state}
      onLoad={() => setState("ready")}
      onError={() => setState("error")}
    />
  );
}

export function Demo({
  exercise: e,
  cover = false,
}: {
  exercise: Exercise;
  cover?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!e.demo) return cover ? <Cover key={e.image} exercise={e} /> : null;
  return (
    <>
      <Launch
        type="button"
        $cover={cover}
        aria-label={"Ver execução de " + e.name}
        onClick={() => {
          setFailed(false);
          setOpen(true);
          ref.current?.showModal();
        }}
      >
        {cover && <Cover key={e.image} exercise={e} />}
        <span>
          <CirclePlay size={18} /> Ver execução
        </span>
      </Launch>
      <Viewer
        ref={ref}
        aria-label={e.name}
        onClose={() => setOpen(false)}
        onKeyDown={(event) => event.stopPropagation()}
      >
        <header>
          <strong>{e.name}</strong>
          <button
            type="button"
            aria-label="Fechar demonstração"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
        </header>
        {open &&
          (failed ? (
            <p>Mídia indisponível. Abra a demonstração na fonte.</p>
          ) : e.demo.endsWith(".mp4") ? (
            <video
              src={e.demo}
              autoPlay
              muted
              loop
              playsInline
              controls
              onError={() => setFailed(true)}
            />
          ) : (
            <img
              src={e.demo}
              alt={"Execução de " + e.name}
              onError={() => setFailed(true)}
            />
          ))}
        <a href={e.source} target="_blank" rel="noreferrer">
          Demonstração por StrengthLog <ExternalLink size={15} />
        </a>
      </Viewer>
    </>
  );
}
