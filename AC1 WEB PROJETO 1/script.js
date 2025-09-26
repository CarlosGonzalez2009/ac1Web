
let vermelho = document.getElementById("vermelho");
let amarelo = document.getElementById("amarelo");
let verde = document.getElementById("verde");
let botao = document.getElementById("botao");

let corAtual = 0; 


function trocarCor() {

  vermelho.style.backgroundColor = "#111";
  amarelo.style.backgroundColor = "#111";
  verde.style.backgroundColor = "#111";

  if (corAtual === 0) {
    vermelho.style.backgroundColor = "red";
    corAtual = 1;
  } else if (corAtual === 1) {
    amarelo.style.backgroundColor = "yellow";
    corAtual = 2;
  } else {
    verde.style.backgroundColor = "green";
    corAtual = 0;
  }
}

botao.addEventListener("click", trocarCor);
