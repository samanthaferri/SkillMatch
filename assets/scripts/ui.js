//--------------------------------------------------------------------------------------------------------------------
// UI: controla a interface do SkillMatch.
// Alterna o tema, exibe as mensagens da tela e monta os cards de vagas com os resultados da análise do motor.js.
//--------------------------------------------------------------------------------------------------------------------

import { carregarTema, salvarTema } from "./dados.js";

export function iniciarTema() {
  const html = document.documentElement;
  const themeBtn = document.getElementById("theme-btn");

  function aplicarTema(tema) {
    html.dataset.theme = tema;

    const temaEscuroAtivo = tema === "dark"; //compara o tema recebido com "dark" (true ou false)
    themeBtn.setAttribute("aria-pressed", temaEscuroAtivo ? "true" : "false"); //escreve "true" ou "false" no aria pressed
  }

  const temaSalvo = carregarTema(); //lê o tema salvo no localstorage -> light na primeira visita
  aplicarTema(temaSalvo);

  themeBtn.addEventListener("click", () => {
    const temaAtual = html.dataset.theme; //data-theme que está no html no momento

    let novoTema;
    if (temaAtual === "dark") {
      novoTema = "light";
    } else {
      novoTema = "dark";
    }

    aplicarTema(novoTema); //muda o visual e o estado do botao agr
    salvarTema(novoTema); //guarda essa escolha pra quando o usuario voltar
  });
}
