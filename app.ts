function calcularEdad(fechaNacimiento: string): number {
  const partes: number[] = fechaNacimiento.split("-").map(Number);

  const anio: number = partes[0];
  const mes: number = partes[1];
  const dia: number = partes[2];

  const nacimiento: Date = new Date(anio, mes - 1, dia);
  const hoy: Date = new Date();

  let edad: number = hoy.getFullYear() - nacimiento.getFullYear();

  const mesActual: number = hoy.getMonth();
  const diaActual: number = hoy.getDate();

  if (
    mesActual < nacimiento.getMonth() ||
    (mesActual === nacimiento.getMonth() &&
      diaActual < nacimiento.getDate())
  ) {
    edad--;
  }

  return edad;
}

const fechasPrueba: string[] = [
  "1990-05-15",
  "2000-12-20",
  "1985-01-10"
];

fechasPrueba.forEach((fecha: string) => {
  const edad: number = calcularEdad(fecha);

  console.log(`Fecha de nacimiento: ${fecha}`);
  console.log(`Edad: ${edad} años`);
  console.log("-----------------------------");
});