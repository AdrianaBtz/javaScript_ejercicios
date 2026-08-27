//función común
const PI = Math.PI;
let radio = parseFloat(prompt("Ingresa el valor del radio en cm"));// variable
let volumen;

function calcularVolumen(r){ //parámetro de la función
    let rCubo = Math.pow(r, 3);
    let v = 4/3*PI*rCubo;
    return v;
}

volumen = (calcularVolumen(radio)).toFixed(2);

console.log(`Radio: ${radio} cm, el volumen de la esfera es: ${volumen} cm^3`);

// función flecha
// opcion 1: const volumenEsfera = radio2 => console.log(4/3*PI*Math.pow(radio,3));
let radio2 = parseFloat(prompt("Ingresa el valor del radio en cm"));
const volumenEsfera = (radio2) => {
    let radioCubo = Math.pow(radio2);
    let v2= 4/3*PI*radioCubo;
    return v2;
}
 console.log (volumenEsfera(radio2));


/*
number(): solo puede trabajar con números
parseFloat(): "2GH"lee el numero, lo saca y lo convierte 
en un numero que si se puede usar en JS. NUMEROS DECIMALES
parseInt (): NUMEROS ENTEROS */