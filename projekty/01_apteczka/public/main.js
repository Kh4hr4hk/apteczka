/**
 * Plik: main.ts
 * Opis: Punkt startowy aplikacji Domowa apteczka oraz obsługa formularza
 * Etap: 2
 *
 * Zakres:
 * 1.Dodaje leki do listy przez formularz
 * 2. Wyswietla listę leków (nazwa, ilość, data ważności)
 * 3. Pozwala zarządzać lekami (daty waznosci, stan)
 */
import Lek from "./models/Lek.js";
const inputNazwa = document.querySelector("#nazwaInput");
const inputIlosc = document.querySelector("#iloscInput");
const inputDataWaznosci = document.querySelector("#dataInput");
const buttonDodaj = document.querySelector("#dodajButton");
const listaLekow = document.querySelector("#listaLekow");
let leki = [];
function odswiezanie() {
    if (!listaLekow)
        return;
    listaLekow.innerHTML = "";
    for (const lek of leki) {
        listaLekow.appendChild(lek.render());
    }
}
if (buttonDodaj && inputNazwa && inputIlosc && inputDataWaznosci) {
    buttonDodaj.addEventListener("click", () => {
        const nazwa = inputNazwa.value.trim();
        const ilosc = Number(inputIlosc.value);
        const dataWaznosci = inputDataWaznosci.value;
        if (!nazwa || !dataWaznosci)
            return;
        const dodanyLek = new Lek(Date.now(), nazwa, ilosc, dataWaznosci);
        leki.push(dodanyLek);
        odswiezanie();
        inputNazwa.value = "";
        inputIlosc.value = "";
        inputDataWaznosci.value = "";
    });
}
