let nombreSecret;
let essais;

function resetGame() {
    nombreSecret = Math.floor(Math.random() * 100) + 1;
    essais = 0;
    document.getElementById("essais").textContent = essais;
    document.getElementById("message").textContent = "Devine un nombre entre 1 et 100 👀";
    document.getElementById("input").value = "";
    document.getElementById("restart").style.display = "none";
}

function verifier() {
    const input = document.getElementById("input");
    const valeur = parseInt(input.value);

    if (!valeur) return;

    essais++;
    document.getElementById("essais").textContent = essais;

    if (valeur === nombreSecret) {
        document.getElementById("message").textContent = `🎉 Bravo ! Trouvé en ${essais} coups`;
        document.getElementById("restart").style.display = "block";
    } else if (valeur < nombreSecret) {
        document.getElementById("message").textContent = "📈 Plus grand !";
    } else {
        document.getElementById("message").textContent = "📉 Plus petit !";
    }

    input.value = "";
}

resetGame();