//--------------------------------------------------------------------------------------------------------------------
// UI: controla a interface do SkillMatch.
// Alterna o tema, exibe as mensagens da tela e monta os cards de vagas com os resultados da análise do motor.js.
//--------------------------------------------------------------------------------------------------------------------

import { carregarTema, salvarTema } from "./dados.js";

export function iniciarTema() {
  const html = document.documentElement;
  const themeBtn = document.getElementById("theme-btn");
  const themeIcon = document.getElementById("theme-icon");

  function aplicarTema(tema) {
    html.dataset.theme = tema;

    if (tema === "dark") {
      themeIcon.src = "./assets/icons/Light.svg";
      themeBtn.setAttribute("aria-label", "Ativar tema claro");
    } else {
      themeIcon.src = "./assets/icons/Dark.svg";
      themeBtn.setAttribute("aria-label", "Ativar tema escuro");
    }
  }

  const temaSalvo = carregarTema();
  aplicarTema(temaSalvo);

  themeBtn.addEventListener("click", () => {
    const temaAtual = html.dataset.theme;
    const novoTema = temaAtual === "dark" ? "light" : "dark";

    aplicarTema(novoTema);
    salvarTema(novoTema);
  });
}
