
const readline = require("readline");

const rl = readline.createInterface({

    input : process.stdin,
    output : process.stdout

})

rl.question("Como estas ", (nombre) =>{

    console.log(nombre);

    rl.close();

} 
)