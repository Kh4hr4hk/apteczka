/**
 * Plik: models/Lek.ts
 * Opis: Model pojedynczego leku w apteczce
 * Etap: 2
 */

class Lek {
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

    render(): HTMLElement {
         const div = document.createElement("div");
        div.className = "lek list-group-item";
        div.textContent = `${this.nazwa}. Ilość: ${this.ilosc} szt. Data ważności: ${this.dataWaznosci}`;
        return div;
    }
}
export default Lek;