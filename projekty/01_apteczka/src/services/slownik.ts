/**
 * Plik: services/slownik.ts
 * Opis: Pobieranie słownika leków z JSON
 * Etap: 6
 */
export interface SlownikLekow {
    nazwa: string;
    substancja: string;}

/**pobieranie słownika leków z pliku JSON, rzuca wtjątek błedu polączenia/braku pliku*/
//ŹRÓDŁO: https://www.w3schools.com/typescript/typescript_async.php
//WYJAŚNIENIE: async function pobiera dane z JSON i zwraca tablice obiektów SlownikLekow
export async function pobierzSlownik(): Promise<SlownikLekow[]> {
    //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
    //WYJAŚNIENIE: fetch() pobiera dane z pliku JSON
    const odpowiedz = await fetch("./public/data/slownik-lekow.json");
    if(!odpowiedz.ok){
         throw new Error("nie można pobrać słownika leków");
    }
    return await odpowiedz.json();
}
