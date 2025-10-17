console.log("Faswe 1: Modelado base de interfaces");

//Modelado de la inteface Student

interface Student {
    readonly id: string;
    name: string;
    email?: string; //opcional
    progress: number;
}

//Modela de la interface course
interface Course{
    id: string;
    title:string;
    units:number;
}



//Crear un objeto de la interface Student
export const stdn: Student = {
    id:'stu-001',
    name:'John Doe',
    email:'johndoe@ues.mx',
    progress:82
}

//Estudiane 2
export const stdn2: Student = {
    id:'stu-002',
    name:'Chiriwillo',
    progress:70
}


console.log(stdn2);

console.log("----Fase 2. Inmutabilidad y colecciones legibles----");

interface Enrollment{
    studentId: string;
    courseId: string;
    status: 'active' | 'completed' | 'dropped';
}

const e1: Enrollment = {
    studentId: 'stu-102',
    courseId: 'c-101',
    status: 'dropped' //Solo puede tomar active, completed o dropped

}

export const students: ReadonlyArray<Student> = [
    {id: 'stu-003', name: 'Roberto', progress:50},
    {id: 'stu-004', name: 'Cristiano', progress:90},
    {id: 'stu-005', name: 'Messi', progress:92}
];

export const courses: ReadonlyArray<Course> = [
    {id: 'c-101', title: 'JS/TS', units: 20},
    {id: 'c-102', title: 'Frontend', units: 40},
    {id: 'c-103', title: 'Backend', units: 40}
]

//Fase 3.
console.log('----Composicion: extends y segregación de interface----');

interface withTimestamps{
    readonly createAT: Date;
    readonly updateAT: Date;
}

interface EnrollmentStudent extends Student, withTimestamps{
    courseId: string;
}

export const stdn3: EnrollmentStudent ={
    id: 'stu-103',
    name: 'Roberto',
    progress: 90,
    courseId: 'c-102',
    createAT: new Date,
    updateAT: new Date
}

console.log(stdn3);

//fase 4.
console.log('----Funciones puras que consumen interface')

export function formatStudent (s: Student) : string {
const p= Math.max(0,Math.min(100,s.progress));
return `${s.name} - ${p}%`;
}

export default{
    stdn,
    stdn2,
    stdn3
}

//Fase 5

export function findCourseId(list: ReadonlyArray<Course>, id: string)
:Course | undefined

{
    return list.find(c =>c.id == id);

}


export function computerWorkLoad(list: ReadonlyArray<Course>): number{
    return list.reduce((acc,c)=>acc + c.units,0)
}

 
//Fase 5 contrato de resultado
// T es un dato generico
export interface Success<T>{ok:true; data: T}
export interface Failure{ok: false, error: string}

export type Result<T> = Success<T> | Failure;

export function getStudent(id:string): Result<Student>{
    const found=students.find(s => s.id === id);
    return found ? {ok:true, data:found} : {ok: false, error:'Student not found'};
}

export function renderResult <T>(r: Result<T>, onOK:(v:T)=> string): string{
    switch(r.ok){
        case true: return onOK(r.data);
        case false: return `Error: ${r.error}`;

    }
}
const findStudent = getStudent('stu:004');
console.log(findStudent);

//Fase render minimalista

function renderList(title: string, items: ReadonlyArray<string>): string {
    return `
    <section class="card">
        <h2>${title}</h2>
        <ul>
            ${items.map(i => `<li>${i}</li>`).join('')}
        </ul>
    </section>
    `;
}
export function renderActivity5(): string {
    const listA = students.map(formatStudent);
    const workload = computerWorkLoad(courses);

    const studentBlock = renderList('Student', listA);
    const courseBlock = renderList('Courses', courses.map(c =>
         `${c.title} ${c.units}h`));
    const studentData = getStudent('stu:003');
    const details = renderResult(studentData, v => `Select: ${v.name} (${v.progress}%)`);
    return `
        ${studentBlock}
        ${courseBlock}
        <section class="card">
            <h2>Details</h2>
            <p>${details}</p>
            <p>Total Workload: ${workload} hours</p>
        </section>
    `;
}




