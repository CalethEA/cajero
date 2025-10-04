let usuario = "";
let usuarios = {};
let saldo = 0;
let historial = [];

window.onload = function () {
  const actual = JSON.parse(localStorage.getItem("usuario_actual"));
  usuarios = JSON.parse(localStorage.getItem("usuario") || "{}");

  if (!actual || !usuarios[actual.usuario]) {
    alert("Sesión inválida");
    window.location.href = "index.html";
    return;
  }

  usuario = actual.usuario;
  saldo = usuarios[usuario].saldo;
  historial = JSON.parse(localStorage.getItem("historial_" + usuario) || "[]");

  document.getElementById("usuario").textContent = usuario;
  document.getElementById("saldo").textContent = saldo;
  mostrarHistorial();
};

function actualizarSaldo() {
  document.getElementById("saldo").textContent = saldo;
  usuarios[usuario].saldo = saldo;
  localStorage.setItem("usuario", JSON.stringify(usuarios));
}

function registrarTransaccion(tipo, monto) {
  const fecha = new Date().toLocaleString();
  historial.push({ tipo, monto, fecha });
  localStorage.setItem("historial_" + usuario, JSON.stringify(historial));
  mostrarHistorial();
}

function mostrarHistorial() {
  const tbody = document.getElementById("historial-body");
  tbody.innerHTML = "";
  historial.slice().reverse().forEach(tx => {
    const fila = `<tr><td>${tx.tipo}</td><td>₡${tx.monto}</td><td>${tx.fecha}</td></tr>`;
    tbody.innerHTML += fila;
  });
}

function depositar() {
  const monto = parseFloat(document.getElementById("monto").value);
  if (isNaN(monto) || monto <= 0) {
    alert("Ingrese un monto válido");
    return;
  }
  saldo += monto;
  actualizarSaldo();
  registrarTransaccion("Depósito", monto);
  document.getElementById("monto").value = "";
}

function retirar() {
  const monto = parseFloat(document.getElementById("monto").value);
  if (isNaN(monto) || monto <= 0) {
    alert("Ingrese un monto válido");
    return;
  }
  if (monto > saldo) {
    alert("Fondos insuficientes");
    return;
  }
  saldo -= monto;
  actualizarSaldo();
  registrarTransaccion("Retiro", monto);
  document.getElementById("monto").value = "";
}

function cerrarSesion() {
  localStorage.removeItem("usuario_actual");
  window.location.href = "index.html";
}
