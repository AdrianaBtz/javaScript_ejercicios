const volumenEsferaFlecha = (radio) => {
    let volumen = (4/3) * Math.PI * (radio ** 3);
    console.log(`El volumen de la esfera es: ${volumen}`);
}

volumenEsferaFlecha(4);