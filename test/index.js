if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
            .then(registration => {
                console.log("SW registered");
            })
            .catch(error => {
                console.log("SW registration failed: ", error);
            });
    });
}


const odhad = document.getElementById("odhad");
const tlacitko = document.getElementById("tlacitko");
const zprava1 = document.getElementById("zprava1");
const zprava2 = document.getElementById("zprava2");

const MIN = 1;
const MAX = 50;

let tajneCislo = nahodneCislo();
let pocetPokusu = 0;
let konec = false;


tlacitko.addEventListener("click", tlacitkoKlik);
odhad.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        hadej();
    }
});


function nahodneCislo() {
    return Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
}


function tlacitkoKlik() {
    if (konec) {
        reset();
    } else {
        hadej();
    }
}


function hadej() {
    const cislo = parseInt(odhad.value);

    if (isNaN(cislo) || cislo < MIN || cislo > MAX) {
        zprava1.textContent = "Zadej číslo v rozsahu " + MIN + " - " + MAX;
        zprava2.textContent = "";
        return;
    }

    pocetPokusu++;

    if (cislo === tajneCislo) {
        zprava1.textContent = "Výborně, uhodl jsi tajné číslo: " + tajneCislo;
        zprava2.textContent = "Potřeboval jsi: " + pocetPokusu + " " + slovoPokus(pocetPokusu);
        tlacitko.textContent = "Reset";
        odhad.disabled = true;
        konec = true;
    } else {
        zprava1.textContent = "Tvůj odhad: " + cislo + " není správný";
        if (cislo < tajneCislo) {
            zprava2.textContent = "Hledané číslo je: VYŠŠÍ";
        } else {
            zprava2.textContent = "Hledané číslo je: NIŽŠÍ";
        }
    }
}


function reset() {
    tajneCislo = nahodneCislo();
    pocetPokusu = 0;
    konec = false;
    odhad.value = "";
    odhad.disabled = false;
    tlacitko.textContent = "Hádat";
    zprava1.textContent = "Zadej svůj odhad (" + MIN + " - " + MAX + ")";
    zprava2.textContent = "";
}


function slovoPokus(n) {
    if (n === 1) return "pokus";
    if (n >= 2 && n <= 4) return "pokusy";
    return "pokusů";
}
