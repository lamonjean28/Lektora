// Interacciones de tu recreación (JavaScript puro)
const STORAGE_KEY = "lektora_clon_v1";

function buildCover(label, bg, fg) {
    const clean = String(label).slice(0, 24).replace(/[<>&"]/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="340" viewBox="0 0 240 340">
    <rect width="240" height="340" rx="12" fill="${bg}"/>
    <rect x="16" y="16" width="208" height="308" rx="8" fill="none" stroke="${fg}" stroke-opacity="0.35" stroke-width="2"/>
    <text x="120" y="158" text-anchor="middle" fill="${fg}" font-family="Georgia, serif" font-size="19" font-weight="bold">${clean}</text>
    <text x="120" y="296" text-anchor="middle" fill="${fg}" font-family="sans-serif" font-size="12" opacity="0.85">LEKTORA</text>
  </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const LIBROS = [
    {
        id: "diseno-sistemas-web",
        titulo: "Diseño de Sistemas Web",
        autor: "Lucía Paredes",
        genero: "Ingeniería",
        calificacion: "4.8",
        totalPaginas: 310,
        sinopsis: "Principios prácticos para organizar módulos, persistencia de datos e interfaces claras y mantenibles.",
        portada: buildCover("Sistemas Web", "#1d4ed8", "#ffffff")
    },
    {
        id: "mapas-del-interior",
        titulo: "Mapas del Interior",
        autor: "Rafael Contreras",
        genero: "Narrativa",
        calificacion: "4.5",
        totalPaginas: 230,
        sinopsis: "Historias cruzadas sobre viajes cortos, estaciones de tren y reencuentros inesperados.",
        portada: buildCover("Mapas del Interior", "#0f766e", "#ffffff")
    },
    {
        id: "fundamentos-de-algoritmia",
        titulo: "Fundamentos de Algoritmia",
        autor: "Daniela Briceño",
        genero: "Ingeniería",
        calificacion: "4.7",
        totalPaginas: 368,
        sinopsis: "Estructuras de datos, búsqueda, ordenamiento y resolución metódica de problemas computacionales.",
        portada: buildCover("Algoritmia", "#312e81", "#ffffff")
    },
    {
        id: "observatorio-del-cielo",
        titulo: "Guía Breve del Cielo Nocturno",
        autor: "Hernán Salcedo",
        genero: "Ciencia",
        calificacion: "4.6",
        totalPaginas: 192,
        sinopsis: "Introducción accesible a constelaciones, fases lunares y observación astronómica básica.",
        portada: buildCover("Cielo Nocturno", "#1e293b", "#ffffff")
    },
    {
        id: "cuaderno-de-campo",
        titulo: "Cuaderno de Campo y Bitácora",
        autor: "Camila Figuera",
        genero: "Narrativa",
        calificacion: "4.4",
        totalPaginas: 205,
        sinopsis: "Anotaciones cotidianas sobre cambios de rutina, aprendizaje constante y lugares habituales.",
        portada: buildCover("Cuaderno de Campo", "#7c2d12", "#ffffff")
    },
    {
        id: "medicion-y-experimentos",
        titulo: "Medición y Experimentos",
        autor: " Tomás Ibarra",
        genero: "Ciencia",
        calificacion: "4.6",
        totalPaginas: 274,
        sinopsis: "Cómo formular hipótesis comprobables, medir variables y contrastar resultados con rigor.",
        portada: buildCover("Experimentos", "#065f46", "#ffffff")
    }
];

function estadoInicial() {
    return {
        estanterias: {
            "diseno-sistemas-web": "currently_reading",
            "mapas-del-interior": "want_to_read",
            "observatorio-del-cielo": "read"
        },
        progreso: {
            "diseno-sistemas-web": 124,
            "observatorio-del-cielo": 192
        },
        notas: {
            "diseno-sistemas-web": [
                {
                    id: "n-1",
                    texto: "Dividir la lógica de estado y la vista facilita depurar errores en móvil y escritorio.",
                    fecha: "2026-11-29"
                }
            ]
        }
    };
}

function leerEstado() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            const base = estadoInicial();
            guardarEstado(base);
            return base;
        }
        const data = JSON.parse(raw);
        return {
            estanterias: data.estanterias || {},
            progreso: data.progreso || {},
            notas: data.notas || {}
        };
    } catch (e) {
        return estadoInicial();
    }
}

function guardarEstado(estado) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
}

function etiquetaEstanteria(clave) {
    const mapa = {
        want_to_read: "Quiero leer",
        currently_reading: "Leyendo",
        read: "Leído"
    };
    return mapa[clave] || "Sin estantería";
}

function actualizarEstanteria(libroId, nuevaEstanteria) {
    const estado = leerEstado();
    if (!nuevaEstanteria) {
        delete estado.estanterias[libroId];
    } else {
        estado.estanterias[libroId] = nuevaEstanteria;
        const libro = LIBROS.find((l) => l.id === libroId);
        if (nuevaEstanteria === "read" && libro) {
            estado.progreso[libroId] = libro.totalPaginas;
        } else if (nuevaEstanteria === "currently_reading" && !estado.progreso[libroId]) {
            estado.progreso[libroId] = 1;
        }
    }
    guardarEstado(estado);
}

function actualizarProgreso(libroId, pagina, totalPaginas) {
    const estado = leerEstado();
    const limpia = Math.max(0, Math.min(Number(pagina) || 0, Number(totalPaginas) || 0));
    estado.progreso[libroId] = limpia;
    if (limpia > 0 && !estado.estanterias[libroId]) {
        estado.estanterias[libroId] = "currently_reading";
    }
    if (totalPaginas > 0 && limpia >= totalPaginas) {
        estado.estanterias[libroId] = "read";
    }
    guardarEstado(estado);
}

function agregarNota(libroId, texto) {
    const limpia = String(texto || "").trim();
    if (!limpia) return;
    const estado = leerEstado();
    if (!estado.notas[libroId]) {
        estado.notas[libroId] = [];
    }
    estado.notas[libroId].unshift({
        id: `nota-${Date.now()}`,
        texto: limpia,
        fecha: new Date().toISOString().slice(0, 10)
    });
    guardarEstado(estado);
}

function iniciarCatalogo() {
    const inputBusqueda = document.getElementById("busqueda-input");
    const selectGenero = document.getElementById("genero-select");
    const filtroEstanteria = document.getElementById("estanteria-filtro");
    const listaEl = document.getElementById("catalogo-lista");
    const conteoEl = document.getElementById("conteo-resultados");

    function pintar() {
        const estado = leerEstado();
        const texto = inputBusqueda.value.trim().toLowerCase();
        const genero = selectGenero.value;
        const estanteria = filtroEstanteria.value;

        const filtrados = LIBROS.filter((libro) => {
            const actual = estado.estanterias[libro.id] || "";
            const coincideTexto =
                !texto ||
                libro.titulo.toLowerCase().includes(texto) ||
                libro.autor.toLowerCase().includes(texto);
            const coincideGenero = genero === "all" || libro.genero === genero;
            const coincideEst =
                estanteria === "all" ||
                (estanteria === "none" ? !actual : actual === estanteria);
            return coincideTexto && coincideGenero && coincideEst;
        });

        conteoEl.textContent = `Mostrando ${filtrados.length} de ${LIBROS.length} libros`;

        if (filtrados.length === 0) {
            listaEl.innerHTML = `<p class="book-summary">No hay libros que coincidan con el filtro.</p>`;
            return;
        }

        listaEl.innerHTML = filtrados
            .map((libro) => {
                const actual = estado.estanterias[libro.id] || "";
                const idSelect = `sel-${libro.id}`;
                return `
          <article class="book-card">
            <div>
              <div class="book-header">
                <img
                  class="book-cover"
                  src="${libro.portada}"
                  alt="Portada de ${libro.titulo} por ${libro.autor}"
                  width="72"
                  height="104"
                  loading="lazy"
                />
                <div class="book-info">
                  <span class="chip">${libro.genero}</span>
                  <h2 class="book-title">
                    <a href="./libro.html?id=${encodeURIComponent(libro.id)}">${libro.titulo}</a>
                  </h2>
                  <p class="book-meta">${libro.autor} · ${libro.totalPaginas} págs.</p>
                  <p class="book-rating">★ ${libro.calificacion} / 5.0</p>
                </div>
              </div>
              <p class="book-summary">${libro.sinopsis}</p>
            </div>

            <div class="book-footer">
              <div class="control-group" style="flex: 1; min-width: 145px;">
                <label for="${idSelect}">Estantería</label>
                <select id="${idSelect}" data-id="${libro.id}" class="cambio-estanteria">
                  <option value="" ${actual === "" ? "selected" : ""}>Sin estantería</option>
                  <option value="want_to_read" ${actual === "want_to_read" ? "selected" : ""}>Quiero leer</option>
                  <option value="currently_reading" ${actual === "currently_reading" ? "selected" : ""}>Leyendo</option>
                  <option value="read" ${actual === "read" ? "selected" : ""}>Leído</option>
                </select>
              </div>
              <a class="btn" href="./libro.html?id=${encodeURIComponent(libro.id)}">Ver detalle</a>
            </div>
          </article>
        `;
            })
            .join("");

        listaEl.querySelectorAll(".cambio-estanteria").forEach((sel) => {
            sel.addEventListener("change", (ev) => {
                actualizarEstanteria(ev.target.getAttribute("data-id"), ev.target.value);
                pintar();
            });
        });
    }

    inputBusqueda.addEventListener("input", pintar);
    selectGenero.addEventListener("change", pintar);
    filtroEstanteria.addEventListener("change", pintar);
    pintar();
}

function iniciarDetalle() {
    const contenedor = document.getElementById("detalle-libro");
    const params = new URLSearchParams(window.location.search);
    const libro = LIBROS.find((l) => l.id === params.get("id")) || LIBROS[0];

    function pintar() {
        const estado = leerEstado();
        const estActual = estado.estanterias[libro.id] || "";
        const pagActual = estado.progreso[libro.id] || 0;
        const porcentaje = libro.totalPaginas > 0 ? Math.round((pagActual / libro.totalPaginas) * 100) : 0;
        const notas = estado.notas[libro.id] || [];

        contenedor.innerHTML = `
      <div>
        <img
          class="detail-cover"
          src="${libro.portada}"
          alt="Portada de ${libro.titulo}"
          width="140"
          height="200"
        />
      </div>
      <div>
        <span class="chip">${libro.genero}</span>
        <h1 class="page-heading">${libro.titulo}</h1>
        <p class="book-meta"><strong>${libro.autor}</strong> · ★ ${libro.calificacion} / 5.0 · ${libro.totalPaginas} páginas</p>
        <p class="book-summary" style="margin-top: 0.4rem;">${libro.sinopsis}</p>

        <div class="filters-panel" style="margin-top: 1.25rem;">
          <div class="control-group">
            <label for="detalle-estanteria">Estado de lectura</label>
            <select id="detalle-estanteria">
              <option value="" ${estActual === "" ? "selected" : ""}>Sin estantería</option>
              <option value="want_to_read" ${estActual === "want_to_read" ? "selected" : ""}>Quiero leer</option>
              <option value="currently_reading" ${estActual === "currently_reading" ? "selected" : ""}>Leyendo</option>
              <option value="read" ${estActual === "read" ? "selected" : ""}>Leído</option>
            </select>
          </div>
          <div class="control-group">
            <label for="pagina-input">Página actual (0 – ${libro.totalPaginas})</label>
            <input id="pagina-input" type="number" min="0" max="${libro.totalPaginas}" value="${pagActual}" />
          </div>
          <div class="control-group" style="justify-content: flex-end;">
            <button id="guardar-progreso" type="button" class="btn btn-primary">Guardar avance</button>
          </div>
        </div>

        <p class="book-rating">Avance: ${pagActual} / ${libro.totalPaginas} páginas (${porcentaje}%)</p>
        <div class="progress-bar" aria-hidden="true">
          <div class="progress-value" style="width: ${porcentaje}%;"></div>
        </div>

        <form id="form-nota" class="control-group" style="margin-top: 1rem;">
          <label for="texto-nota">Nueva nota de lectura</label>
          <textarea id="texto-nota" rows="3" placeholder="Escribe una idea o resumen breve..."></textarea>
          <div style="margin-top: 0.5rem;">
            <button type="submit" class="btn btn-primary">Guardar nota</button>
          </div>
        </form>

        <section style="margin-top: 1.25rem;" aria-label="Notas registradas">
          <h2 class="book-title" style="font-size: 1.15rem;">Notas (${notas.length})</h2>
          ${notas.length === 0
                ? `<p class="book-meta">Aún no hay notas para este libro.</p>`
                : notas
                    .map(
                        (n) => `
                  <article class="note-card">
                    <p style="margin: 0 0 0.25rem;">${n.texto}</p>
                    <small class="book-meta">Fecha: ${n.fecha}</small>
                  </article>
                `
                    )
                    .join("")
            }
        </section>
      </div>
    `;

        document.getElementById("detalle-estanteria").addEventListener("change", (e) => {
            actualizarEstanteria(libro.id, e.target.value);
            pintar();
        });

        document.getElementById("guardar-progreso").addEventListener("click", () => {
            const valor = Number(document.getElementById("pagina-input").value);
            actualizarProgreso(libro.id, valor, libro.totalPaginas);
            pintar();
        });

        document.getElementById("form-nota").addEventListener("submit", (e) => {
            e.preventDefault();
            const area = document.getElementById("texto-nota");
            agregarNota(libro.id, area.value);
            pintar();
        });
    }

    pintar();
}

function iniciarEstanterias() {
    const pestanasEl = document.getElementById("pestanas-estanterias");
    const listaEl = document.getElementById("lista-estanterias");
    let activa = "all";

    function pintar() {
        const estado = leerEstado();
        const totales = {
            all: Object.values(estado.estanterias).filter(Boolean).length,
            want_to_read: 0,
            currently_reading: 0,
            read: 0
        };

        LIBROS.forEach((l) => {
            const e = estado.estanterias[l.id];
            if (e && totales[e] !== undefined) totales[e] += 1;
        });

        const pestanas = [
            { key: "all", label: `Todos (${totales.all})` },
            { key: "want_to_read", label: `Quiero leer (${totales.want_to_read})` },
            { key: "currently_reading", label: `Leyendo (${totales.currently_reading})` },
            { key: "read", label: `Leído (${totales.read})` }
        ];

        pestanasEl.innerHTML = pestanas
            .map(
                (p) => `
        <button
          type="button"
          class="shelf-tab ${activa === p.key ? "active" : ""}"
          data-tab="${p.key}"
        >
          ${p.label}
        </button>
      `
            )
            .join("");

        pestanasEl.querySelectorAll(".shelf-tab").forEach((btn) => {
            btn.addEventListener("click", () => {
                activa = btn.getAttribute("data-tab");
                pintar();
            });
        });

        const librosGuardados = LIBROS.filter((libro) => {
            const e = estado.estanterias[libro.id] || "";
            if (!e) return false;
            return activa === "all" || e === activa;
        });

        if (librosGuardados.length === 0) {
            listaEl.innerHTML = `<p class="book-summary">No hay libros en esta estantería. Explora <a href="./index.html">Descubrir</a> para añadir alguno.</p>`;
            return;
        }

        listaEl.innerHTML = librosGuardados
            .map((libro) => {
                const e = estado.estanterias[libro.id];
                const pag = estado.progreso[libro.id] || 0;
                const pct = libro.totalPaginas > 0 ? Math.round((pag / libro.totalPaginas) * 100) : 0;
                return `
          <article class="book-card">
            <div>
              <div class="book-header">
                <img
                  class="book-cover"
                  src="${libro.portada}"
                  alt="Portada de ${libro.titulo}"
                  width="72"
                  height="104"
                  loading="lazy"
                />
                <div class="book-info">
                  <span class="chip">${etiquetaEstanteria(e)}</span>
                  <h2 class="book-title">
                    <a href="./libro.html?id=${encodeURIComponent(libro.id)}">${libro.titulo}</a>
                  </h2>
                  <p class="book-meta">${libro.autor} · ${libro.genero}</p>
                  <p class="book-rating">Avance: ${pag}/${libro.totalPaginas} págs. (${pct}%)</p>
                </div>
              </div>
            </div>

            <div class="book-footer">
              <button type="button" class="btn" data-id="${libro.id}" data-shelf="want_to_read">Quiero leer</button>
              <button type="button" class="btn" data-id="${libro.id}" data-shelf="currently_reading">Leyendo</button>
              <button type="button" class="btn btn-primary" data-id="${libro.id}" data-shelf="read">Leído</button>
              <button type="button" class="btn" data-id="${libro.id}" data-shelf="">Quitar</button>
            </div>
          </article>
        `;
            })
            .join("");

        listaEl.querySelectorAll("button[data-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                actualizarEstanteria(btn.getAttribute("data-id"), btn.getAttribute("data-shelf"));
                pintar();
            });
        });
    }

    pintar();
}

document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.getAttribute("data-page");
    if (page === "catalogo") iniciarCatalogo();
    if (page === "libro") iniciarDetalle();
    if (page === "estanterias") iniciarEstanterias();
});