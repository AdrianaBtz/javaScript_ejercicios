// contar registros procesados

let n = parseInt(prompt("Ingresa la cantidad de procesos a registrar: "));

const procesos = [];

for (let i=1; i<=n; i++){
    procesos.push(`proceso ${i} registrado`);
}

for (let i = 0; i < procesos.length; i++){
    console.log(procesos[i]);
}

console.log("todos los procesos han sido registrados con éxito");
console.log(`Cantidad de procesos registrados: ${procesos.length}`);