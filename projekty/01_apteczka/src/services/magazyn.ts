/**
 * Plik: services/magazyn.ts
 * Opis: zapis i odczyt w localStorage
 * Etap: 5
 */

import {Apteczka} from "./Apteczka.js";
const klucz = "apteczka.v1";

/**zapis danychdo localStorage*/
export function zapisz(apteczka: Apteczka): void {
     const leki = apteczka.getFiltered("wszystkie");
     //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
     //WYJAŚNIENIE: konwersja obiektu na tekst JSON
    localStorage.setItem(klucz, JSON.stringify(leki));
}
/**odczytywanie danych z localStorage*/
export function odczytaj(): Apteczka {
    const apteczka = new Apteczka();
    //ŹRÓDŁO: https://kursjs.pl/kurs/storage/storage
    //WYJAŚNIENIE: wyciaganie danych  po kluczu
    const suroweDane = localStorage.getItem(klucz);
    if (suroweDane===null){
        return apteczka;
    }
    try{
        //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
        //WYJAŚNIENIE: konwersja tekstu JSON na obiekt
        const dane = JSON.parse(suroweDane);
        //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray
        //WYJAŚNIENIE: jeśli dane nie są tablicą to wyrzuca błąd
        if (!Array.isArray(dane)) {
            throw new Error("niepoprawny format danych w localStorage");
        }
        apteczka.laduj(dane);
    } catch{
        const komunikat = document.querySelector("#komunikat");
        if (komunikat) {
            komunikat.classList.remove("d-none");
            komunikat.textContent = "nie udało się odczytać danych";
    }
    return new Apteczka();
} 
return apteczka;
}