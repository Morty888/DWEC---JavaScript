document.getElementById("formEdad").addEventListener("submit", function (e) {  // Capturamos el evento submit del formulario
    e.preventDefault();  // Evita que la página se recargue
 
    const nombre = document.getElementById("nombre").value;     // Obtenemos el nombre introducido por el usuario

    
    const xhr = new XMLHttpRequest();                           // Creamos el objeto XMLHttpRequest

    const url = "https://api.agify.io?name=" + nombre;          // URL de la API + nombre como parámetro

    // Configuramos la petición AJAX (GET y asíncrona)
    xhr.open("GET", url, true);

    xhr.onreadystatechange = function () {
      
        if (xhr.readyState === 4 && xhr.status === 200) {
 
            const datos = JSON.parse(xhr.responseText); // Convertimos la respuesta JSON en un objeto JavaScript, parseamos.

            mostrarResultado(datos);
        }
    };

    xhr.send(); // Enviamos la petición
});

// Función que muestra los datos en la página
function mostrarResultado(datos) {
    const contenedor = document.getElementById("resultado");
    contenedor.innerHTML = "";                                      // Limpiamos resultados anteriores

    const p = document.createElement("p");                          // Creamos un párrafo dinámicamente

    p.textContent =
        "El nombre " + datos.name +
        " tiene una edad media estimada de " + datos.age + " años.";

    contenedor.appendChild(p); // Añadimos el elemento al DOM
}
