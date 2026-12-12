const hero = document.querySelector(".hero-trigger");
const desktopScreen = window.matchMedia("(min-width: 1100px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let heroIsAnimating = false;
// Finder typografiknappen og holder styr på skærmstørrelse, bevægelsesønske og et igangværende forløb.

function wait(milliseconds) {
    return new Promise(resolve => window.setTimeout(resolve, milliseconds));
}
// Gør det muligt at vente på de korte tidsrum, som er aflæst fra Figma.

async function animateHero() {
    if (!hero || heroIsAnimating || reducedMotion.matches) {
        return;
    }
    // Undgår overlappende forløb og respekterer brugerens ønske om reduceret bevægelse.

    heroIsAnimating = true;
    hero.dataset.phase = "tear";
    await wait(110);
    // Figma bruger 70 ms til Tear-overgangen og derefter en pause på 40 ms.

    hero.dataset.phase = "gone";
    await wait(160);
    // Figma bruger 140 ms til udtoning og derefter en pause på 20 ms.

    const nextPosition = Number(hero.dataset.position) % 4 + 1;
    hero.dataset.position = String(nextPosition);
    hero.dataset.phase = "rebuild";
    await wait(40);
    // Skifter øjeblikkeligt til næste af de fire positioner og venter 40 ms før genopbygningen.

    hero.dataset.phase = "idle";
    await wait(220);
    heroIsAnimating = false;
    // CSS samler bogstaverne over 220 ms. Derefter kan brugeren starte næste forløb.
}
// JavaScript styrer rækkefølge og position; CSS indeholder udseende, farver og bogstavbevægelser.

if (hero) {
    hero.addEventListener("pointerenter", async event => {
        if (desktopScreen.matches && event.pointerType !== "touch") {
            await animateHero();
        }
    });
    // Starter ved hover på desktop, men undgår at behandle et tryk som et ekstra hover-forløb.

    hero.addEventListener("click", async event => {
        if (!desktopScreen.matches || event.pointerType === "touch" || event.detail === 0) {
            await animateHero();
        }
    });
    // Starter ved tryk på mobil, touch på desktop samt Enter eller mellemrum på knappen.
}
// Knappen forbliver almindelig HTML med indbygget tastaturbetjening.

document.querySelectorAll(".social-link").forEach(link => {
    link.addEventListener("click", async event => {
        if (desktopScreen.matches || reducedMotion.matches ||
            event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }
        // Desktop, reduceret bevægelse og tastaturgenveje følger linket på browserens normale måde.

        event.preventDefault();
        if (link.classList.contains("is-animating")) {
            return;
        }
        // Venter med navigationen på mobil og undgår flere samtidige tryk på samme ikon.

        link.classList.add("is-animating");
        await wait(360);
        link.classList.remove("is-animating");
        window.location.assign(link.href);
        // Afspiller Figma-forløbets 90 + 90 + 180 ms og følger derefter LinkedIn- eller mail-linket.
    });
});
// Kun mobilikonernes trykeffekt bruger JavaScript. Menuerne og desktop-hover fungerer med HTML og CSS.

