import { superheroes } from "./heroe.js";
const botonBuscar=document.getElementById('btnBuscar');

//corazon del algoritmo
const buscarSuperHeroe=(termino, editorial, estado)=>{
    try{
 const heroe=superheroes.filter (heroe=> {
if (heroe.alias.includes(termino) && editorial===heroe.editorial && estado===heroe.activo) {
return heroe

}
})

if (!heroe){
throw new error("no se encontro considencias")
}
return heroe
} catch (error){
    console.log(error);
}


}
//i,filtroEditorial,filtroEstado
botonBuscar.addEventListener('click', (e)=> {
//valor de input
const inputBuscar=document.getElementById('buscador').value;

//valor del select filtro editorial
const filtroEditorial=document.getElementById('filtroEditorial').value;

//valor del select filtroEstado
const filtroEstado=document.getElementById('filtroEstado').value;

const heroes=buscarSuperHeroe+();
console.log(heroe)

})