//--------------------------------------------------------------
// DADOS: carrega as vagas do catálogo com fetch e salva
// Recupera o perfil do candidato e o tema no localStorage
// //--------------------------------------------------------------

const CHAVE_TEMA = "skillmatch-tema";

export function carregarTema() {
  const temaSalvo = localStorage.getItem(CHAVE_TEMA);

  if (temaSalvo === "dark") {
    return "dark";
  }
  return "light";
}

export function salvarTema(tema) {
  localStorage.setItem(CHAVE_TEMA, tema);
}
