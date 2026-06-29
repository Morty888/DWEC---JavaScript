
// Esperamos a que el DOM esté listo (JQuery)
$(function () {

    // Detectamos cuando el usuario cambia el valor del select (JQuery)
    $("#nombre").on("change", function () {

        // Obtenemos el nombre seleccionado
        const nombre = $("#nombre").val(); //o utilizar this


        
        if (nombre === "") {           // Si no hay nombre seleccionado, no hacemos nada
            $("#resultado").empty();
            return;
        }

        // Petición AJAX usando $.ajax()
        $.ajax({
            url: "https://api.agify.io",
            method: "GET",
            data: { name: nombre }, // parámetro enviado a la API
            dataType: "json",       // tipo JSON

            success: function (datos) {
                mostrarResultado(datos);
            },

            error: function () {
                $("#resultado").html("<p>Error al obtener los datos</p>"); 
            }
        });
    });
});

// Función que muestra los datos de la página
function mostrarResultado(datos) {

    // Limpiamos resultados anteriores
    $("#resultado").empty();

    // Creamos los elementos dinámicamente
    const lista = $("<ul></ul>");

    lista.append("<li>Nombre: " + datos.name + "</li>");
    lista.append("<li>Edad estimada: " + datos.age + " años</li>");

    // Añadimos la lista al DOM
    $("#resultado").append(lista);
}
