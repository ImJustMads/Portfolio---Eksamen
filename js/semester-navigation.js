const semesterNavigation = document.querySelector(".semester-navigation");
const semesterMenu = document.querySelector("#semester-menu");
const semesterToggle = document.querySelector(".semester-navigation-toggle");
// Finder kun den nye semestersides desktopmenu og dens pileknap.

if (semesterNavigation && semesterMenu && semesterToggle) {
    const semesterScreen = window.matchMedia("(min-width: 1100px)");
    const toggleLabel = semesterToggle.querySelector(".visually-hidden");
    let autoCloseTimer;
    // Bruger det samme breakpoint som CSS og gemmer timeren, så brugerens handlinger kan afbryde den.

    function setSemesterMenu(isOpen, isArrival = false) {
        window.clearTimeout(autoCloseTimer);
        if (!isOpen && semesterScreen.matches && semesterMenu.contains(document.activeElement)) {
            semesterToggle.focus();
        }
        // Flytter fokus tilbage til pileknappen, hvis et fokuseret menupunkt bliver skjult.

        semesterNavigation.classList.toggle("is-arriving", isArrival);
        semesterNavigation.classList.toggle("is-collapsed", !isOpen);
        semesterToggle.setAttribute("aria-expanded", String(isOpen));
        semesterMenu.inert = !isOpen;
        toggleLabel.textContent = isOpen ? "Luk navigationen" : "Åbn navigationen";
        // CSS flytter panelet. inert udelukker lukkede links fra tryk, tastatur og skærmlæsere.
    }
    // Opdaterer menuens synlige tilstand og tilgængelige tilstand samlet.

    function startSemesterNavigation() {
        setSemesterMenu(semesterScreen.matches);
        if (semesterScreen.matches) {
            autoCloseTimer = window.setTimeout(() => setSemesterMenu(false, true), 2000);
        }
        // Desktop starter åbent i to sekunder; mobil holder det separate desktop-panel lukket.
    }
    // Tilpasser tilstanden både ved sidens start og ved skift mellem mobil og desktop.

    semesterToggle.addEventListener("click", () => {
        setSemesterMenu(semesterMenu.inert);
    });
    // Et almindeligt button-element giver også Enter og mellemrum deres indbyggede klikfunktion.

    semesterMenu.addEventListener("pointerdown", () => window.clearTimeout(autoCloseTimer));
    semesterMenu.addEventListener("focusin", () => window.clearTimeout(autoCloseTimer));
    // Afbryder den første automatiske lukning, hvis brugeren allerede betjener menuen.

    semesterNavigation.addEventListener("keydown", event => {
        if (event.key === "Escape" && semesterScreen.matches && !semesterMenu.inert) {
            setSemesterMenu(false);
            semesterToggle.focus();
        }
    });
    // Escape lukker en åben desktopmenu og placerer fokus på den synlige pileknap.

    semesterScreen.addEventListener("change", startSemesterNavigation);
    startSemesterNavigation();
    // Starter forløbet og holder tilstanden korrekt, når vinduet passerer 1100 px.
}
// Siden bruger sin egen fil, så forsidens allerede godkendte JavaScript ikke ændres.

