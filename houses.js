let casasData = [];

async function cargarCasas() {
  const response = await fetch("housesdb.json");
  casasData = await response.json();
  mostrarCasas(casasData);
}

function mostrarCasas(casas) {
  const housesGrid = document.querySelector(".houses-grid");
  housesGrid.innerHTML = "";
  casas.forEach((casa) => {
    const houseItem = document.createElement("div");
    houseItem.className = "house-item";

    houseItem.style.cursor = "pointer";
    houseItem.setAttribute("data-house-id", casa.id);

    houseItem.innerHTML = `
      <img src="${casa.image}" alt="${casa.title}" />
      <div class="house-info">
        <h3>${casa.title}</h3>
        <p>${casa.description}</p>
        <div class="house-details">
          <span class="year-built">Construida: ${casa.year}</span>
          <span class="type">Tipo: ${casa.type}</span>
          <span class="price">Precio: ${casa.price}</span>
        </div>
      </div>
    `;

    houseItem.addEventListener("click", () => {
      mostrarDetallesCasa(casa.id);
    });

    housesGrid.appendChild(houseItem);
  });
}

function mostrarDetallesCasa(casaId) {
  const casa = casasData.find((c) => c.id === casaId);

  // Rellenar el modal con los datos de la casa
  document.getElementById("modalImage").src = casa.image;
  document.getElementById("modalImage").alt = casa.title;
  document.getElementById("modalTitle").textContent = casa.title;
  document.getElementById("modalYearBuilt").textContent = casa.year;
  document.getElementById("modalType").textContent = casa.type;
  document.getElementById("modalPrice").textContent = casa.price;
  document.getElementById("modalLocation").textContent = casa.location;
  document.getElementById("modalAgent").textContent = casa.agent;
  document.getElementById("modalSynopsis").textContent = casa.synopsis;

  // Mostrar características
  const featuresContainer = document.getElementById("modalFeatures");
  featuresContainer.innerHTML = "";
  casa.features.forEach((feature) => {
    const featureSpan = document.createElement("span");
    featureSpan.className = "feature-item";
    featureSpan.textContent = feature;
    featuresContainer.appendChild(featureSpan);
  });

  // Mostrar el modal
  document.getElementById("houseModal").classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Prevenir scroll del body
}

// Función para cerrar el modal
function cerrarModal() {
  document.getElementById("houseModal").classList.add("hidden");
  document.body.style.overflow = "auto"; // Restaurar scroll del body
}

document.addEventListener("DOMContentLoaded", function () {
  // Cargar casas
  cargarCasas();

  // Evento para cerrar el modal al hacer clic en el botón de cerrar
  document.querySelector(".close-btn").addEventListener("click", cerrarModal);

  // Opcional: cerrar el modal al hacer clic fuera del contenido
  document.getElementById("houseModal").addEventListener("click", function (e) {
    if (e.target === this) {
      cerrarModal();
    }
  });
});
