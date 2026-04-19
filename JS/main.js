

let quotes = [
    {
        text: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart",
        author: "Helen Keller"
    },
    {
        text: "The best and most beautiful things in the world cannot be seen or even touched",
        author: "alzahra"
    },
    {
        text: "The best and most beautiful things in the world cannot be seen",
        author: "mosa"
    },
    {
        text: "The best and most beautiful things ",
        author: "noor"
    }
];


const btn = document.getElementById('button');
const textDisplay = document.getElementById('quote-text');
const authorDisplay = document.getElementById('author');

btn.addEventListener('click', function () {


    let randomIndex = Math.floor(Math.random() * quotes.length);
    textDisplay.textContent = `"${quotes[randomIndex].text}"`;
    authorDisplay.textContent = `~ ${quotes[randomIndex].author} ~`;
});