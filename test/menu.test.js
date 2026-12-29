const test = require("node:test");
const assert = require("node:assert/strict");
const {
  MENU,
  EMPTY_MENU_MESSAGE,
  filterMenuByName,
  formatPrice,
  renderMenu
} = require("../menu.js");

test("formata preço em reais com duas casas", () => {
  assert.equal(formatPrice(900), "R$ 9,00");
  assert.equal(formatPrice(1250), "R$ 12,50");
});

test("cardápio tem quatro itens com preço positivo", () => {
  assert.equal(MENU.length, 4);
  MENU.forEach((item) => assert.ok(item.priceCents > 0));
});

test("renderiza um item do cardápio com nome e preço", () => {
  const html = renderMenu([MENU[0]]);
  assert.match(html, /Café gelado clássico/);
  assert.match(html, /R\$ 9,00/);
  assert.match(html, /menu-item/);
});

test("filtra itens pelo nome sem diferenciar maiúsculas/minúsculas", () => {
  const cafés = filterMenuByName(MENU, "CAFÉ");
  assert.equal(cafés.length, 2);
  cafés.forEach((item) => assert.match(item.name, /Café/i));

  const caramelo = filterMenuByName(MENU, "cArAmElO");
  assert.equal(caramelo.length, 1);
  assert.equal(caramelo[0].id, "gelado-caramelo");
});

test("busca vazia ou só com espaços mantém todos os itens", () => {
  assert.equal(filterMenuByName(MENU, "").length, MENU.length);
  assert.equal(filterMenuByName(MENU, "   ").length, MENU.length);
  assert.equal(filterMenuByName(MENU, undefined).length, MENU.length);
});

test("busca sem correspondência retorna lista vazia", () => {
  assert.deepEqual(filterMenuByName(MENU, "pizza"), []);
});

test("exibe selo 'Mais pedido' somente nos itens destacados", () => {
  const html = renderMenu(MENU);
  const cards = html.split('<li class="menu-item">').slice(1);
  assert.equal(cards.length, MENU.length);

  MENU.forEach((item, index) => {
    const card = cards[index];
    assert.ok(card.includes("<h3>" + item.name + "</h3>"));
    assert.ok(card.includes("<p>" + item.description + "</p>"));
    assert.ok(card.includes('<span class="menu-price">' + formatPrice(item.priceCents) + "</span>"));
    if (item.featured) {
      assert.match(card, />Mais pedido</);
    } else {
      assert.doesNotMatch(card, />Mais pedido</);
    }
  });
});

test("renderiza mensagem de estado vazio quando nenhum item é encontrado", () => {
  const html = renderMenu(filterMenuByName(MENU, "pizza"));
  assert.equal(EMPTY_MENU_MESSAGE, "Nenhum item encontrado");
  assert.match(html, /Nenhum item encontrado/);
  assert.doesNotMatch(html, /menu-item/);
});
