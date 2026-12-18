# ¿Qué quiere Nico para Navidad? 🎄

Página con la lista de regalos de Nico, ordenada por categorías. Es una web estática: no necesita instalar nada.

## Estructura

```
que-quiere-nico/
├── index.html        # la página (estructura y dibujos)
├── css/styles.css    # todo el diseño: colores, nieve, tarjetas
├── js/data.js        # LOS REGALOS (aquí se añade, quita o cambia todo)
├── js/app.js         # dibuja el índice y las tarjetas, y la cuenta atrás
├── assets/img/       # fotos reales de los productos (opcional)
├── .nojekyll
└── README.md
```

## Cómo editar

- **Añadir un regalo:** copia una línea `{ n:…, icono:…, … }` en `js/data.js` y cambia sus datos.
- **Poner el enlace:** rellena `url:"https://..."`. Si lo dejas vacío sale "Enlace pendiente".
- **Poner una foto:** guarda la imagen en `assets/img/` y escribe `img:"assets/img/nombre.jpg"`.
- **Dibujos disponibles (`icono`):** tee, thermal, shoe, pants, hoodie, ring, belt, goggle, mask, vinyl, deck, play, pbox, skate, figure, funko, spray, tattoo, cards, pack.

## Verla en tu ordenador

Abre `index.html` con el navegador (doble clic).

## Subirla a GitHub y publicarla (GitHub Pages)

1. Crea un repositorio nuevo en github.com (por ejemplo `que-quiere-nico`).
2. Pulsa **Add file → Upload files** y arrastra todo el contenido de esta carpeta.
3. Pulsa **Commit changes**.
4. Ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama **main** y carpeta **/ (root)**, y guarda.
5. En un minuto o dos tendrás la web en `https://TU-USUARIO.github.io/que-quiere-nico/`.

Con git en la terminal:

```bash
git init
git add .
git commit -m "Lista de Navidad de Nico"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/que-quiere-nico.git
git push -u origin main
```
