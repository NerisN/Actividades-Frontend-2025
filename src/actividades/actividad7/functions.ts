/*import { getStudent } from '../actividad5/interface';
//Fase 1; crar una nueva funcion


//const person = () =>{}

function greet (name:string){
return `Hola ${name}`
}

const saludo = greet ('Jalil');
console.log(saludo);

const message = greet(5);
console.log(message);

//Funcion con arrow functions

function getuser(){
    return{
        uid: 'ABC-123',
        username: 'elprofesor'
    } 
}

const user = getuser();
console.log(user);

//Convierte a arrow functions la funcion anterior
//const person = () =>{ }

const getUser2 = ()=>({
uid: 'ABC-123',
    username: 'elprofesor',
})

const user2 = getUser2();
console.log(user2);

//Fase 3: otro ejemplo con retorno implicito
const getStudent = () =>({
    uid: 'ABC-2525',
    username: 'Pancho perez',
 });


 const student = getStudent();
 console.log(student);

 //Fase 4 callbacks
 const myNumber: number [] = [5,6,7,9,20];

myNumber.forEach(value => console.log(value));


//Fase 5: Parametros: opcionales, por defecto, rest y "named params"

function greet3(name: string, title?: string): string{
return title ?`Hello, ${title} ${name}` :`Hello, ${name}`;
}

console.log(greet3('Jalil', 'profesor'));


function padLeft(text: string, count: number = 2, char: string= ''): string{
    return char.repeat(count) + text;
}
console.log(padLeft('Este es un texto',2));

//Rest parameters
function average(values: number[]):number{
    const[a,b,...rest] = values;
    console.log(rest);
    return values.length ? values.reduce((a,b) => a+b, 0)/values.length : 0;

}

const myNumber3: number[] = [5,6,,7,9,20];
console.log(average(myNumber3));
*/


    


