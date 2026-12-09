/**
 * Plik: main.ts
 * Opis: Punkt startowy aplikacji Domowa apteczka oraz obsługa formularza
 * Etap: 3
 * 
 * Zakres:
 * 1.Dodaje leki do listy przez formularz
 * 2. Wyswietla listę leków (nazwa, ilość, data ważności)
 * 3. Odświeża listę po dodaniu nowego 
 */

import { walidujLek } from "./services/walidacja.js";
import Lek from "./models/Lek.js";
let noweId = 1;
const inputNazwa: HTMLInputElement|null=document.querySelector("#nazwaInput");
const inputIlosc: HTMLInputElement|null=document.querySelector("#iloscInput");
const inputDataWaznosci: HTMLInputElement|null=document.querySelector("#dataInput");
const buttonDodaj: HTMLButtonElement|null=document.querySelector("#dodajButton");
const listaLekow: HTMLElement|null=document.querySelector("#listaLekow");
const komunikat: HTMLElement|null=document.querySelector("#komunikat");

let leki: Lek[] = [];

function odswiezanie(){
    if (!listaLekow) return;
    listaLekow.innerHTML = "";

        //ŹRÓDŁO: https://stackoverflow.com/questions/63087281/in-typescript-how-do-you-type-for-const-element-of-elements
        //WYJAŚNIENIE:dla każdego leku wywołuje render() i dodaje do listy
        for (const lek of leki) {
        listaLekow.appendChild(lek.render());
    }
}

if (buttonDodaj && inputNazwa && inputIlosc && inputDataWaznosci) {
    buttonDodaj.addEventListener("click", () => {
        const nazwa = inputNazwa.value.trim();

        const dataWaznosci = inputDataWaznosci.value;

        const blad = walidujLek(nazwa, inputIlosc.value, dataWaznosci);
        if (blad !== null){
            if (komunikat) {
                komunikat.textContent = blad;
                komunikat.classList.remove("d-none");
            }
            return;
        } else {
            if (komunikat) {
                komunikat.textContent = "";
                komunikat.classList.add("d-none");
            }
        }
        const ilosc = Number(inputIlosc.value);
        const dodanyLek = new Lek(noweId, nazwa, ilosc, dataWaznosci);
        leki.push(dodanyLek);

        odswiezanie();

        inputNazwa.value = "";
        inputIlosc.value = "";
        inputDataWaznosci.value = "";
        noweId++;
    });

    listaLekow?.addEventListener("click", (event) => {
        //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/API/Event/target, https://kursjs.pl/kurs/dom/dom-wlasciwosci#dataset
        //WYJAŚNIENIE: sprawdza, czy kliknięty element to guzik z klasą "usun-btn". Jak tak to odczytuje zapisany w nim atrybut data-id przez dataset
        const przycisk = event.target as HTMLElement;
        if (!przycisk.classList.contains("usun-btn")) return;

    const id = Number(przycisk.dataset.id);
    //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
    //WYJAŚNIENIE: tworzy kopię tablicy leków bez leku o danym id
    leki = leki.filter((lek) => lek.id !== id);
    odswiezanie();
    });
}