/**
 * Plik: services/walidacja.ts
 * Opis: walidacja danych wprowadzanych przez użytkownika o lekach
 * Etap: 3
 */

/**
     * walidacja danych o lekach
     */
export function walidujLek(nazwa:string, ilosc: string, data:string): string | null {
    if (nazwa.trim().length === 0){
        return "Nazwa leku nie może byc pusta";
    }
                                            //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger
                                            //sprawdza czy ilosc jest liczbą całkowitą
    if (Number(ilosc) > 999 || Number(ilosc) < 1 || !Number.isInteger(Number(ilosc))){
        return "Ilość leku musi być liczbą całkowitą z przedziału 1-999";
    }
    if (!data || data.trim().length === 0){
        return "Data ważności nie może być pusta";
    }
    return null;

}
