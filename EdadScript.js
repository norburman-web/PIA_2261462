function calcularEdad() {
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;

    if (!fechaNacimiento) {
        alert("Por favor ingresa tu fecha de nacimiento");
        return;
    }

    const nacimiento = new Date(fechaNacimiento);
    const hoy = new Date();

    const diferenciaMs = hoy - nacimiento; // diferencia en milisegundos

    const segundos = Math.floor(diferenciaMs / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const dias = Math.floor(horas / 24);
    const semanas = Math.floor(dias / 7);

    document.getElementById("resultado").innerHTML = `
        <p>Tu edad en segundos: <b>${segundos}</b></p>
        <p>Tu edad en minutos: <b>${minutos}</b></p>
        <p>Tu edad en horas: <b>${horas}</b></p>
        <p>Tu edad en días: <b>${dias}</b></p>
        <p>Tu edad en semanas: <b>${semanas}</b></p>
    `;
}