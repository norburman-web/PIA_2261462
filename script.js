document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    const fechaNacimiento = new Date(document.getElementById("fechaNacimiento").value);
    const hoy = new Date();

    if (fechaNacimiento > hoy) {
        document.getElementById("resultado").innerHTML = "La fecha no puede ser futura.";
        return;
    }

    const diferencia = hoy - fechaNacimiento;

    const segundos = Math.floor(diferencia / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const dias = Math.floor(horas / 24);
    const semanas = Math.floor(dias / 7);
    const meses = Math.floor(dias / 30.44);
    const años = Math.floor(dias / 365.25);

    document.getElementById("resultado").innerHTML = `
        <p>Has vivido aproximadamente:</p>

        <ul>
            <li><strong>${años}</strong> años</li>
            <li><strong>${meses}</strong> meses</li>
            <li><strong>${semanas}</strong> semanas</li>
            <li><strong>${dias}</strong> días</li>
            <li><strong>${minutos}</strong> minutos</li>
            <li><strong>${segundos}</strong> segundos</li>
        </ul>
    `;
});