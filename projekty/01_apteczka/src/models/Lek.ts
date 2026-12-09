/**
 * Plik: models/Lek.ts
 * Opis: Model pojedynczego leku w apteczce
 * Etap: 4
 */

/**
 * klasa reprezentująca lek i odpowiadająca za status ważności i render
 */
export class Lek {
    id: number;
    nazwa: string;
    ilosc: number;
    dataWaznosci: string;

    constructor(id: number, nazwa: string, ilosc: number, dataWaznosci: string) {
        this.id = id;
        this.nazwa = nazwa;
        this.ilosc = ilosc;
        this.dataWaznosci = dataWaznosci;
    }

    //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setHours, https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime
    //WYJAŚNIENIE: oblicza status ważności leku na podstawie daty ważności

    //może zwrócić tylko jedną z tych 3 wartości

    /**
     * obliczanie ilezostało czasu do końca ważności leku i zwracanie statusu
     */
    status(dzis: Date = new Date()): "przeterminowany" | "konczy-sie" | "ok" {
        //czas ustawia się na północ dnia dzisiejszego
        const dzisiaj = new Date(dzis.getFullYear(), dzis.getMonth(), dzis.getDate());
        //tekst daty ważności jest konwertowany na Date i ustawia się na północ dnia ważności
        const dataLeku = new Date(this.dataWaznosci);
        dataLeku.setHours(0, 0, 0, 0);

        //ŹRÓDŁO: https://kursjs.pl/kurs/date/date#dynamicznie
        //WYJAŚNIENIE: zmiana obu dat na liczbę milisekund i obliczanie różnicy czasu, mnozenie zmienia je na dni. Wynik zaokrągla do najbliższej liczby całkowitej
        const dni = Math.round((dataLeku.getTime() - dzisiaj.getTime()) / (24*60*60*1000)); //1000 milisekund = 1s, dalej: 1m, 1h, 1 doba

        if (dni < 0) return "przeterminowany";
        if (dni <= 30) return "konczy-sie";
        return "ok";
    }
    /**
     * renderowanie pojedynczego wiersza leku z apteczki
     */
    render(): HTMLElement {
        const div = document.createElement("div");
        div.className = "lek list-group-item d-flex justify-content-between align-items-center";
        //ŹRÓDŁO: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
        //WYJAŚNIENIE: dataset dodaje atrybut data-id do ekementu div z id leku
        div.dataset.id = String(this.id);

        const lewa = document.createElement("div");
        const prawa = document.createElement("div");

        const tekst = document.createElement("span");
        tekst.textContent = `${this.nazwa} | ${this.ilosc} szt. | ważny do: ${this.dataWaznosci}`;

        const plakietka = document.createElement("span");
        const obecnyStatus = this.status();

        if (obecnyStatus === "przeterminowany") {
            plakietka.className = "status badge bg-danger ms-2";
            plakietka.textContent = "przeterminowany";
        } else if (obecnyStatus === "konczy-sie") {
            plakietka.className = "status badge bg-warning text-dark ms-2";
            plakietka.textContent = "kończy się";
        } else {
            plakietka.className = "status badge bg-success ms-2";
            plakietka.textContent = "ważny";
        }

        lewa.appendChild(tekst);
        lewa.appendChild(plakietka);

        if (this.ilosc === 0) {
            const brakSpan = document.createElement("span");
            brakSpan.className = "badge bg-secondary ms-2";
            brakSpan.textContent = "Do kupienia";
            lewa.appendChild(brakSpan);
        }

        const dawkaBtn = document.createElement("button");
        dawkaBtn.type = "button";
        dawkaBtn.className = "dawka-btn btn btn-sm btn-outline-primary me-2";
        dawkaBtn.textContent = "Weź dawkę";
        dawkaBtn.dataset.id = String(this.id);
        dawkaBtn.disabled = this.ilosc === 0;

        const usunBtn = document.createElement("button");
        usunBtn.type = "button";
        usunBtn.className = "usun-btn btn btn-sm btn-outline-danger";
        usunBtn.textContent = "Usuń";
        usunBtn.dataset.id = String(this.id);

        prawa.appendChild(dawkaBtn);
        prawa.appendChild(usunBtn);

        div.appendChild(lewa);
        div.appendChild(prawa);


        return div;
    }
}
