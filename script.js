const cardContainer = document.querySelector('#card-container');

const myLibraryList = [new Book('the accidental empire', 'robert x. cringley', 498, 'not yet read'), new Book('33 ways of developing kushoo', 'brother x. y.', 95, 'has been read')];

// --- Book Object Constructor ---
function Book(name, author, pages, read){
    this.name = name,
    this.author = author,
    this.pages = pages,
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(name, author, pages, read){
    myLibraryList.push(new Book(name, author, pages, read));
}

// --- Display all book ---

function displayBook(){
    cardContainer.innerHTML = '';
    myLibraryList.forEach((book) => {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
                <p class="book-name">${book.name.toUpperCase()}</p>
                <p class="author">${book.author.toUpperCase()}</p>
                <p class="pages"><span>${book.pages}</span> pages</p>
                <p class="read-status">${book.read.toUpperCase()}</p>
                <div class="delete-icon-container">
                    <input type="checkbox" name="confirm" class="confirm" data-id="${book.id}" required>
                    <svg data-id="${book.id}" class="delete-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>delete</title><path data-id="${book.id}" class="delete-icon" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" /></svg>
                </div>
        `

        cardContainer.appendChild(card);
    })
}

displayBook();


// --- FORM SECTION ---

const newBookbtn = document.querySelector(`#add-new-book-btn`);
const formContainer = document.querySelector("#form-container");
const cancelBtn = document.querySelector('#cancel-btn');
const form = document.querySelector('#form');

newBookbtn.addEventListener('click', () => {
    formContainer.style.display = 'flex';
    newBookbtn.style.display = 'none';
})

cancelBtn.addEventListener('click', () => {
    formContainer.style.display = 'none';
    newBookbtn.style.display = 'flex';
})

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value;
    const author = form.author.value;
    const pages = form.pages.value;
    const readStatus = form.read.value;

    if (name && author && pages && readStatus){
        addBookToLibrary(name, author, pages, readStatus);
        form.reset();
        displayBook();
        formContainer.style.display = 'none';
        newBookbtn.style.display = 'flex';
    }

})

// ---REMOVE BOOK FROM LIBRARY ---

cardContainer.addEventListener('click', (event) => {
    const target = event.target;
    const deleteCheckbox = document.querySelectorAll('.confirm');
    if (target.classList.contains('delete-icon')) {
        const bookId = target.getAttribute('data-id');
        const index = myLibraryList.findIndex(book => book.id === bookId);

        deleteCheckbox.forEach((confirm) => {
            let confirmId = confirm.getAttribute('data-id');
            if (confirm.checked && index !== -1 && confirmId === bookId){
                myLibraryList.splice(index, 1);
                displayBook();
            }
        })
    }
});