// Promediar calificaciones enviadas por usuarios

const calificaciones = [4.3, 5.0, 4.1, 4.4, 3.1, 4.0];
let suma=0;
let promedio;

//sumar las calificaciones
for (let i= 0; i<calificaciones.length; i++){
    suma+=calificaciones[[i]]; //+= operador de asigniación y suma (el valor de suma va a ser igual al 
   // valor actual de la suma pero le vas a sumar la calificación que se está iterando)
}

// calcular promedio
promedio = suma / calificaciones.length;


//calificaciones.length
//.tofixed(1); para dejar solo un decimal

//mostrar el resultado con un decimal
console.log(promedio.toFixed(1));