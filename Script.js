// Henter elementene
const colorBox = document.getElementById("colorBox");
const colorCode = document.getElementById("colorCode");
const button = document.getElementById("changeColorBtn");

// Funksjon som lager tilfeldig farge
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Funksjon som bytter farge
function changeColor() {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
    colorCode.textContent = newColor;
    document.body.style.backgroundColor = newColor; // endrer hele siden
}

// Når du klikker på knappen
button.addEventListener("click", changeColor);

// Når nettsiden lastes inn for første gang
window.addEventListener("load", changeColor);
