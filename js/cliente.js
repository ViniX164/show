import { db } from "./firebase.js";
import {
  doc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const nomeInput = document.getElementById("nomeCliente");
const qtdInput = document.getElementById("quantidade");
const valorTotal = document.getElementById("valorTotal");
const btnComprar = document.getElementById("btnComprar");
const areaQR = document.getElementById("areaQR");
const codigoTexto = document.getElementById("codigoTexto");
const statusEntrada = document.getElementById("statusEntrada");

// Atualiza valor
qtdInput.addEventListener("input", () => {
  valorTotal.innerText = `R$ ${(qtdInput.value * 200).toFixed(2)}`;
});

btnComprar.addEventListener("click", async () => {
  const nome = nomeInput.value.trim();
  const quantidade = Number(qtdInput.value);

  if (!nome || quantidade < 1) {
    alert("Preencha corretamente");
    return;
  }

  const codigo = Math.floor(10000 + Math.random() * 90000).toString();

  const ingresso = {
    nome,
    quantidade,
    codigo,
    usado: false,
    criadoEm: Date.now()
  };

  try {
    await setDoc(doc(db, "ingressos", codigo), ingresso);

    areaQR.innerHTML = "";
    codigoTexto.innerText = `Código: ${codigo}`;

    new QRCode(areaQR, {
      text: codigo,
      width: 220,
      height: 220
    });

    statusEntrada.classList.remove("hidden");
    statusEntrada.innerText = "Aguardando liberação…";

    const ref = doc(db, "ingressos", codigo);

    onSnapshot(ref, (snap) => {
      if (snap.exists() && snap.data().usado === true) {
        statusEntrada.innerText = "🎉 Entrada liberada!";
      }
    });

  } catch (e) {
    console.error(e);
    alert("Erro ao gerar ingresso");
  }
});
