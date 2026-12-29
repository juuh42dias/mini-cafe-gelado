# Mini Café Gelado

Projeto **mini** de estudo criado para testar a [Fábrica Lab](https://github.com/juuh42dias/software-factory-lab) de ponta a ponta:
issues no GitHub → backlog da fábrica → agente OpenCode edita o workspace → checks rodam `node --test` → revisão humana → commit/merge manual.

Site estático (HTML + CSS + JavaScript puro, sem build) para uma cafeteria de bairro que vende café gelado artesanal.

## Estrutura

- `index.html` — página única: hero, cardápio e rodapé.
- `styles.css` — estilos.
- `menu.js` — dados do cardápio (`MENU`), `formatPrice` e `renderMenu`.
- `app.js` — renderiza o cardápio na página.
- `test/menu.test.js` — testes com o runner nativo do Node.

## Rodar

```bash
node --test        # testes
python3 -m http.server 8080   # abrir http://localhost:8080
```

## Aviso

Projeto experimental para estudo. As issues abertas neste repositório servem de backlog de teste para a Fábrica Lab.
