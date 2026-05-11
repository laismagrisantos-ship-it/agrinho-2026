const container = document.getElementById('game-container');
const player = document.getElementById('player');
const scoreElement = document.getElementById('score');

let score = 0;
let playerX = 370; // Posição centralizada para o novo tamanho
let playerY = 210;
const speed = 20; // Velocidade da colheitadeira

// Inicializa a posição do jogador
function updatePosition() {
    player.style.left = playerX + 'px';
    player.style.top = playerY + 'px';
}

// Função para criar grãos em lugares aleatórios
function createGrain() {
    const grain = document.createElement('div');
    grain.className = 'grain';
    
    // Calcula posições aleatórias dentro do container (800x500)
    const x = Math.random() * (container.clientWidth - 30);
    const y = Math.random() * (container.clientHeight - 30);
    
    grain.style.left = x + 'px';
    grain.style.top = y + 'px';
    
    container.appendChild(grain);
}

// Gera os grãos iniciais na plantação
for(let i = 0; i < 12; i++) {
    createGrain();
}

// Escuta as teclas pressionadas
window.addEventListener('keydown', (e) => {
    // Impede que a página role com as setas
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)) {
        e.preventDefault();
    }

    switch(e.key) {
        case 'ArrowUp': 
            if(playerY > 0) playerY -= speed; 
            player.style.transform = "rotate(0deg)";
            break;
        case 'ArrowDown': 
            if(playerY < container.clientHeight - 85) playerY += speed; 
            player.style.transform = "rotate(180deg)";
            break;
        case 'ArrowLeft': 
            if(playerX > 0) playerX -= speed; 
            player.style.transform = "rotate(-90deg)";
            break;
        case 'ArrowRight': 
            if(playerX < container.clientWidth - 65) playerX += speed; 
            player.style.transform = "rotate(90deg)";
            break;
    }
    updatePosition();
    checkCollision();
});

// Função que verifica se colheu o milho
function checkCollision() {
    const grains = document.getElementsByClassName('grain');
    const pRect = player.getBoundingClientRect();

    for (let grain of Array.from(grains)) {
        const gRect = grain.getBoundingClientRect();

        // Lógica de detecção de toque (Colisão)
        const hit = !(pRect.right < gRect.left || 
                      pRect.left > gRect.right || 
                      pRect.bottom < gRect.top || 
                      pRect.top > gRect.bottom);

        if (hit) {
            grain.remove();
            score