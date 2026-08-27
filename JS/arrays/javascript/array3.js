// control de intentos para iniciar sesión
let correctPassword = "admin123";
const intentos = [];
let intento;
let i=0;
let acceso = false;

do {
    intento = prompt("Ingresa la contraseña:");
    intentos.push(intento);

    if (intento === correctPassword){
        console.log("acceso concedido");
        acceso= true;
        break;
    }
    i++;
 } while (i < 3);

if (!acceso) {
    console.log("LIMITE DE INTENTOS. Su cuenta ha sido bloqueada");
}