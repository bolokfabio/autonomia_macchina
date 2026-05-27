
// 🔵 GET
async function calcolaGET() {

    const prezzo = document.getElementById("prezzo").value;
    const quantita = document.getElementById("quantita").value;

    const res = await fetch(`/totale?prezzo=${prezzo}&quantita=${quantita}`);
    const data = await res.json();

    if (data.totale == -1) {
        alert("Valori non validi");
        return;
    }

    document.getElementById("risultato").innerText =
        "GET → Totale: " + data.totale + "€";
}


// 🟢 POST
async function calcolaPOST() {

    const prezzo = document.getElementById("prezzo").value;
    const quantita = document.getElementById("quantita").value;

    const res = await fetch("/totale2", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `prezzo=${prezzo}&quantita=${quantita}`
    });

    const data = await res.json();

    if (data.totale == -1) {
        alert("Valori non validi");
        return;
    }

    document.getElementById("risultato").innerText =
        "POST → Totale: " + data.totale + "€";
}


// EVENTI
document.getElementById("btn_get").addEventListener("click", calcolaGET);
document.getElementById("btn_post").addEventListener("click", calcolaPOST);