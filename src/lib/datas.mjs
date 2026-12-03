// Datas do Dia das Mães no Brasil: segundo domingo de maio.

/** @param {number} ano @returns {Date} meia-noite (hora local) do 2º domingo de maio */
export function diaDasMaes(ano) {
  const primeiroDeMaio = new Date(ano, 4, 1);
  const diaSemana = primeiroDeMaio.getDay(); // 0 = domingo
  const primeiroDomingo = diaSemana === 0 ? 1 : 8 - diaSemana;
  return new Date(ano, 4, primeiroDomingo + 7);
}

/**
 * Próximo Dia das Mães a partir de uma data. No próprio dia, ainda conta como "próximo".
 * @param {Date} [agora]
 */
export function proximoDiaDasMaes(agora = new Date()) {
  const ano = agora.getFullYear();
  const desteAno = diaDasMaes(ano);
  const fimDoDia = new Date(desteAno.getTime() + 24 * 60 * 60 * 1000);
  return agora < fimDoDia ? desteAno : diaDasMaes(ano + 1);
}

/** "9 de maio de 2027" */
export function formatarDataLonga(data) {
  return data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
}
