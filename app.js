"use strict";
function calcularEdad(fechaNacimiento) {
    const partes = fechaNacimiento.split("-").map(Number);
    const anio = partes[0];
    const mes = partes[1];
    const dia = partes[2];
    const nacimiento = new Date(anio, mes - 1, dia);
    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mesActual = hoy.getMonth();
    const diaActual = hoy.getDate();
    if (mesActual < nacimiento.getMonth() ||
        (mesActual === nacimiento.getMonth() &&
            diaActual < nacimiento.getDate())) {
        edad--;
    }
    return edad;
}
const fechasPrueba = [
    "1990-05-15",
    "2000-12-20",
    "1985-01-10"
];
fechasPrueba.forEach((fecha) => {
    const edad = calcularEdad(fecha);
    console.log(`Fecha de nacimiento: ${fecha}`);
    console.log(`Edad: ${edad} años`);
    console.log("-----------------------------");
});
