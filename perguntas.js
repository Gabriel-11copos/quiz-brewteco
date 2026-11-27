// Perguntas que aparecem no celular (SEM as respostas certas).
// O gabarito fica só no arquivo telao.html.
const TITULO = "Quiz Superdépor ⚽";

// Tempo total (em segundos) do quiz. Quando acabar, o quiz encerra sozinho
// e as perguntas que a pessoa não respondeu valem zero.
const TEMPO_QUIZ = 10 * 60;

// Contagem (em segundos) depois de apertar "Iniciar quiz". Quando zerar, as perguntas aparecem para todos.
const TEMPO_INSCRICAO = 1 * 60;

// Lojas que aparecem para o participante escolher.
// Pode adicionar, tirar ou renomear à vontade (mantenha entre aspas e separadas por vírgula).
const LOJAS = [
  "Brew Botafogo", "Brew Gávea", "Brew Laranjeiras", "Brew Leblon", "Brew Rosas"
];

const PERGUNTAS = [
  { p: "Deportivo La Coruña e Estrella Galicia nasceram no mesmo ano. Qual?", a: ["1899", "1906", "1912", "1923"] },
  { p: "A Estrella Galicia patrocina a camisa do Deportivo e hoje o logo estampado no peito é de uma versão específica da cerveja. Qual?", a: ["Estrella Galicia Especial", "1906 Reserva Especial", "Estrella Galicia 0,0", "Estrella Galicia Pilsen"] },
  { p: "Qual destes jogadores brasileiros foi ídolo do Deportivo?", a: ["Ronaldinho", "Bebeto", "Romário", "Kaká"] },
  { p: "Quais dois jogadores do Deportivo foram campeões do mundo com o Brasil em 1994?", a: ["Bebeto e Mauro Silva", "Djalminha e Bebeto", "Romário e Mauro Silva", "Djalminha e Rivaldo"] },
  { p: "Em que temporada o Deportivo foi campeão da La Liga, seu maior título?", a: ["1993/94", "1999/2000", "2003/04", "2007/08"] },
  { p: "Em 2002, o Deportivo foi campeão da Copa do Rei vencendo a final no Bernabéu, no dia do centenário do clube da casa. Qual foi o adversário?", a: ["Barcelona", "Real Madrid", "Atlético de Madrid", "Valencia"] },
  { p: "Qual é o nome do estádio do Deportivo?", a: ["Balaídos", "Mestalla", "Riazor", "San Mamés"] },
  { p: "Bônus: Por qual apelido ficou conhecido o Deportivo na sua era de ouro, nos anos 90 e 2000?", a: ["Superdépor", "Los Galácticos", "La Máquina", "El Submarino Amarillo"] }
];
