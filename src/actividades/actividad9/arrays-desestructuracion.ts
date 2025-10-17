

//1. Crear un array

const characterNames = ['Lionel Messi', 'El bicho', 'Neymar JR.'];

//Obtener datos por medio de desestructuracion
const [data1,data2,data3] = characterNames;

console.log({data1,data2,data3});

const[,, neymar] = characterNames;
console.log({neymar});

//Fase 2. Crear una función que retorne arrays

const returnsArrayFn = () =>{
    return ['ABC', 123] as const; //Agregamos const para evitar cambios en el array
}

//Recuperar datos por invocacion a la funcion

const [letters, numbers] = returnsArrayFn();
console.log(letters, numbers);

//Fase 3. Tarea Implementar useState

const useState = (value: string) => {
return[
  value,
  (newValue:string)=>{ value = newValue}
]as const;
}

const [name, setName] = useState("Roberto Carlos");
console.log(name); 
setName("Andree Pirlo");