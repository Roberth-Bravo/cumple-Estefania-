// Configuración de Estrellas
const starsContainer = document.getElementById("stars");

function initStars() {
    for (let i = 0; i < 150; i++) {
        const star = document.createElement("div");
        star.className = "star";
        const size = Math.random() * 2.5 + "px";
        star.style.width = size;
        star.style.height = size;
        star.style.top = Math.random() * 100 + "%";
        star.style.left = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 5 + "s";
        star.style.opacity = Math.random();
        starsContainer.appendChild(star);
    }
}

// Estrellas Fugaces Mejoradas
function createShootingStar() {
    const shootingContainer = document.getElementById("shootingStars");
    const star = document.createElement("div");
    star.className = "shooting-star";
    
    // Estilo CSS inyectado para la animación dinámica
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 40 + "vh";
    
    // Reutilizamos el estilo del CSS anterior pero con JS para limpiar
    const style = `
        position: absolute;
        width: 2px;
        height: 100px;
        background: linear-gradient(to bottom, rgba(255,255,255,1), transparent);
        transform: rotate(45deg);
        animation: shoot 1.5s ease-out forwards;
    `;
    star.style.cssText += style;
    
    shootingContainer.appendChild(star);
    setTimeout(() => star.remove(), 1600);
}

// Lógica de la Tarjeta
function openCard() {
    const wrapper = document.getElementById("cardWrapper");
    wrapper.classList.toggle("open");
}

// Sorpresa Pro: Sistema de Partículas
function sorpresa() {
    const colors = ['#ff4f9a', '#ff85c1', '#f48fb1', '#ffffff', '#7000ff'];
    const shapes = ['💖', '✨', '🌸', '🍰'];

    // Apagar la vela con estilo
    const flame = document.getElementById("flame");
    flame.style.opacity = "0";
    flame.style.transition = "2s";

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const p = document.createElement("div");
            p.innerHTML = shapes[Math.floor(Math.random() * shapes.length)];
            p.style.position = "fixed";
            p.style.left = Math.random() * 100 + "vw";
            p.style.top = "110vh";
            p.style.fontSize = Math.random() * 20 + 15 + "px";
            p.style.zIndex = "1000";
            p.style.pointerEvents = "none";
            p.style.transition = `transform ${Math.random() * 3 + 2}s cubic-bezier(0.1, 0.5, 0.3, 1), opacity 2s`;
            
            document.body.appendChild(p);

            // Animar hacia arriba
            requestAnimationFrame(() => {
                p.style.transform = `translateY(-120vh) rotate(${Math.random() * 720}deg)`;
                p.style.opacity = "0";
            });

            setTimeout(() => p.remove(), 5000);
        }, i * 50); // Cascada de partículas
    }
}

// Inicialización
initStars();
setInterval(createShootingStar, 3000);

// Pequeño Easter Egg: Si hace click en la vela, se apaga.
document.getElementById("flame").onclick = function() {
    this.style.display = "none";
};