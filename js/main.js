/*

const atajos = [
    {
        id: 1,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 2,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 3,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 4,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 5,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 6,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 7,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 8,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 9,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 10,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 11,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 12,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 13,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 14,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 15,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },

    {
        id: 16,
        categoria: "",
        titulo: "",
        teclas: ["", ""]
    },
];
*/

const atajos = [
    {
        id: 1,
        plataforma: "windows_10",
        categoria: "Sistema y navegación",
        titulo: "Abrir el Explorador de archivos",
        teclas: ["Win", "E"]
    },
    {
        id: 2,
        plataforma: "windows_10",
        categoria: "Gestión de ventanas",
        titulo: "Cambiar entre aplicaciones abiertas",
        teclas: ["Alt", "Tab"]
    },
    {
        id: 3,
        plataforma: "windows_10",
        categoria: "Capturas y multimedia",
        titulo: "Realizar captura de pantalla parcial",
        teclas: ["Win", "Shift", "S"]
    },
    {
        id: 4,
        plataforma: "windows_10",
        categoria: "Sistema y navegación",
        titulo: "Bloquear el equipo",
        teclas: ["Win", "L"]
    },
    {
        id: 5,
        plataforma: "windows_10",
        categoria: "Sistema y navegación",
        titulo: "Abrir la aplicación Configuración",
        teclas: ["Win", "I"]
    },
    {
        id: 6,
        plataforma: "windows_10",
        categoria: "Gestión de ventanas",
        titulo: "Mostrar y ocultar el escritorio",
        teclas: ["Win", "D"]
    },
    {
        id: 7,
        plataforma: "windows_10",
        categoria: "Sistema y navegación",
        titulo: "Abrir el Administrador de tareas",
        teclas: ["Ctrl", "Shift", "Esc"]
    },
    {
        id: 8,
        plataforma: "windows_10",
        categoria: "Gestión de ventanas",
        titulo: "Crear una carpeta nueva en el Explorador",
        teclas: ["Ctrl", "Shift", "N"]
    },
    {
        id: 9,
        plataforma: "visual_studio",
        categoria: "Editar / Código",
        titulo: "Comentar la selección de código",
        teclas: ["Ctrl", "K", "Ctrl", "C"]
    },
    {
        id: 10,
        plataforma: "visual_studio",
        categoria: "Editar / Código",
        titulo: "Dar formato al documento",
        teclas: ["Ctrl", "K", "Ctrl", "D"]
    },
    {
        id: 11,
        plataforma: "visual_studio",
        categoria: "Depuración (Debug)",
        titulo: "Comenzar depuración",
        teclas: ["F5"]
    },
    {
        id: 12,
        plataforma: "visual_studio",
        categoria: "Compilación (Build)",
        titulo: "Compilar solución",
        teclas: ["Ctrl", "Shift", "B"]
    },
    {
        id: 13,
        plataforma: "visual_studio",
        categoria: "Editar / Código",
        titulo: "Buscar en archivos",
        teclas: ["Ctrl", "Shift", "F"]
    },
    {
        id: 14,
        plataforma: "visual_studio",
        categoria: "Editar / Código",
        titulo: "Ir a la definición del símbolo",
        teclas: ["F12"]
    },
    {
        id: 15,
        plataforma: "visual_studio",
        categoria: "Sistema y navegación",
        titulo: "Abrir el Explorador de soluciones",
        teclas: ["Ctrl", "Alt", "L"]
    },
    {
        id: 16,
        plataforma: "visual_studio",
        categoria: "Sistema y navegación",
        titulo: "Crear un nuevo proyecto",
        teclas: ["Ctrl", "Shift", "N"]
    }
];

const shortcutsContainer = document.getElementById('shortcuts-container');
const searchInput = document.getElementById('search-input');
const platformBtns = document.querySelectorAll('.platform-btn');
const chipBtns = document.querySelectorAll('.chip');
let estado = {
    plataforma: 'windows_10',
    categoria: 'todas',
    busqueda: ''
};

function renderShortcuts(lista) {
    shortcutsContainer.innerHTML = '';
    if (lista.lenght === 0) {
        shortcutsContainer.innerHTML =
            `<div style="text-align: center; color: #64748b; padding: 2.5rem 1rem;">
                <p style="font-size: 1.1rem; font-weight: 600;">No se encontraron atajos 🔍</p>
            </div>`;
        return;
    }
    lista.forEach(atajo => {
        const card = document.createElement('article');
        card.className = 'shortcut-card';
        const teclasHTML = atajo.teclas
            .map(tecla => `<kbd>${tecla}</kbd>`)
            .join('<span class="key-plus">+</span>');
        card.innerHTML = `
      <div class="shortcut-info">
        <span class="category-badge">${atajo.categoria}</span>
        <h3 class="shortcut-title">${atajo.titulo}</h3>
      </div>
      <div class="shortcut-keys">
        ${teclasHTML}
      </div>
    `;
        shortcutsContainer.appendChild(card);
    });

};

const asciiLogo = document.querySelector('.ascii-art');
const robotPopup = document.getElementById('robot-easter-egg');
const robotImg = document.getElementById('robot-img');

asciiLogo.addEventListener('click', () => {
    // 1. Mostrar la primera imagen (de pie abajo)
    robotImg.src = 'camino/a/robot-depie.png';
    robotPopup.classList.remove('hidden');

    // 2. Esperar 2 segundos (2000 ms)
    setTimeout(() => {
        // Cambiar a la imagen del muelle/salto y activar la animación CSS
        robotImg.src = 'camino/a/robot-saltando.png';
        robotPopup.classList.add('bounce');

        // 3. Opcional: Ocultar después de que termine de rebotar
        setTimeout(() => {
            robotPopup.classList.add('hidden');
            robotPopup.classList.remove('bounce');
        }, 1200);
    }, 2000);
});

// 1. Seleccionamos los elementos del DOM
const asciiLogo = document.querySelector('.ascii-art');
const robotPopup = document.getElementById('robot-easter-egg');
const robotImg = document.getElementById('robot-img');

// Variable de control para evitar que se solapen múltiples clics seguidos
let animandoRobot = false;

// 2. Escuchamos el evento de clic en el logotipo ASCII
asciiLogo.addEventListener('click', () => {
    // Si ya se está ejecutando la animación, ignoramos clics extra
    if (animandoRobot) return;
    animandoRobot = true;

    // PASO A: Mostrar la primera imagen (robot de pie) abajo en la pantalla
    robotImg.src = 'assets/robot-depie.png';
    robotPopup.classList.remove('hidden');

    // PASO B: Esperar 2 segundos (2000 milisegundos)
    setTimeout(() => {
        // Cambiar a la imagen del salto y activar la animación CSS de rebote
        robotImg.src = 'assets/robot-saltando.png';
        robotPopup.classList.add('bounce');

        // PASO C: Ocultar el robot después de que termine la animación del salto (1.2 segundos más tarde)
        setTimeout(() => {
            robotPopup.classList.add('hidden');
            robotPopup.classList.remove('bounce');
            animandoRobot = false; // Liberamos el control para futuros clics
        }, 1200);

    }, 2000);
});
