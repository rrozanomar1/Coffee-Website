let filterButtons = document.querySelectorAll('.filter-button');
let drinkCards = document.querySelectorAll('.drink-card');
let menuToggle = document.querySelector('.menu-toggle');
let navLinks = document.querySelector('.nav-links');

for (let i = 0; i < filterButtons.length; i++) {
    let button = filterButtons[i];

    button.addEventListener('click', function () {
        let category = button.getAttribute('data-category');

        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove('active');
        }

        button.classList.add('active');

        for (let k = 0; k < drinkCards.length; k++) {
            let card = drinkCards[k];

            if (
                category === 'all' ||
                card.getAttribute('data-category') === category
            ) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        }
    });
}

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('show');

    if (navLinks.classList.contains('show')) {
        menuToggle.setAttribute('aria-expanded', 'true');
    } else {
        menuToggle.setAttribute('aria-expanded', 'false');
    }
});

let links = navLinks.querySelectorAll('a');

for (let n = 0; n < links.length; n++) {
    links[n].addEventListener('click', function () {
        navLinks.classList.remove('show');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
}