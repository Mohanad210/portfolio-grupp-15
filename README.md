# Portfolio grupp 15 – Mr X

En digital portfolio för den påhittade webbutvecklaren Mr X. Den är byggd med HTML, egen CSS, JavaScript och PHP, och lagren hålls isär enligt *separation of concerns*.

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
| `css/base.css` | Färger, typsnitt och regler för hela sidan |
| `css/components.css` | Knappar, kort, tabell, tidslinje och formulär (BEM) |
| `css/layout.css` | Sidhuvud, meny, hero, kolumner och sidfot (BEM). Laddas sist |
| `js/script.js` | Menyn på mobilen, "Visa mer", kopiera e-post och teckenräknaren |
| `images/` | `profil.jpg` och `projekt1.jpg` |
| `fonts/` | Typsnittet Bricolage Grotesque och dess licens (SIL OFL 1.1) |

## Så är CSS:en byggd

- **BEM:** till exempel `project-card`, `project-card__title` och `project-card--featured`.
- **Flexbox:** sidhuvudet, menyn, knapparna på startsidan, korten och sidfoten.
- **Grid:** hero, kolumnerna (`split`) och rutnätet med kort (`card-grid`).
- **Mobile First:** grundreglerna gäller mobilen. Brytpunkten är 768 px.

## Arbetsfördelning

Vi delade upp filerna mellan oss, och var och en har gjort sina commits från sitt eget GitHub-konto.

| Person | GitHub-konto | Filer |
|---|---|---|
| Muhanad Mahad | Mohanad210 | `css/base.css`, `css/layout.css`, `index.html`, `kompetenser.html`, `projekt.html`, `fonts/`, bilderna |
| Yusuf Omar | yusuf1477-commits | `css/components.css`, `js/script.js`, `utbildning.html`, `referenser.html`, `kontakt.html`, `tack.php` |

Arbetet planerades på en Scrum-tavla i GitHub Projects med kolumnerna Todo, In Progress och Done.
