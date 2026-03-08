let gastos = JSON.parse(localStorage.getItem("gastos")) || [];
let sueldo = localStorage.getItem("sueldo") || 0;

document.getElementById("verSueldo").textContent = sueldo;

mostrarGastos();

function guardarSueldo(){

let sueldoInput = document.getElementById("sueldo").value;

localStorage.setItem("sueldo", sueldoInput);

document.getElementById("verSueldo").textContent = sueldoInput;

calcularTotal();

}

function agregarGasto(){

let nombre = document.getElementById("nombre").value;
let monto = document.getElementById("monto").value;

if(nombre=="" || monto==""){
alert("Completa los campos");
return;
}

let gasto = {
nombre:nombre,
monto:parseFloat(monto),
fecha:new Date().toISOString()
};

gastos.push(gasto);

localStorage.setItem("gastos",JSON.stringify(gastos));

mostrarGastos();

document.getElementById("nombre").value="";
document.getElementById("monto").value="";
}

function mostrarGastos(){

let lista=document.getElementById("lista");
lista.innerHTML="";

let total=0;

gastos.forEach((gasto,index)=>{

let item=document.createElement("li");

let fecha=new Date(gasto.fecha).toLocaleDateString();

item.innerHTML = `
${fecha} - ${gasto.nombre} - $${gasto.monto}
<button onclick="eliminarGasto(${index})">Eliminar</button>
`;

lista.appendChild(item);

total+=gasto.monto;

});

document.getElementById("total").textContent=total;

calcularTotal();

}

function eliminarGasto(index){

if(confirm("¿Deseas eliminar este gasto?")){

gastos.splice(index,1);

localStorage.setItem("gastos", JSON.stringify(gastos));

mostrarGastos();

}

}

function calcularTotal(){

let total=parseFloat(document.getElementById("total").textContent);

let sueldo=parseFloat(localStorage.getItem("sueldo")) || 0;

let restante=sueldo-total;

document.getElementById("restante").textContent=restante;

}

function filtrarMes(){

let mes=document.getElementById("mes").value;

let lista=document.getElementById("lista");

lista.innerHTML="";

let total=0;

gastos.forEach((gasto,index)=>{

let fecha=gasto.fecha.substring(0,7);

if(fecha===mes){

let item=document.createElement("li");

item.innerHTML = `
${gasto.nombre} - $${gasto.monto}
<button onclick="eliminarGasto(${index})">Eliminar</button>
`;

lista.appendChild(item);

total+=gasto.monto;

}

});

document.getElementById("total").textContent=total;

calcularTotal();

}