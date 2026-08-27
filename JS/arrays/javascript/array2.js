// validando contraseñas

const passwords = ["taro1234", "Adri21", "34567821", "contraseña", "123*"];

for (let i = 0; i < passwords.length; i++) {
    if (passwords[i].length >= 8) {
        console.log(`contraseña ${i + 1}: válida`);
    } else {
        console.log(`contraseña ${i + 1}: inválida`);
    }
}