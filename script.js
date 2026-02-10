// ===== GENERADOR DE CORAZONES CAYENDO =====
function createFallingHearts(containerId, count = 30) {
    const container = document.getElementById(containerId);
    const heartEmojis = ['❤️', '💖', '💕', '💗', '💓', '💘', '💝', '♥️', '🩷'];

    for (let i = 0; i < count; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 4 + 3) + 's';
        heart.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(heart);
    }
}

// Generar corazones continuamente
function continuousHearts(containerId) {
    setInterval(() => {
        const container = document.getElementById(containerId);
        if (!container) return;

        const heartEmojis = ['❤️', '💖', '💕', '💗', '💓', '💘', '💝', '♥️', '🩷'];
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 4 + 3) + 's';
        container.appendChild(heart);

        // Limpiar corazones viejos para no saturar el DOM
        setTimeout(() => {
            if (heart.parentNode) heart.remove();
        }, 8000);
    }, 300);
}

// ===== TRANSICIÓN ENTRE PANTALLAS =====
function transitionTo(fromId, toId, callback) {
    const from = document.getElementById(fromId);
    const to = document.getElementById(toId);

    from.style.opacity = '0';

    setTimeout(() => {
        from.classList.remove('active');
        from.style.display = 'none';
        to.style.display = 'flex';
        to.style.opacity = '0';
        to.classList.add('active');

        // Forzar reflow
        void to.offsetWidth;

        to.style.opacity = '1';

        if (callback) callback();
    }, 800);
}

// ===== CONFETTI / CELEBRACIÓN =====
function launchCelebration() {
    const emojis = ['💖', '💕', '🎉', '✨', '🌹', '💗', '🩷', '❤️', '🥰', '💐'];
    
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const confetti = document.createElement('span');
            confetti.className = 'confetti';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.fontSize = (Math.random() * 20 + 18) + 'px';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }, i * 80);
    }
}

// ===== INICIALIZACIÓN =====
let currentScreen = 1;
let noCount = 0;

// Pantalla 1: Corazones cayendo
createFallingHearts('hearts-container', 40);
continuousHearts('hearts-container');

// ===== PANTALLA 1 → PANTALLA 2 (Presionar tecla o tocar) =====
function goToScreen2() {
    if (currentScreen !== 1) return;
    currentScreen = 2;

    transitionTo('screen1', 'screen2', () => {
        // Después de 4 segundos en la pantalla del gato, pasar a la pregunta
        setTimeout(() => {
            goToScreen3();
        }, 4500);
    });
}

document.addEventListener('keydown', goToScreen2);
document.getElementById('screen1').addEventListener('click', goToScreen2);
document.getElementById('screen1').addEventListener('touchstart', goToScreen2);

// ===== PANTALLA 2 → PANTALLA 3 =====
function goToScreen3() {
    if (currentScreen !== 2) return;
    currentScreen = 3;

    transitionTo('screen2', 'screen3', () => {
        createFallingHearts('hearts-container2', 25);
        continuousHearts('hearts-container2');
    });
}

// ===== BOTÓN SÍ =====
document.getElementById('btnYes').addEventListener('click', () => {
    // Ocultar pregunta y botones
    document.getElementById('valentineQuestion').classList.add('hidden');
    document.getElementById('buttonsContainer').classList.add('hidden');
    document.getElementById('pensalo-container').classList.add('hidden');

    // Mostrar mensaje de aceptación
    const msg = document.getElementById('acceptedMessage');
    msg.classList.remove('hidden');
    msg.style.display = 'block';

    // Lanzar celebración
    launchCelebration();

    // Cambiar fondo a algo más festivo
    document.getElementById('screen3').style.background =
        'linear-gradient(135deg, #ff6f91, #ff9671, #ffc75f, #f9f871)';
});

// ===== BOTÓN NO =====
document.getElementById('btnNo').addEventListener('click', () => {
    noCount++;

    const container = document.getElementById('pensalo-container');

    // Mensajes variados para cada NO
    const mensajes = [
        '🤔 ¡Piénsalo bien!',
        '😢 ¿Estás segura/o?',
        '💔 ¡No me hagas esto!',
        '🥺 Piénsalo otra vez...',
        '😭 ¡Por favor!',
        '💖 Dale, di que sí...',
        '🙏 ¡Te lo pido!',
        '😿 Última oportunidad...',
        '💘 El amor todo lo puede...',
        '🌹 ¡Di que sí, por favor!'
    ];

    const msg = document.createElement('div');
    msg.className = 'pensalo-msg';
    msg.textContent = mensajes[(noCount - 1) % mensajes.length];
    container.appendChild(msg);

    // Hacer el botón SÍ más grande con cada NO
    const btnYes = document.getElementById('btnYes');
    const newSize = 1 + (noCount * 0.15);
    btnYes.style.transform = `scale(${Math.min(newSize, 2.5)})`;

    // Hacer el botón NO más pequeño
    const btnNo = document.getElementById('btnNo');
    const smallerSize = 1 - (noCount * 0.08);
    if (smallerSize > 0.3) {
        btnNo.style.transform = `scale(${smallerSize})`;
    }

    // Pequeño shake a la pregunta
    const question = document.getElementById('valentineQuestion');
    question.style.animation = 'none';
    void question.offsetWidth;
    question.style.animation = 'bounceIn 0.5s ease-out';
});
