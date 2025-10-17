//Crear array
const myArray: number[] = [1,2,3,4,5];

for(const myNumber of myArray){
console.log(myNumber);
}

//Agregar datps al array

myArray.push(6);
myArray.push(7);

//Agregar datos al inicio del array
myArray.unshift(0);

//Agregar datos entre
myArray.splice(2,0);



for(const myNumber of myArray){
console.log(myNumber, 'Agregar nuevos datos al array');
}


//Obtenerlos elementos de un array p copia completa de un array

const myArray2 = [...myArray];
console.log(myArray,myArray2);

myArray2.push(9);
myArray2.push(10);

console.log(myArray, myArray2);

//Declarar array de tipo

const numberA: number[] = [1,2,3];

const numberB: number[] = [4,5,6];

//Arreglo de string y mixto

const tags: string[] =['FrontEnd', 'BackEnd', 'TypeScript', 'Node', 'Javascript'];
const mixed: Array< number | string> = [1, 'two', 3]; 

console.log(mixed);

//Patron de inmutabilidad

const base: ReadonlyArray<number> = [30, 10, 50, 25, 15, 20, 40];

const sorteCopy = [...base].sort((a,b) => a-b);
console.log('Array base:', base);
console.log('Array ordenado:', sorteCopy);

const addedcopy = [...base, 60,70,80];
console.log('Agregar datos al array base:', addedcopy);
const filtered = base.filter(n=> n > 20);
console.log('Array nievp con filter: ', filtered);