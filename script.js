const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const responseContainer = document.getElementById('responseContainer');
const buttonsContainer = document.getElementById('buttonsContainer');

let messageindex = 0;
const messages = [
    'En serio?',
    '¿Te lo piensas mejor?',
    'Piénsalo otra vez 💭',
    '¿Estás seguro?',
    'No te resistas 😊'
];

function handlenoclick() {
    const noButton = document.querySelector('.no-button') || document.getElementById('noBtn');
    const yesButton = document.querySelector('.yes-button') || document.getElementById('yesBtn');
    // Actualizar texto del botón No con el siguiente mensaje
    if (noButton) {
        noButton.textContent = messages[messageindex];
    }
    messageindex = (messageindex + 1) % messages.length;
    // Aumentar mucho el botón "Sí" usando transform: scale()
    if (yesButton) {
        // usar escala multiplicativa para crecer rápido
        if (!yesButton.dataset.scale) yesButton.dataset.scale = '1';
        let scale = parseFloat(yesButton.dataset.scale);
        // multiplicador grande según petición
        scale = scale * 2.2;
        yesButton.dataset.scale = String(scale);
        yesButton.style.transform = `scale(${scale})`;
        yesButton.style.zIndex = 20;
        yesButton.style.boxShadow = '0 12px 40px rgba(170,12,16,0.22)';

        // Cuando alcanza cierto tamaño, deshabilitar y ocultar el botón No
        if (scale > 5 && noBtn) {
            noBtn.style.opacity = '0.4';
            noBtn.style.pointerEvents = 'none';
        }
        if (scale > 10 && noBtn) {
            noBtn.style.display = 'none';
        }
    }
}

function handleyesclick() {
    // Mostrar la sección de respuesta con GIF de celebración (si existe en gifs/celebration.gif)
    if (buttonsContainer) buttonsContainer.style.display = 'none';
    if (responseContainer) {
        // insertar GIF dinámicamente
        const celebration = document.getElementById('celebrationGif');
        if (celebration) {
            celebration.innerHTML = '';
            const img = document.createElement('img');
            // GIF proporcionado por el usuario para la página YES
            img.src = 'https://media1.tenor.com/m/UW05sKVRbDkAAAAC/minions.gif';
            img.alt = 'Celebración';
            img.onload = () => {};
            img.onerror = () => {
                // fallback a texto si hay problema cargando
                celebration.textContent = '¡Gracias por aceptar!';
            };
            celebration.appendChild(img);
        }
        responseContainer.style.display = 'flex';
    }
}

// Conectar los eventos
if (noBtn) noBtn.addEventListener('click', handlenoclick);
if (yesBtn) yesBtn.addEventListener('click', handleyesclick);
