const args = process.argv.slice(2);

let nombre = null;
let idioma = "es";

for (let i = 0; i < args.length; i++){
    if (args[i] == "--idioma" || args[i] == "-i"){
        idioma = args[i+1];
        i++;
    } else if (!nombre){
        nombre = args[i];
    }
}
if (!nombre){
    console.error("Error: El nombre es obligatorio");
    process.exit(1);
}
const idiomas = ['es', 'en', 'fr'];
if (!idiomas.includes(idioma)) {
    console.warn(`Idioma "${idioma}" no soportado. Usando español por defecto.`);
    idioma = 'es';
}
switch (idioma) {
    case 'es':
        console.log(`¡Hola, ${nombre}! Bienvenido/a a Node.js.`);
        break;
    case 'en':
        console.log(`Hello, ${nombre}! Welcome to Node.js.`);
        break;
    case 'fr':
        console.log(`Bonjour, ${nombre}! Bienvenue à Node.js.`);
        break;
}