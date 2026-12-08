/**
 * Plik: main.ts
 * Opis: Punkt startowy aplikacji Domowa apteczka oraz obsługa formularza
 * Etap: 2
 * 
 * Zakres:
 * 1.Dodaje leki do listy przez formularz
 * 2. Wyswietla listę leków (nazwa, ilość, data ważności)
 * 3. Odświeża listę po dodaniu nowego 
 */

import Lek from "./models/Lek.js";

const inputNazwa: HTMLInputElement|null=document.querySelector("#nazwaInput");
const inputIlosc: HTMLInputElement|null=document.querySelector("#iloscInput");
const inputDataWaznosci: HTMLInputElement|null=document.querySelector("#dataInput");
const buttonDodaj: HTMLButtonElement|null=document.querySelector("#dodajButton");
const listaLekow: HTMLElement|null=document.querySelector("#listaLekow");

let leki: Lek[] = [];

function odswiezanie(){
    if (!listaLekow) return;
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

        if (!nazwa || !dataWaznosci) return;

        const dodanyLek = new Lek(Date.now(), nazwa, ilosc, dataWaznosci);
        leki.push(dodanyLek);

        odswiezanie();

        inputNazwa.value = "";
        inputIlosc.value = "";
        inputDataWaznosci.value = "";
    });
}