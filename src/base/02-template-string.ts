console.log("\n----- Template String -----\n");

const firstName = "Neri";
const lastName = "Castro";

console.log(firstName, '', lastName);

console.log('Neri "es el nombre de alguien"');

console.log("0'Neal' es el apellido de alguien");

//Backtick o comillas invertidas

const fullName = `El nombre completo es: ${firstName} ${lastName}`;

//Cadenas multilínea con Backtick o comillas invertidas

const template = `

En este espacio puedo agregar cualquier bloque de texto


El nombre complesto es: ${firstName} ${lastName}
`

console.log(template);


//Expresion matemática

console.log(`${1 + 1}`); 

//Otro ejemplo de sustitución de expresiones

let price = 10;
let IVA = 0.25;
let total = `Total: ${(price * (1 + IVA)).toFixed(2)}`;
console.log(total);

//Genera un template

let header = "Template String";
let html_template = `<h2>${header}</h2>`;
console.log(html_template);

//Otro template html
let tags = ["Template String", "JavaScript", "ES6"];
for(const tag of tags){
    html_template += `
    <p> Lista de string </p> 
    <li>${tag}</li>`
}
console.log(html_template);