document.getElementById("formCambio").addEventListener("submit", function (e) {
    e.preventDefault(); // Evita que el formulario recargue la página

    const moneda = document.getElementById("moneda").value;

    const xhr = new XMLHttpRequest();
    xhr.open(
        "GET",
         // URL del XML con proxy para evitar CORS (tarda un poco en cargar el xml)
        "https://api.allorigins.win/raw?url=https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml",
        true
      ); //Uso del proxy allorigins. Devuelve el XML sin bloqueo CORS.
      

        xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {

            const xml = xhr.responseXML;
            const cubes = xml.getElementsByTagName("Cube");

            let valor = null;

            for (let i = 0; i < cubes.length; i++) {
                if (cubes[i].getAttribute("currency") === moneda) {
                    valor = cubes[i].getAttribute("rate");
                    break;
                }
            }

            mostrarResultado(moneda, valor);
        }
    };

    xhr.send();
});

function mostrarResultado(moneda, valor) {
    const contenedor = document.getElementById("resultado");

    // Limpiamos resultados anteriores
    contenedor.innerHTML = "";

    const p = document.createElement("p");
    //p.textContent = "1 EUR equivale a " + valor + " " + moneda;
    p.textContent = "El valor de " + moneda + " es " + valor + " EUR";
    

    contenedor.appendChild(p);
}
