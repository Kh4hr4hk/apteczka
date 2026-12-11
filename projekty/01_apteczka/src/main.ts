/**
 * Plik: main.ts
 * Opis: Punkt startowy aplikacji Domowa apteczka oraz obsługa formularza
 * Etap: 5
 * 
 * Zakres:
 * 1.Dodaje leki do listy przez formularz
 * 2. Wyswietla listę leków (nazwa, ilość, data ważności)
 * 3. Odświeża listę po dodaniu nowego leku
 */

import { walidujLek } from "./services/walidacja.js";
import {Apteczka} from "./services/Apteczka.js";
import {zapisz, odczytaj} from "./services/magazyn.js";
//let noweId = 1;
const inputNazwa: HTMLInputElement|null=document.querySelector("#nazwaInput");
const inputIlosc: HTMLInputElement|null=document.querySelector("#iloscInput");
const inputDataWaznosci: HTMLInputElement|null=document.querySelector("#dataInput");
const buttonDodaj: HTMLButtonElement|null=document.querySelector("#dodajButton");
const listaLekow: HTMLElement|null=document.querySelector("#listaLekow");
const komunikat: HTMLElement|null=document.querySelector("#komunikat");
const filtrSelect: HTMLSelectElement|null=document.querySelector("#filtrSelect");
const podsumowanie: HTMLElement|null=document.querySelector("#podsumowanie");
//let leki: Lek[] = [];
const apteczka = odczytaj();

function odswiezanie(){
    if (!listaLekow) return;
    listaLekow.innerHTML = "";

        //ŹRÓDŁO: https://stackoverflow.com/questions/63087281/in-typescript-how-do-you-type-for-const-element-of-elements
        //WYJAŚNIENIE:dla każdego leku wywołuje render() i dodaje do listy
        // for (const lek of leki) {
        // listaLekow.appendChild(lek.render());

        //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing
        //WYJAŚNIENIE: jak filtrSelect to null to filtr dosyaje wartość "wszystkie"
        const filtr = filtrSelect?.value ?? "wszystkie";
    for (const lek of apteczka.getFiltered(filtr)) {
        listaLekow.appendChild(lek.render());
    }

     if (podsumowanie) {
        const wszystkie = apteczka.getFiltered("wszystkie").length;
        const przeterminowane = apteczka.getFiltered("przeterminowane").length;
        const konczace = apteczka.getFiltered("konczace").length;
        podsumowanie.textContent = `${wszystkie} leków | ${przeterminowane} przeterminowane | ${konczace} kończy się`;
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
        apteczka.dodaj(inputNazwa.value.trim(), Number(ilosc), inputDataWaznosci.value);
        zapisz(apteczka);
        odswiezanie();


        inputNazwa.value = "";
        inputIlosc.value = "";
        inputDataWaznosci.value = "";
    });

    listaLekow?.addEventListener("click", (event) => {
        //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/API/Event/target, https://kursjs.pl/kurs/dom/dom-wlasciwosci#dataset
        //WYJAŚNIENIE: sprawdza, czy kliknięty element to guzik z klasą "usun-btn". Jak tak to odczytuje zapisany w nim atrybut data-id przez dataset
        const przycisk = event.target as HTMLElement;
        //if (!przycisk.classList.contains("usun-btn")) return;

        const id = Number(przycisk.dataset.id);
    //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
    //WYJAŚNIENIE: tworzy kopię tablicy leków bez leku o danym id
    //leki = leki.filter((lek) => lek.id !== id);
    //odswiezanie();

        if (przycisk.classList.contains("usun-btn")) {
            apteczka.usun(id);
            zapisz(apteczka);
            odswiezanie();
        } else if (przycisk.classList.contains("dawka-btn")) {
            apteczka.przyjmijDawke(id);
            zapisz(apteczka);
            odswiezanie();
        }
    });
    filtrSelect?.addEventListener("change", () => odswiezanie());
    odswiezanie();
};
