let apartmentsData = [];

async function cargarApartamentos() {
  const response = await fetch("apartmentsdb.json");
  apartmentsData = await response.json();
  mostrarApartamentos(apartmentsData);
}

function mostrarApartamentos(apartments) {
  const apartmentGrid = document.querySelector(".apartment-grid");
  apartmentGrid.innerHTML = "";
  apartments.forEach((apartment) => {
    const apartmentItem = document.createElement("div");
    apartmentItem.className = "apartment-item";

    apartmentItem.style.cursor = "pointer";
    apartmentItem.setAttribute("data-apartment-id", apartment.id);

    apartmentItem.innerHTML = `
      <img src="${apartment.image}" alt="${apartment.title}" />
      <div class="apartment-info">
        <h3>${apartment.title}</h3>
        <p>${apartment.description}</p>
        <div class="apartment-details">
          <span class="year">${apartment.year}</span>
          <span class="size">${apartment.size}</span>
          <span class="type">${apartment.type}</span>
          <span class="price">${apartment.price}</span>
        </div>
      </div>
    `;

    apartmentItem.addEventListener("click", () => {
      mostrarDetallesApartamento(apartment.id);
    });

    apartmentGrid.appendChild(apartmentItem);
  });
}

function mostrarDetallesApartamento(apartmentId) {
  const apartment = apartmentsData.find((a) => a.id === apartmentId);

  document.getElementById("modalImage").src = apartment.image;
  document.getElementById("modalImage").alt = apartment.title;
  document.getElementById("modalTitle").textContent = apartment.title;
  document.getElementById("modalYear").textContent = apartment.year;
  document.getElementById("modalSize").textContent = apartment.size;
  document.getElementById("modalType").textContent = apartment.type;
  document.getElementById("modalLocation").textContent = apartment.location;
  document.getElementById("modalPrice").textContent = apartment.price;
  document.getElementById("modalDescription").textContent =
    apartment.description;

  const amenitiesContainer = document.getElementById("modalAmenities");
  amenitiesContainer.innerHTML = "";
  apartment.amenities.forEach((service) => {
    const amenitySpan = document.createElement("span");
    amenitySpan.className = "amenity";
    amenitySpan.textContent = service;
    amenitiesContainer.appendChild(amenitySpan);
  });

  document.getElementById("apartmentModal").classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Prevenir scroll del body
}

function cerrarModal() {
  document.getElementById("apartmentModal").classList.add("hidden");
  document.body.style.overflow = "auto"; // Restaurar scroll del body
}

document.addEventListener("DOMContentLoaded", () => {
  cargarApartamentos();

  document.querySelector(".close-btn").addEventListener("click", cerrarModal);

  document.getElementById("apartmentModal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) {
      cerrarModal();
    }
  });
});
