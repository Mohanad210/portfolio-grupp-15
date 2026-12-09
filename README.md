# Portfolio grupp 15 – Mr X

En digital portfolio för den påhittade webbutvecklaren Mr X. Den är byggd med HTML, CSS, JavaScript-krokar och PHP, och lagren hålls isär enligt *separation of concerns*.

Kurs: GIK32J, Högskolan Dalarna
Gruppmedlemmar: Muhanad Mahad och Yusuf Omar

## Länkar

- Portfolion på kursens webbserver: https://h26muhmo-php.edudev.du.se/portfolio-grupp-15/index.html
- GitHub-repot: https://github.com/Mohanad210/portfolio-grupp-15

## Sidor och filer

| Fil | Innehåll |
|---|---|
| `index.html` | Om mig, med profilbild |
| `kompetenser.html` | Tekniska kompetenser i en tabell och personliga egenskaper |
| `projekt.html` | Två projekt, varje projekt i ett eget `<article>` |
| `utbildning.html` | Utbildning och arbetslivserfarenhet |
| `referenser.html` | Två omdömen |
| `kontakt.html` | Kontaktlänkar och ett formulär som skickas med POST |
| `tack.php` | Tar emot formuläret med `$_POST` och skriver ut svaret med `htmlspecialchars()` |
| `css/style.css` | Alla CSS-klasser, namngivna enligt BEM |
| `js/script.js` | Beskriver JS-krokarna (`data-js-action`, `data-*` och `data-js-target`) |
| `images/` | `profil.jpg` och `projekt1.jpg` |

## Arbetsfördelning

Vi delade upp filerna mellan oss, och var och en har gjort sina commits från sitt eget GitHub-konto.

| Person | GitHub-konto | Filer |
|---|---|---|
| Muhanad Mahad | Mohanad210 | `index.html`, `kompetenser.html`, `projekt.html`, `css/style.css`, bilderna |
| Yusuf Omar | yusuf1477-commits | `utbildning.html`, `referenser.html`, `kontakt.html`, `tack.php`, `js/script.js` |

Arbetet planerades på en Scrum-tavla i GitHub Projects med kolumnerna Todo, In Progress och Done.

## Tester

- W3C-validering av alla sex HTML-sidor och av svaret från `tack.php`: inga fel.
- Lighthouse, Accessibility och SEO, på alla sex sidor: 100/100.
- Sökning efter `onclick` och `style=` i alla filer: 0 träffar.
- Sidan går att använda med tangentbordet (Tab), och den går att förstå utan CSS.
