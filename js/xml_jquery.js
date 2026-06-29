$(document).ready(function() {
    // URL del XML con proxy para evitar CORS (tarda un poco en cargar el xml)
    const url = "https://api.allorigins.win/raw?url=https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml";

    // Capturamos el evento submit del formulario
    $("#formCambio").submit(function(event) {
        event.preventDefault(); // evitamos que se recargue la página

        // Limpiamos resultado anterior
        $("#resultado").html("Cargando...");

        // Obtenemos la moneda seleccionada
        const monedaSeleccionada = $("#moneda").val();

        // Petición AJAX con jQuery
        $.ajax({
            url: url,
            type: "GET",
            dataType: "xml",
            success: function(data) {
                let encontrado = false;

                // Recorremos cada Cube con atributo currency
                $(data).find("Cube[currency]").each(function() {
                    const currency = $(this).attr("currency");
                    const rate = $(this).attr("rate");

                    if (currency === monedaSeleccionada) {
                        // Mostramos el resultado en el div
                        $("#resultado").html(`
                            <p>El valor del ${currency} es: ${rate} EUR</p>
                        `);
                        encontrado = true;
                        return false; // salimos del each
                    }
                });

                if (!encontrado) {
                    $("#resultado").html("<p>No se encontró el valor de la moneda seleccionada.</p>");
                }
            },
            error: function() {
                $("#resultado").html("<p>Error al cargar los datos del XML.</p>");
            }
        });
    });
});