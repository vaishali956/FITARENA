
 //GLOBAL CONFIG
 
const BASE_URL = "http://localhost:5000";
let allAcademies = [];


// Fix image URL
function getImageUrl(path) {
  if (!path) return "";

  path = path.replace(/^public\//, "");

  return path.startsWith("http")
    ? path
    : `${BASE_URL}/${path.replace(/^\//, "")}`;
}



// Toggle mobile menu
function handlemenu() {
  document.getElementById("nav-dialog")?.classList.toggle("hidden");
}


/**
 * LOAD NAVBAR
 */

async function loadNavbar() {
  const navbarContainer = document.getElementById("navbar");
  if (!navbarContainer) return;

  try {
    const res = await fetch("/Frontend/navbar.html");
    const data = await res.text();
    navbarContainer.innerHTML = data;
  } catch (err) {
    console.log("Navbar error:", err);
  }
}


/**
 * TYPING EFFECT (HOME PAGE)
 */

function startTypingEffect() {
  const typingElement = document.getElementById("typingText");
  if (!typingElement) return;

  const text =
    "Every athlete’s journey is different — and so is their training space.";

  let index = 0;

  function typeEffect() {
    if (index < text.length) {
      typingElement.innerHTML += text[index];
      index++;
      setTimeout(typeEffect, 40);
    }
  }

  typeEffect();
}


/**
 * FETCH ACADEMIES
 */

async function fetchAcademies() {
  const params = new URLSearchParams(window.location.search);

  const city = params.get("city");
  const type = params.get("type");
  const rating = params.get("rating");
  const price = params.get("price");

  let url = `${BASE_URL}/api/academies`;

  // If filters exist → use search API
  if (city || type || rating || price) {
    url = `${BASE_URL}/api/search?city=${city || ""}&type=${type || ""}&rating=${rating || ""}&price=${price || ""}`;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();
    allAcademies = data;

    return data;
  } catch (err) {
    console.log("Fetch error:", err);
    return [];
  }
}


// RENDER ACADEMIES

function renderAcademies(data) {
  const container = document.getElementById("academyContainer");
  if (!container) return;

  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = `
      <p class="text-center col-span-3 text-gray-500 py-10">
        No academies found
      </p>`;
    return;
  }

  data.forEach((item) => {
    const card = document.createElement("div");
    const img = getImageUrl(item.images?.[0] || item.image);

    card.className =
      "bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition flex flex-col";

    card.innerHTML = `
      <div class="h-48 overflow-hidden">
        <img src="${img}" class="w-full h-full object-cover"/>
      </div>

      <div class="p-5 flex flex-col flex-grow">
        <h2 class="text-xl font-bold text-gray-800">${item.name}</h2>

        <p class="text-sm text-gray-600 my-2">
          ${item.description || ""}
        </p>

        <p class="text-xs text-green-600 font-bold uppercase mb-2">
          ${item.category}
        </p>

        <p class="text-xs text-gray-400 mb-3">
          📍 ${item.location}, ${item.city}
        </p>

        <div class="flex justify-between items-center mt-auto">
          <span class="font-bold text-md">Select your plan</span>

          <button
            onclick="openDetails('${item._id}')"
            class="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800"
          >
            View
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}


// Opendetails FUNCTIONS
function openDetails(id) {
  window.location.href = `detailedListPage.html?id=${id}`;
}

const modal = document.getElementById("detailModal");
const content = document.getElementById("modalContent");




// NAVBAR SEARCH (FILTER)
function handleSearch(event) {
  event.preventDefault();

  const city = document.getElementById("city")?.value || "";
  const type = document.getElementById("type")?.value || "";
  const rating = document.getElementById("rating")?.value || "";
  const price = document.getElementById("price")?.value || "";

  const query = `city=${city}&type=${type}&rating=${rating}&price=${price}`;

  window.location.href = `/Frontend/all.html?${query}`;
}


/**
 * TEXT SEARCH (LIVE FILTER)
 */

function handleTextSearch() {
  const searchText = document
    .getElementById("search")
    ?.value.toLowerCase();

  if (!searchText) {
    renderAcademies(allAcademies);
    return;
  }

  const filtered = allAcademies.filter((item) =>
    item.name?.toLowerCase().includes(searchText) ||
    item.category?.toLowerCase().includes(searchText) ||
    item.city?.toLowerCase().includes(searchText) ||
    item.location?.toLowerCase().includes(searchText)
  );

  renderAcademies(filtered);
}


/**
 * INIT APP
 */

document.addEventListener("DOMContentLoaded", async () => {
  await loadNavbar();
  startTypingEffect();

  const container = document.getElementById("academyContainer");
  if (!container) return;

  const data = await fetchAcademies();
  renderAcademies(data);
});