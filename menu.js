const MENU = [
  {
    id: "gelado-classico",
    name: "Café gelado clássico",
    description: "Café coado na hora, gelo e um toque de limão.",
    priceCents: 900,
    category: "cafes",
    featured: true
  },
  {
    id: "gelado-caramelo",
    name: "Café gelado com caramelo",
    description: "Leite gelado, calda de caramelo e flor de sal.",
    priceCents: 1250,
    category: "cafes",
    featured: false
  },
  {
    id: "matcha-limao",
    name: "Matcha com limão",
    description: "Matcha batido na hora com limão siciliano.",
    priceCents: 1400,
    category: "outros",
    featured: false
  },
  {
    id: "pao-de-queijo",
    name: "Pão de queijo (4 un.)",
    description: "Assado a cada 20 minutos, crosta sequinha.",
    priceCents: 700,
    category: "comidas",
    featured: true
  }
];

function formatPrice(cents) {
  return "R$ " + (cents / 100).toFixed(2).replace(".", ",");
}

function filterMenuByName(items, query) {
  var normalized = String(query || "").trim().toLowerCase();
  if (!normalized) {
    return items.slice();
  }
  return items.filter(function (item) {
    return item.name.toLowerCase().indexOf(normalized) !== -1;
  });
}

var EMPTY_MENU_MESSAGE = "Nenhum item encontrado";

function renderMenu(items) {
  if (items.length === 0) {
    return '<li class="menu-empty">' + EMPTY_MENU_MESSAGE + "</li>";
  }
  return items
    .map(function (item) {
      return (
        '<li class="menu-item">' +
          '<div class="menu-item-info">' +
            (item.featured ? '<span class="menu-badge">Mais pedido</span>' : "") +
            "<h3>" + item.name + "</h3>" +
            "<p>" + item.description + "</p>" +
          "</div>" +
          '<span class="menu-price">' + formatPrice(item.priceCents) + "</span>" +
        "</li>"
      );
    })
    .join("");
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MENU,
    EMPTY_MENU_MESSAGE,
    filterMenuByName,
    formatPrice,
    renderMenu
  };
}
