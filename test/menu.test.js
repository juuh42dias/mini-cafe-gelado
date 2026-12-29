const test = require("node:test");
const assert = require("node:assert/strict");
const { MENU, formatPrice, renderMenu } = require("../menu.js");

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
