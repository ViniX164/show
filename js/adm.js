import { db } from "./firebase.js";
import {
  doc,
  getDoc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const nomeSpan = document.getElementById("nomeCliente");
const codigoSpan = document.getElementById("codigoIngresso");
const qtdSpan = document.getElementById("quantidadeIngresso");
const areaResultado = document.getElementById("resultado");
const btnLiberar = document.getElementById("btnLiberar");

const codigoManual = document.getElementById("codigoManual");
const btnBuscar = document.getElementById("btnBuscar");

async function buscarIngresso(codigo) {
  const ref = doc(db, "ingressos", codigo);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    alert("Código não encontrado");
    return;
  }

  const ingresso = snap.data();

  if (ingresso.usado) {
    alert("Ingresso já utilizado");
    return;
  }

  nomeSpan.innerText = ingresso.nome;
  codigoSpan.innerText = ingresso.codigo;
  qtdSpan.innerText = ingresso.quantidade;

  areaResultado.classList.remove("hidden");
}

btnBuscar.addEventListener("click", () => {
  buscarIngresso(codigoManual.value.trim());
});

const scanner = new Html5Qrcode("scanner");

scanner.start(
  { facingMode: "environment" },
  { fps: 10, qrbox: 250 },
  (codigo) => {
    scanner.stop();
    buscarIngresso(codigo);
  }
);

btnLiberar.addEventListener("click", async () => {
  const codigo = codigoSpan.innerText;

  await updateDoc(doc(db, "ingressos", codigo), { usado: true });

  alert("Entrada liberada ✅");
  areaResultado.classList.add("hidden");

  scanner.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 250 },
    () => {}
  );
});
