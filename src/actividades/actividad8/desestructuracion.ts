
//1. Crear un objeto denominado person

const person = {
 name: 'Tony Stark',
 age: 42,
 key: 'Ironman'
};

//Desestructurar person para almacenar sus propiedades en constantes e imprimir en el navegador.
const {name ,age,key} = person;
console.log({name,age,key}); //Imprime como un objeto
console.log({name,age,key});//imprime solo el valor de las propiedades

//Usar alias como nombre para almacenar el valor de las propiedades.
const {name: nameHero, age: ageHero, key: keyHero } = person; //Alias de propiedades
console.log({nameHero,ageHero,keyHero}); //Imprime como un objeto


//Fase2.Trabajar con funciones, objetos, interfaces y desestructuración

//4. Crear una nueva interface denominado Hero

interface Hero{
    name:string;
    age: number;
    key:string;
    rank?:string;
}
const useContext = ({name, age, key, rank}: Hero) =>{
    return{
        keyName:key,
        user: {
            name:name,
            age:age,
        },
        rank: rank
    }
}

const context = useContext(person);
console.log(context);

const {keyName, user, rank} = useContext(person);
console.log({keyName,user,rank})

const {name: nameH, age: ageH} = user;
console.log({keyName, nameH, ageH, rank})
