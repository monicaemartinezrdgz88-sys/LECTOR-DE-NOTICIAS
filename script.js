// Referencias a elementos del HTML
const btnRefrescar = document.getElementById("btnRefrescar");
const mensajeEstado = document.getElementById("mensajeEstado");
const contenedorNoticias = document.getElementById("contenedorNoticias");

// Configuración de la API GNews
const API_KEY = "bc0bb0558a23adb89986b2d25caca061"; 
const URL = `https://gnews.io/api/v4/top-headlines?lang=es&country=mx&max=10&apikey=${API_KEY}`;

// Función principal que usa Fetch y obtiene JSON
async function cargarNoticias() {
  mensajeEstado.textContent = "Cargando noticias...";
  contenedorNoticias.innerHTML = "";

  try {
    // Petición a la API
    const respuesta = await fetch(URL);

    // Validar respuesta HTTP
    if (!respuesta.ok) {
      throw new Error("Error en la respuesta de la API");
    }

    // Convertir respuesta a JSON
    const data = await respuesta.json();

    // Validar si hay noticias
    if (!data.articles || data.articles.length === 0) {
      mensajeEstado.textContent = "No hay noticias disponibles.";
      return;
    }

    mensajeEstado.textContent = "Noticias actualizadas correctamente";

    // Recorrer las noticias y mostrarlas
    data.articles.forEach((noticia) => {
      const noticiaHTML = document.createElement("article");
      noticiaHTML.classList.add("tarjeta-noticia");

      noticiaHTML.innerHTML = `
        <h3>
          <a href="${noticia.url}" target="_blank">
            ${noticia.title}
          </a>
        </h3>
        <p>${noticia.description || "Sin descripción disponible."}</p>
        <small>Fuente: ${noticia.source.name}</small>
      `;

      contenedorNoticias.appendChild(noticiaHTML);
    });

  } catch (error) {
    mensajeEstado.textContent =
      "Error al cargar las noticias. Verifica tu conexión o tu API Key.";
    console.error(error);
  }
}

// Evento para refrescar noticias sin recargar la página
btnRefrescar.addEventListener("click", cargarNoticias);