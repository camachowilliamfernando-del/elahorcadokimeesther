
const words = ["PROGRAMACION", "ALGORITMO", "JAVASCRIPT", "DESARROLLO", "CODIGO", "COMPUTADORA", "INTERNET", "FUNCION", "VARIABLE", "RECURSION"];
let selectedWord = "";
let guessedLetters = [];
let mistakes = 0;
const maxMistakes = 6;
let isGameOver = false;

// Referencias al DOM
const wordDisplay = document.getElementById("word-display");
const keyboard = document.getElementById("keyboard");
const mistakesSpan = document.getElementById("mistakes");
const message = document.getElementById("message");
const resetBtn = document.getElementById("reset-btn");

// Partes del SVG del ahorcado
const hangmanParts = [
    document.getElementById("head"),
    document.getElementById("body"),
    document.getElementById("left-arm"),
    document.getElementById("right-arm"),
    document.getElementById("left-leg"),
    document.getElementById("right-leg")
];

function initGame() {
    isGameOver = false;
    mistakes = 0;
    guessedLetters = [];
    selectedWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
    
    message.innerText = "";
    message.className = ""; // Limpiar clases de mensaje
    mistakesSpan.innerText = mistakes;
    mistakesSpan.classList.remove("pulsing"); // Limpiar animación
    
    // Ocultar todas las partes del ahorcado
    hangmanParts.forEach(part => part.classList.add("hidden"));
    
    setupKeyboard();
    updateDisplay();
}

function setupKeyboard() {
    keyboard.innerHTML = "";
    const letters = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    
    letters.split("").forEach(letter => {
        const btn = document.createElement("button");
        btn.innerText = letter;
        btn.classList.add("letter");
        btn.setAttribute("data-key", letter); // Para identificarlo con teclado físico
        btn.onclick = () => handleGuess(letter);
        keyboard.appendChild(btn);
    });
}

function handleGuess(letter) {
    if (isGameOver || guessedLetters.includes(letter)) return;

    const btn = document.querySelector(`button[data-key="${letter}"]`);
    if (btn) btn.disabled = true;

    if (selectedWord.includes(letter)) {
        guessedLetters.push(letter);
        updateDisplay();
        checkWin();
    } else {
        mistakes++;
        mistakesSpan.innerText = mistakes;
        if (mistakes > 0) { // Mostrar parte del ahorcado
            hangmanParts[mistakes - 1].classList.remove("hidden");
        }
        
        // Animación de error
        mistakesSpan.classList.add("pulsing");
        setTimeout(() => mistakesSpan.classList.remove("pulsing"), 500); // Quitar después de la animación
        
        if (mistakes >= maxMistakes) {
            endGame(false);
        }
    }
}

// Escuchar teclado físico
document.addEventListener("keydown", (event) => {
    if (isGameOver) return; // No procesar teclas si el juego terminó

    const key = event.key.toUpperCase();
    if (/^[A-ZÑ]$/.test(key) && !guessedLetters.includes(key)) {
        handleGuess(key);
    }
});

function updateDisplay() {
    const displayWord = selectedWord
        .split("")
        .map(letter => (guessedLetters.includes(letter) ? letter : "_"))
        .join(" ");
    wordDisplay.innerText = displayWord;
}

function checkWin() {
    if (!wordDisplay.innerText.includes("_")) {
        endGame(true);
    }
}

function endGame(isWin) {
    isGameOver = true;
    // Deshabilitar todas las letras del teclado
    document.querySelectorAll(".letter").forEach(btn => btn.disabled = true);
    
    if (isWin) {
        message.innerText = "¡Felicidades! Has ganado 🏆";
        message.className = "success-text";
    } else {
        message.innerText = `¡Oh no! La palabra era "${selectedWord}" 💀`;
        message.className = "error-text";
    }
}

resetBtn.onclick = initGame;

// Iniciar el primer juego cuando la página carga
initGame();