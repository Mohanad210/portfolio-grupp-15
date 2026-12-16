// JavaScript för portfolion. Varje knapp hittas via sin krok (data-js-action).

// toggle-menu – visa eller dölj menyn på mobilen (alla sidor)
// Menyn är öppen i HTML, så att den fungerar även utan JavaScript.
const menuButton = document.querySelector('[data-js-action="toggle-menu"]');
const menuList = document.querySelector('[data-js-target="nav-list"]');

function toggleMenu() {
    const isClosed = menuList.classList.toggle('main-nav__list--closed');
    menuButton.setAttribute('aria-expanded', String(!isClosed));
}

toggleMenu(); // stäng menyn när sidan laddas
menuButton.addEventListener('click', toggleMenu);

// copy-email – kopiera e-postadressen (sidfoten)
const copyButton = document.querySelector('[data-js-action="copy-email"]');
const copyStatus = document.querySelector('[data-js-target="copy-status"]');

copyButton.addEventListener('click', async () => {
    const email = copyButton.dataset.email;
    try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = 'E-postadressen är kopierad.';
    } catch {
        copyStatus.textContent = 'Det gick inte att kopiera. Adressen är ' + email;
    }
});

// toggle-details – visa eller dölj mer om ett projekt (projekt.html)
document.querySelectorAll('[data-js-action="toggle-details"]').forEach((button) => {
    button.addEventListener('click', () => {
        const details = document.getElementById(button.getAttribute('aria-controls'));
        details.hidden = !details.hidden;
        button.setAttribute('aria-expanded', String(!details.hidden));
    });
});

// count-characters – räkna tecken i meddelandet (kontakt.html)
const messageField = document.querySelector('[data-js-action="count-characters"]');
const counter = document.querySelector('[data-js-target="char-count"]');

if (messageField) {
    messageField.addEventListener('input', () => {
        counter.textContent = `${messageField.value.length} av ${messageField.dataset.maxLength} tecken`;
    });
}
