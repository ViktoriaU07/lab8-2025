console.log("=== ЧАСТИНА 1: Класичний Підхід (Функції-Конструктори) ===");

const Book = function(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
};

Book.prototype.getSummary = function() {

    return `Книга "${this.title}" написана ${this.author} у ${this.year} році.`;
};

const book1 = new Book("Кобзар", "Т. Шевченко", 1840);
const book2 = new Book("1984", "Дж. Орвелл", 1949);

console.log(book1.getSummary());
console.log(book2.getSummary());


console.log("чи посилається book1 на Book.prototype?", Object.getPrototypeOf(book1) === Book.prototype);


Array.prototype.getLastElement = function() {

    return this[this.length - 1];
};

const numbers = [10, 20, 30, 40, 50];
console.log("останній елемент масиву:", numbers.getLastElement());


console.log("\n=== ЧАСТИНА 2: Сучасний Підхід (ES6 Class Syntax) ===");

class Publication {

    static type = 'General Publication';

    constructor(title, year) {
        this.title = title;
        this.year = year;
    }

    static isRecent(publicationYear) {
        return publicationYear > 2020;
    }
}

console.log("тип:", Publication.type);
console.log("чи свіжа публікація (2022)?", Publication.isRecent(2022));


class Magazine extends Publication {

    #isDigital; 

    constructor(title, year, issue) {
        super(title, year);
        this.issue = issue;
        this.#isDigital = false;
    }

    get digitalStatus() {
        return this.#isDigital;
    }

    set setDigital(value) {
        if (typeof value === 'boolean') {
            this.#isDigital = value;
        } else {
            console.error("Помилка: очікується boolean");
        }
    }

    getYearInfo() {
        return `Рік: ${this.year}`;
    }
}

class Newspaper extends Magazine {

    getYearInfo() {

        return super.getYearInfo() + " (видається щоденно).";
    }
}

const myNewspaper = new Newspaper("New York Times", 2023, 155);

myNewspaper.setDigital = true;

console.log(myNewspaper.getYearInfo());

console.log("Digital Status (getter):", myNewspaper.digitalStatus);


console.log("\n=== ЧАСТИНА 3: Прототипний Ланцюжок та Перевірки ===");

const objA = new Publication("Science Journal", 2021);
const objB = new Magazine("Vogue", 2023, 5);

console.log("objA instanceof Publication?", objA instanceof Publication);
console.log("objB instanceof Magazine?", objB instanceof Magazine);
console.log("objB instanceof Publication?", objB instanceof Publication);