# fabricio.work

Plain HTML, CSS and JavaScript, no build step. `index.html` holds all the text, `style.css` the look, `main.js` the interactions.

- `img/p/<n>.jpg`: previews for links in Recent engagements (`data-p="n"` on the link).
- Each photo in the gallery carries its page colour in `data-c`.
- `CNAME` tells GitHub Pages the domain. DNS is at GoDaddy: four `A` records on `@` for GitHub Pages, and `www` as a `CNAME` to `fabricioteixeira.github.io`.
- `books.js` / `books.css`: the pile of books in the gallery. `medals.js` / `medals.css`: the Berlin medal on the table and the seven that hang from the top of the window.
- After changing a file, raise the `?n` after its name in `index.html`, so nobody sees an old copy.
