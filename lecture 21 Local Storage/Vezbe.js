1
localStorage.setItem("poruka", "Hello World");
console.log(localStorage.getItem("poruka"));

2
const poruka = localStorage.getItem("poruka");

document.getElementById("poruka").textContent = poruka;

3
const imeInput = document.getElementById("imeInput");
const sacuvajBtn = document.getElementById("sacuvajBtn");

sacuvajBtn.addEventListener("click", () => {
    localStorage.setItem("ime", imeInput.value);

    console.log(localStorage.getItem("ime"));
});

4
function obrisiIme() {
    localStorage.removeItem("ime");
}

obrisiIme();

5
localStorage.setItem("voce", JSON.stringify(["Jabuka", "Banana", "Kruska"]) );
console.log(localStorage.getItem("voce"));

6
const voce = JSON.parse(localStorage.getItem("voce"));

const lista = document.getElementById("listaVoca");

for (const voceItem of voce) {
    const li= document.createElement("li");
    li.textContent = voceItem;
    lista.appendChild(li);
}

7,8

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Obrisi";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);

            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTasks();
        });

        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const task = taskInput.value.trim();

    if (task !== "") {
        tasks.push(task);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        taskInput.value = "";

        showTasks();
    }
});

showTasks();

9
const deleteAll = document.getElementById("deleteAll");

deleteAll.addEventListener("click", () => {
    tasks = [];

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks();
})

10
const clickBtn = document.getElementById("clickBtn");
const clickCounter = document.getElementById("clickCounter");

let clicks = Number(localStorage.getItem("clicks")) || 0;

clickCounter.textContent = `Broj klikova: ${clicks}`;

clickBtn.addEventListener("click", () => {
    clicks++;

    localStorage.setItem("clicks", clicks);

    clickCounter.textContent = `Broj klikova: ${clicks}`;
});

const resetuj = document.getElementById("resetuj");

resetuj.addEventListener("click", () => {
    clicks = 0;

    localStorage.setItem("clicks", clicks);

    clickCounter.textContent = `Broj klikova: ${clicks}`;
});

11
const filmForm = document.getElementById("filmForm");
const titleInput = document.getElementById("titleInput");
const yearInput = document.getElementById("yearInput");
const filmList = document.getElementById("filmList");

let filmovi = [];

function  showFilms() {
    filmList.innerHTML = "";

    filmovi.forEach((film) => {
        const li = document.createElement("li");

        li.textContent = `${film.title} (${film.year})`;

        filmList.appendChild(li);
    });
}

filmForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const year = Number(yearInput.value);

    if (title !== "" && yearInput.value !== "") {
        const film = {
            title: title,
            year: year
        };

        filmovi.push(film);

        showFilms();

        filmForm.reset();
    }
});

console.log(filmovi);

12
const Filmovi = [
    { title: "Avatar", year: 2009 },
    { title: "Titanic", year: 1997 },
    { title: "Inception", year: 2010 },
    { title: "Joker", year: 2019 }
];

function  sortirajFilmove() {
    Filmovi.sort((a, b) => a.year - b.year);
}

Filmovi.sort((a, b) => a.year - b.year);

function prikaziFilmove() {
    const filmoviHolder = document.querySelector("#filmoviHolder");

    filmoviHolder.innerHTML = "";

    Filmovi.forEach(film => {
        const filmDiv = document.createElement("div");

        filmDiv.innerHTML = `
        <h3>${film.title}</h3>
        <p>${film.year}</p>
    `;

        filmoviHolder.append(filmDiv);
    });
}

sortirajFilmove();
prikaziFilmove();

13

const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");

function pretraziFilmove() {
    const searchValue = searchInput.value.toLowerCase();

    const filmoviHolder = document.querySelector("#filmoviHolder");

    filmoviHolder.innerHTML = "";

    for (let i = 0; i < Filmovi.length; i++) {

        if (Filmovi[i].title.toLowerCase().includes(searchValue)) {

            const filmDiv = document.createElement("div");

            filmDiv.innerHTML = `
                <h3>${Filmovi[i].title}</h3>
                <p>${Filmovi[i].year}</p>
            `;

            filmoviHolder.append(filmDiv);
        }
    }
}

searchBtn.addEventListener("click", pretraziFilmove);

14

function azurirajTask() {

    for (let i = 0; i <tasks.length; i++) {

        if (tasks[i] ==="task1") {
            tasks[i] = "task1 - zavrseno";
            break;
        }
    }

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks()
}

azurirajTask()

15

const zadaciBtn = document.querySelector("#zadaci");
const zadaciList = document.querySelector("#zadaciList");

const zadaciNiz = ["zadatak1", "zadatak2", "zadatak3-zavrsen"];



zadaciBtn.addEventListener("click", () => {
    zadaciList.innerHTML = "";

    for (let i = 0; i < zadaciNiz.length; i++) {

        const trenutniZadatak = zadaciNiz[i];
        const li = document.createElement("li");
        li.textContent = trenutniZadatak;
        zadaciList.appendChild(li);

        if (trenutniZadatak.includes("zavrsen")) {
                li.style.color = "red";
        }

    }

});

16

const korisnik = {
    name: "Petar",
    age: 25
};

const korisnikJSON = JSON.stringify(korisnik);

localStorage.setItem("korisnik", korisnikJSON);

const korisnikPodaci = localStorage.getItem("korisnik");

const korisnikObjekat = JSON.parse(korisnikPodaci);

const korisnikInfo = document.querySelector("#korisnikInfo");

korisnikInfo.textContent = `${korisnikObjekat.name}, ${korisnikObjekat.age}`;




17
const todoUl = document.querySelector("#todoList");

todoUl.innerHTML = "";

const todoList =[
    {title: "Nauciti HTML", done: true},
    {title: "Nauciti CSS", done: true},
    {title: "Nauciti JS", done: false},
];

const todoListJSON = JSON.stringify(todoList);

localStorage.setItem("todoList", todoListJSON);

const sacuvaniPodaci = localStorage.getItem("todoList");

const sacuvaniZadaci = JSON.parse(sacuvaniPodaci);

for (let i = 0; i < sacuvaniZadaci.length; i++) {

    const trenutniZadatak = sacuvaniZadaci[i];

    const li = document.createElement("li");
    li.textContent = trenutniZadatak.title;

    if (trenutniZadatak.done === true) {
        li.style.color = "green";
    }
    else  {
        li.style.color = "red";
    }

    todoUl.appendChild(li);

}

18

function prikaziNezavrseneZadatke () {
    todoUl.innerHTML = "";

    for (let i = 0; i < todoList.length; i++) {

        const trenutniZadatak = todoList[i];

        if (trenutniZadatak.done === false) {
            const li = document.createElement("li");
            li.textContent = trenutniZadatak.title;
            todoUl.appendChild(li);
        }
    }
}

prikaziNezavrseneZadatke();

19

const noviZadatak = document.querySelector("#noviZadatak");
const dodajZadatak = document.querySelector("#dodajZadatak");

dodajZadatak.addEventListener("click", () => {


    if (noviZadatak.value.trim() === "") {
        return;
    }

    const tekstZadatka = noviZadatak.value.trim();
    const noviObjekat = {
        title: tekstZadatka,
        done: false,
    }

    todoList.push(noviObjekat);
    prikaziNezavrseneZadatke();

    localStorage.setItem("todoList", JSON.stringify(todoList));

    noviZadatak.value = "";

});

20

function promenaZadataka(index) {
    const trenutniZadatak = todoList[index];
    trenutniZadatak.done = true;

    localStorage.setItem("todoList", JSON.stringify(todoList));

    prikaziNezavrseneZadatke();
}

promenaZadataka(2);

21

const obrisiPoslednji = document.querySelector("#obrisiPoslednji");

obrisiPoslednji.addEventListener("click", () => {

    const taskPodaci = localStorage.getItem("tasks");

    const taskNiz = JSON.parse(taskPodaci);

    if (taskNiz !== null) {
        taskNiz.pop();

        localStorage.setItem("tasks", JSON.stringify(taskNiz));
    }

});

22

const brojZadataka = document.querySelector("#brojZadataka");

function prikaziBrojZadataka() {
    brojZadataka.textContent = tasks.length;
}

prikaziBrojZadataka()

23

const sumaBrojeva = document.querySelector("#sumaBrojeva");

const brojevi = [1, 2, 3, 4, 5];

localStorage.setItem("brojevi", JSON.stringify(brojevi));

const brojeviPodaci = localStorage.getItem("brojevi");

const brojeviNiz = JSON.parse(brojeviPodaci);

let suma = 0;

for (let i = 0; i < brojeviNiz.length; i++) {

    suma += brojeviNiz[i];

}

sumaBrojeva.textContent = suma;

console.log(suma);

24

const parniBrojeviElement = document.querySelector("#parniBrojeviElement");

function prikaziParneBrojeve() {

    const parniBrojevi = [];

    for (let i = 0; i < brojeviNiz.length; ++i) {

        const trenutniBroj = brojeviNiz[i];

        if (trenutniBroj % 2 === 0) {
            parniBrojevi.push(trenutniBroj);

        }

    }
    console.log(parniBrojevi);
    parniBrojeviElement.textContent = parniBrojevi.join(", ");

}

prikaziParneBrojeve();

25

const dodajBroj = document.querySelector("#dodajBroj");
const listaBrojeva = document.querySelector("#listaBrojeva");

dodajBroj.addEventListener("click", () => {

    const noviBroj = Math.floor(Math.random() * 10) +1;

    brojeviNiz.push(noviBroj);
    console.log(brojeviNiz);

    listaBrojeva.textContent = brojeviNiz.join(", ");

})

26

const unosKnjigeForm = document.querySelector("#unosKnjigeForm");
const unosKnjigeTitle = document.querySelector("#unosKnjigeTitle");
const unosKnjigeAuthor = document.querySelector("#unosKnjigeAuthor");

const listaKnjiga = document.querySelector("#listaKnjiga");

const books = [];


unosKnjigeForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = unosKnjigeTitle.value.trim();
    const author = unosKnjigeAuthor.value.trim();

    if (title === "" || author === "") {
        return;
    }

    const novaKnjiga = {
        title: title,
        author: author,
    }
    books.push(novaKnjiga);
    console.log(books);

    sortirajKnjige();
    prikaziKnjige();


    console.log(books.map(knjiga => knjiga.author));

    unosKnjigeTitle.value = "";
    unosKnjigeAuthor.value = "";

});

27

function sortirajKnjige() {
    books.sort((a, b) => {
        return a.author.localeCompare(b.author, "sr", { sensitivity: "base" });

    })
}

function prikaziKnjige() {
    listaKnjiga.innerHTML = "";

    books.forEach((knjiga) => {
        const li = document.createElement("li");
        li.textContent = `${knjiga.title} - ${knjiga.author}`;
        listaKnjiga.appendChild(li);

    });

}

28

const obrisiKnjigu = document.querySelector("#obrisiKnjigu");
const obrisiKnjiguBtn = document.querySelector("#obrisiKnjiguBtn");

obrisiKnjiguBtn.addEventListener("click", () => {
    const naslov = obrisiKnjigu.value.trim();

    const indeks = books.findIndex(knjiga => knjiga.title === naslov);

    if (indeks > -1) {
        books.splice(indeks, 1);
    }

    obrisiKnjigu.value = "";

    prikaziKnjige();


});

29

const naslovZaIzmenu = document.querySelector("#naslovZaIzmenu");
const noviAutor = document.querySelector("#noviAutor");
const azuriranjeAutora = document.querySelector("#azuriranjeAutora");

azuriranjeAutora.addEventListener("click", () => {

    const naslov = naslovZaIzmenu.value.trim();

    const indeks = books.findIndex(knjiga => knjiga.title === naslov);

    if (indeks > -1) {
        books[indeks].author = noviAutor.value;
        prikaziKnjige();

    }

    else {
        alert("Knjiga nije pronadjena");
    }

    naslovZaIzmenu.value = "";
    noviAutor.value = "";

});

30

const prikaziSveKnjige = document.querySelector("#prikaziSveKnjige");
const sveKnjigeLista = document.querySelector("#sveKnjigeLista");

function prikaziSveKnjigeUDOM() {
    sveKnjigeLista.innerHTML = "";

    books.forEach((knjiga) => {
        const li = document.createElement("li");
        li.textContent = `${knjiga.title} - ${knjiga.author}`;
        sveKnjigeLista.appendChild(li);
    });

}

prikaziSveKnjige.addEventListener("click", () => {

    prikaziSveKnjigeUDOM();


});






