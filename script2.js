// Inicializar EmailJS con tu Public Key REAL
emailjs.init("GwdThUNaTF87aMoxD");

// Función para enviar el medicamento
document.getElementById("form-medicamento").addEventListener("submit", function(e) {
    e.preventDefault();

    // Obtener valores del formulario
    const datos = {
        nombre: document.getElementById("nombre").value,
        cantidad: document.getElementById("cantidad").value,
        lote: document.getElementById("lote").value
    };

    // Enviar email usando EmailJS con tus IDs REALES
    emailjs.send(
        "servicio_medicamento",    // Service ID
        "template_c8aueng",        // Template ID REAL
        {
            medicamento: datos.nombre,
            cantidad: datos.cantidad,
            lote: datos.lote
        }
    )
    .then(() => {
        alert("✅ Medicamento registrado y notificación enviada");
        document.getElementById("form-medicamento").reset();
    })
    .catch(error => {
        alert("❌ Error: " + error);
        console.error("Error detallado:", error);
    });
});

// Función para procesar QR (para procesar.html)
function procesarQR() {
    const textoQR = document.getElementById("datosQR").value;
    const datos = textoQR.split('|');
    let medicamento = {};

    // Procesar datos del QR (formato: medicamento:Nombre|cantidad:Cantidad|lote:Lote)
    datos.forEach(item => {
        const [clave, valor] = item.split(':');
        medicamento[clave] = valor;
    });

    // Enviar email
    emailjs.send("servicio_medicamento", "template_c8aueng", {
        medicamento: medicamento.medicamento,
        cantidad: medicamento.cantidad,
        lote: medicamento.lote
    })
    .then(() => alert("✅ Medicamento registrado desde QR"))
    .catch(error => alert("❌ Error: " + error));