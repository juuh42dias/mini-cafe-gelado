(function () {
  var list = document.getElementById("menu-list");
  var search = document.getElementById("menu-search");
  if (!list) {
    return;
  }

  function render() {
    var query = search ? search.value : "";
    list.innerHTML = renderMenu(filterMenuByName(MENU, query));
  }

  if (search) {
    search.addEventListener("input", render);
  }

  render();
})();
