let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

let tabla = document.getElementById("tablaGastos");

gastos.forEach(gasto => {

let fila = document.createElement("tr");

let fecha = new Date(gasto.fecha).toLocaleDateString();

fila.innerHTML = `
<td>${fecha}</td>
<td>${gasto.nombre}</td>
<td>$${gasto.monto}</td>
`;

tabla.appendChild(fila);

});