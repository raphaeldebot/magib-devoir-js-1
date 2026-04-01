const btn = document.getElementById("btn");//1
const palette = document.getElementById("palette");//1

//2
btn.addEventListener("click", genererPalette);
//3
let seed = Date.now();
//4
function pseudoRandom() {
    seed = (seed * 9301 + 49297) % 233280;

    return seed / 233280;

}
//5


//6
function randomIndex(max) {
    return parseInt(pseudoRandom() * max);
}
//7
function couleurAleatoire() {
    const lettres = "0123456789ABCDEF";
    let couleur = "#";
    for (let i = 0; i < 6; i++) {
        couleur += lettres[randomIndex(16)];

    }
    return couleur;
}






function genererPalette() {
    palette.innerHTML = "";
    for (let i = 0; i < 5; i++) {
        const couleur = couleurAleatoire();
        const div = document.createElement("div");
        div.classList.add("couleur");
        div.style.background = couleur;

        const span = document.createElement("span");
        span.textContent = couleur;
        div.addEventListener("click", function () {
            navigator.clipboard.writeText(couleur);
            document.body.style.backgroundColor = couleur;
        });

        palette.appendChild(div);
        div.appendChild(span);
    }
}


genererPalette()

