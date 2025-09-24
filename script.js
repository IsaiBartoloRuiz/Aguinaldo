const form = document.getElementById("formAguinaldo");
const resultadoDiv = document.getElementById("resultado");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const sueldo = parseFloat(document.getElementById("sueldo").value);
  const meses = parseInt(document.getElementById("meses").value);

  // Años completos y meses sobrantes
  const años = Math.floor(meses / 12);
  const sobrantes = meses % 12;

  // Extras
  const extraAños = Math.min(años * 2000, 10000);
  const extraMeses = sobrantes * 100;

  const aguinaldo = extraAños + extraMeses; // total de aguinaldo
  const total = sueldo + aguinaldo;         // sueldo base + aguinaldo

  resultadoDiv.classList.remove("d-none");
  resultadoDiv.innerHTML = `
    <strong>Empleado:</strong> ${nombre} <br>
    <strong>Aguinaldo:</strong> $${aguinaldo.toFixed(2)} <br>
    <strong>Total a pagar:</strong> $${total.toFixed(2)}
  `;
});
