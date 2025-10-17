/*Fase 1. De concatenación a Template String.*/ 
const nombre = 'Jalil';
const curso = 'JS/TS';
const msg1 = `Hola, ${nombre}. Bienvenido al curso de ${curso}`;
const msg2 = 'Hoy es ${new Date().toDateString()}.';

console.log(msg1, msg2);

/*Fase 2. interpolacion de expresiones.*/

const a = 7 , b = 5;
const etiqueta = (n) => (n%2 === 0) ? 'par' : 'impar';
console.log(`La suma de ${a} + ${b} es ${a + b}, y es un número ${etiqueta(a + b)}`);

/*Fase 3. Multilinea y legibilidad.*/

const ayuda = `

Comandos utiles:
-npm run dev
-npm run build
-npm run preview
` ;

console.log(ayuda);

/*Fase 4.Template para HTML.*/

export function renderFase4TemplateHtml(){
    const alumno = { nombre: 'Ana', avance: 85, tema: 'Template Strings'}

    const tarjeta = `
    <article  class = "card">
        <h2> ${alumno.nombre} </h2>
        <p> Tema:<strong> ${alumno.tema} </strong> </p>
        <p>Avance: ${alumno.avance}% </p>
        </article>
    `;

    return tarjeta;
}

/*Fase 5. Formateo básico de númertos y fechas*/

const precio = 1234.5; 

const mxn = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(precio); 
const hoy = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' }).format(new Date()); 

console.log(`Total: ${mxn} | Fecha: ${hoy}`); 

/*Fase 6. Mini-reto*/

const reporte = {
  curso: 'JS/TS Bases',
  unidad: 1,
  temas: ['Variables', 'Template Strings', 'Funciones'],
  completado: 0.4
}; 

const templateHtmlReporte = `
<section>
    <h3>Curso: ${reporte.curso} (Unidad ${reporte.unidad})</h3>
    <p>Temas: ${reporte.temas.join(', ')}</p>
    <p>Progreso: ${Math.round(reporte.completado * 100)}%</p>
  </section>
`;