const apiKey = "es7v1eQQGcFls9QG57szToGq3du6Tg2b36mteAvm"; // Tu API key de la NASA
const urlBase = "https://api.nasa.gov/planetary/apod";
const btnHoy = document.getElementById("btn-hoy");
const btnFecha = document.getElementById("btn-fecha");
const inputFecha = document.getElementById("input-fecha");
const contenedorResultado = document.getElementById("contenedor-resultado");

function mostrarDatos(data) {
    contenedorResultado.innerHTML = "";

    // Corrección: Faltaba el condicional para verificar si hay un error en la respuesta
    if (data.code && data.code !== 200 || data.msg) {
        contenedorResultado.innerHTML = `<p class="error">Error: ${data.msg || "No se encontró información."}</p>`;
        return; 
    }

    let multimedia = "";
    if (data.media_type === "image") {
        multimedia = `<img src="${data.url}" alt="${data.title}">`;
    } else {
        multimedia = `<iframe src="${data.url}"></iframe>`;
    }

    // Corrección: Se quitaron las llaves sueltas innecesarias aquí
    const tarjetaHTML = `
        <div class="tarjeta">
            <h2>${data.title}</h2>
            <p><strong>Fecha:</strong> ${data.date}</p>
            ${multimedia}
            <p>${data.explanation}</p>
        </div>
    `;

    contenedorResultado.innerHTML = tarjetaHTML;
}

async function buscarFotoHoy() {
    contenedorResultado.innerHTML = "<p>Cargando información...</p>";
    
    try {
        const respuesta = await fetch(`${urlBase}?api_key=${apiKey}`);
        const datos = await respuesta.json();
        mostrarDatos(datos); 
    } catch (error) {
        contenedorResultado.innerHTML = `<p class="error">Hubo un problema al conectar con la NASA.</p>`;
    }
}

async function buscarFotoPorFecha() {
    const fechaElegida = inputFecha.value;

    if (fechaElegida === "") {
        contenedorResultado.innerHTML = `<p class="error">Por favor, selecciona una fecha primero.</p>`;
        return;
    }

    contenedorResultado.innerHTML = "<p>Cargando información...</p>";
    
    try {
        const respuesta = await fetch(`${urlBase}?api_key=${apiKey}&date=${fechaElegida}`);
        const datos = await respuesta.json();
        mostrarDatos(datos);
    } catch (error) {
        contenedorResultado.innerHTML = `<p class="error">Hubo un problema al conectar con la NASA.</p>`;
    }
}

btnHoy.addEventListener("click", buscarFotoHoy);
btnFecha.addEventListener("click", buscarFotoPorFecha);