const statusDiv = document.getElementById("status");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const p1 = document.getElementById("p1");
const p2 = document.getElementById("p2");
const btnReiniciar = document.getElementById("reiniciar");

let estado = "esperando"; 
let pontos1 = 0;
let pontos2 = 0;


function iniciarRodada() {
  estado = "esperando";
  statusDiv.textContent = "Espere ficar verde...";
  statusDiv.style.color = "blue";
  document.body.style.backgroundColor = "#ccc";

  btn1.disabled = false;
  btn2.disabled = false;
  btnReiniciar.style.display = "none";

  
  let tempo = Math.floor(Math.random() * 3000) + 2000;

  setTimeout(() => {
    estado = "pronto";
    document.body.style.backgroundColor = "green";
    statusDiv.textContent = "Clique agora!";
    statusDiv.style.color = "white";
  }, tempo);
}


function jogadorClicou(num) {
  if (estado === "pronto") {
    statusDiv.textContent = "Jogador " + num + " venceu!";
    statusDiv.style.color = "red";
    if (num === 1) {
      pontos1++;
      p1.textContent = pontos1;
    } else {
      pontos2++;
      p2.textContent = pontos2;
    }
  } else {
    statusDiv.textContent = "Jogador " + num + " clicou cedo demais!";
    statusDiv.style.color = "orange";
  }

  estado = "fim";
  btn1.disabled = true;
  btn2.disabled = true;
  btnReiniciar.style.display = "inline-block";
}


btn1.addEventListener("click", () => jogadorClicou(1));
btn2.addEventListener("click", () => jogadorClicou(2));
btnReiniciar.addEventListener("click", iniciarRodada);


iniciarRodada();