const semesterNavigation = document.querySelector(".semester-navigation");
const semesterMenu = document.querySelector("#semester-menu");
const semesterToggle = document.querySelector(".semester-navigation-toggle");

if (semesterNavigation && semesterMenu && semesterToggle) {
    const semesterScreen = window.matchMedia("(min-width: 1100px)");
    const toggleLabel = semesterToggle.querySelector(".visually-hidden");
    let autoCloseTimer;

    function setSemesterMenu(isOpen, isArrival = false) {
        window.clearTimeout(autoCloseTimer);
        if (!isOpen && semesterScreen.matches && semesterMenu.contains(document.activeElement)) {
            semesterToggle.focus();
        }

        semesterNavigation.classList.toggle("is-arriving", isArrival);
        semesterNavigation.classList.toggle("is-collapsed", !isOpen);
        semesterToggle.setAttribute("aria-expanded", String(isOpen));
        semesterMenu.inert = !isOpen;
        toggleLabel.textContent = isOpen ? "Luk navigationen" : "Åbn navigationen";
    }
    // Åbner eller lukker desktopmenuen og opdaterer dens tilstand.

    function startSemesterNavigation() {
        setSemesterMenu(semesterScreen.matches);
        if (semesterScreen.matches) {
            autoCloseTimer = window.setTimeout(() => setSemesterMenu(false, true), 2000);
        }
    }
    // Starter desktopmenuen åbent og lukker den automatisk efter to sekunder.

    semesterToggle.addEventListener("click", () => {
        setSemesterMenu(semesterMenu.inert);
    });

    semesterMenu.addEventListener("pointerdown", () => window.clearTimeout(autoCloseTimer));
    semesterMenu.addEventListener("focusin", () => window.clearTimeout(autoCloseTimer));

    semesterNavigation.addEventListener("keydown", event => {
        if (event.key === "Escape" && semesterScreen.matches && !semesterMenu.inert) {
            setSemesterMenu(false);
            semesterToggle.focus();
        }
    });

    semesterScreen.addEventListener("change", startSemesterNavigation);
    startSemesterNavigation();
}
// Desktopnavigationen betjenes med pileknappen og tastaturet.

