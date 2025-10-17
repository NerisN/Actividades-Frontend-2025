console.log("\n----- 3. Objetos Literales -----\n");

//Crear un objeto literal
const person = {
    firstName: "Neri",
    lastName: "Castro",
    age: 21
}

//Imprimir el valor de una propiedad de un objeto
console.log(person);
console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);

//Modificar el valor de las propiedades
//del objeto person 

person.firstName = "Alan";
person.lastName = "Pérez";
person.age= 22;

console.log(person);

//Esto no se puede hacer

/*person = {
    firstname = "Danel",
    lastName = "Gómez",
    age = 23
}*/

//Crear un objeto denominado student
//y que apunte al mismo lugar que person

const student = person;
console.log(student);

student.firstName = "Lionel Andres";
student.lastName = "Messi";
student.age = 36;

console.log(person);

//Crear un objeto diferente a partir del objeto person
//Utilizando el operador spread 

const teacher ={...person, address: {
 phone: "555-555-5555",
 postalCode: "12345"
}};
console.log(teacher);
teacher.firstName = "Jalil";
teacher.lastName = "Jordan";
teacher.age = 40;

console.log(teacher, student);

//Crear un objeto a partir del objeto person
//Denominado employee
//Modificar phone, postalCode y agregar city
//modificar los datos de employee

const employee = {...person, address: {
    phone : "3456",
    postalCode : "54321",
    city: "Tlaxcala"
}};
console.log(employee)
employee.address.phone = "9876";
employee.address.postalCode = "67890";
employee.address.city = "Ciudad de México";

