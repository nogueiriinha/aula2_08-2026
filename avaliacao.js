const limiteMaximo = 10;
const limiteMinimo = 0;

let nota = 9;
let avaliacao;

if (nota < limiteMinimo || nota > limiteMaximo) {
    console.log('Erro: a nota deve estar entre ${limiteMinimo} e ${limiteMaximo}.');
} else {

if (nota < 6) {
    avaliacao = "Insuficiente";
  } else if (nota < 7) {
    avaliacao = "Regular";
  } else if (nota < 9) {
    avaliacao = "Bom";
  } else {
    avaliacao = "Excelente";
  }
  
  console.log('Nota: ${nota}');
  console.log('Avaliação: ${avaliacao}');
}