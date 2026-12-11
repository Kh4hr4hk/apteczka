/**
 * Plik: services/Apteczka.ts
 * Opis: lista leków i operacje na niej
 * Etap: 5
 */

import {Lek} from "../models/Lek.js";

/** 
 * reprezentacja apteczki, operacje na lekach
*/
export class Apteczka{
    private leki: Lek[] = [];
    private noweId = 1;

    /**dodawanie leku do apteczki */
    dodaj(nazwa: string, ilosc: number, dataWaznosci: string): Lek {
        const lek = new Lek(this.noweId, nazwa, ilosc, dataWaznosci);
        this.leki.push(lek);
        this.noweId++;
        return lek;
    }

    /** usuwanie leku z apteczki */
    //ŹRÓDŁO: https://www.geeksforgeeks.org/typescript/typescript-array-filter-method/
    //WYJAŚNIENIE: filter() zwraca nową tablicę elementów o podanm warunku
    usun(id: number): boolean {
        const przedUsunieciem = this.leki.length;
        this.leki = this.leki.filter(lek => lek.id !== id);
        return this.leki.length < przedUsunieciem;
    };

    /** pobieranie leku z apteczki po id */
    //ŹRÓDŁO: https://www.geeksforgeeks.org/typescript/typescript-array-find-method/
    //WYJAŚNIENIE: find() zwraca pierwszy element tablocy leki o podanym warunku
    getById(id: number): Lek | undefined {
        return this.leki.find(lek => lek.id === id);
    }

    /**  jesli mozna przyjąć to odejmuje 1 od ilości leku */
    przyjmijDawke(id: number): boolean {
         const lek = this.getById(id);
        if (!lek || lek.ilosc <= 0) return false;
        lek.ilosc -= 1;
        return true;
    };

    /** pobieranie leków z apteczki po filtrze */
    getFiltered(filtr: string, dzis: Date = new Date()): Lek[]{
        if(filtr === "przeterminowane"){
            return this.leki.filter(lek => lek.status(dzis) === "przeterminowany");
        }
        if (filtr === "konczace"){ 
            return this.leki.filter(lek => lek.status(dzis) === "konczy-sie");
        }
        if (filtr === "wazne"){
            return this.leki.filter(lek => lek.status(dzis) !== "przeterminowany");
        }
        //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
        //WYJAŚNIENIE: (...) tworzenie nowej tablicy z elementami pierotnej tablicy leki
        return [...this.leki];
    };

    /** zamiana surowych danych na obiekt Lek i aktualizowanie nowego id
     */
    //ŹRÓDŁO: https://www.typescriptlang.org/docs/handbook/2/objects.html
    //WYJAŚNIENIE: typowanie obiektu z polami id, nazwa, ilosc, dataWaznosci
    laduj(daneLeku: {id: number, nazwa: string, ilosc: number, dataWaznosci: string}[]): void {
        for (const lek of daneLeku) {
            this.leki.push(new Lek(lek.id, lek.nazwa, lek.ilosc, lek.dataWaznosci));
            if (lek.id >= this.noweId) {
                this.noweId = lek.id + 1;
            }
        }
    }
}
