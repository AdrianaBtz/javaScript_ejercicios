//función común: multiples instrucciones
let distancia = parseFloat(prompt("Ingresa el valor de la distancia:"));
let tiempo = parseFloat(prompt("Ingresa el valor del tiempo"));
let velocidad

function calcularVelocidad(d, t){
let v= d/t;
return v;
}
/*function es aparte, no se tiene que declarar la distacia y el tiempo igual
porque abajo se está poniendo la funcion completa.*/

velocidad=(calcularVelocidad(distancia, tiempo)).toFixed(2);//.toFixed para redondearlo a los decimales que quieras

console.log(`Distancia: ${distancia} metros, tiempo: ${tiempo} segundos. Velocidad: ${velocidad} m/s^2`);

//función flecha: una sola instrucción o funciones sencillas
const velocidadObjeto= (distacia, tiempo) => console.log(distancia/tiempo);

velocidadObjeto(distancia,tiempo);
//"=>" representa que debería de hacer la funcion cuando se manda llamar