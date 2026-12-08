/**
 * Plik: models/Lek.ts
 * Opis: Model pojedynczego leku w apteczce
 * Etap: 2
 */
class Lek {
    id;
    nazwa;
    ilosc;
    dataWaznosci;
    constructor(id, nazwa, ilosc, dataWaznosci) {
        this.id = id;
        this.nazwa = nazwa;
        this.ilosc = ilosc;
        this.dataWaznosci = dataWaznosci;
    }
    render() {
        const div = document.createElement("div");
        div.className = "lek list-group-item";
        div.textContent = `${this.nazwa}. Ilość: ${this.ilosc} szt. Data ważności: ${this.dataWaznosci}`;
        return div;
    }
}
export default Lek;
