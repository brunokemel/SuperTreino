import { Bell, BookOpen, Dumbbell } from "lucide-react";
export function HelpContent() {
  return (
    <>
      <span className="eyebrow">UM PASSO DE CADA VEZ</span>
      <h2>Como funciona</h2>
      <div className="help-item">
        <Dumbbell size={20} />
        <p>
          <strong>Monte sua semana</strong>Edite os exercícios de cada dia em
          “Meus treinos”.
        </p>
      </div>
      <div className="help-item">
        <BookOpen size={20} />
        <p>
          <strong>Seu catálogo</strong>Busque exercícios, adicione ao dia
          selecionado ou crie os seus.
        </p>
      </div>
      <div className="help-item">
        <Bell size={20} />
        <p>
          <strong>Mantenha a constância</strong>Lembretes funcionam com o
          aplicativo aberto. Conclua treinos para registrar sua evolução.
        </p>
      </div>
      <p className="form-note">
        Divisão inicial ilustrativa. Ajuste carga e execução com orientação de
        um profissional. Entre para sincronizar os dados entre dispositivos.
      </p>
    </>
  );
}
