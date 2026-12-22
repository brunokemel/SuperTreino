import { Bell, BookOpen, Dumbbell, Users } from "lucide-react";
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
        <Users size={20} />
        <p>
          <strong>Treine com outras pessoas</strong>Em “Editar divisão”, escolha
          “Compartilhar treino” e informe o usuário. Em “Grupos de treino”, crie
          um grupo ou entre com um código. Selecione o dia para comentar. “Pegar
          treino” copia um dia. “Usar como treino principal” copia os dias
          publicados após sua confirmação.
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
