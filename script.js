let btn = document.querySelector('button')
let main = document.querySelector('main')

const apiUrl = 'https://catfact.ninja/fact';

function getFact() {
    fetch(apiUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        catFact = data.fact
        console.log(data.fact);
    })
    .catch(error => {
        console.error('Error:', error);
    });
}

let catFact;
getFact();


btn.addEventListener('click', function () {
    let x = Math.random() * 100;
    let y = Math.random() * 100;
    let rot = Math.random() * 360;
    let scl = Math.random() * 3;

    getFact();

    let h1 = document.createElement('h1')
    h1.innerHTML = catFact;
    h1.style.position = 'absolute'

    h1.style.left = x + '%'
    h1.style.top = y + '%'
    h1.style.rotate = rot + 'deg'
    h1.style.scale = scl

    main.appendChild(h1)
})