const hero = document.querySelector(".hero-trigger");
const desktopScreen = window.matchMedia("(min-width: 1100px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let heroIsAnimating = false;

function wait(milliseconds) {
    return new Promise(resolve => window.setTimeout(resolve, milliseconds));
}
// Ventefunktion til animationernes pauser.

async function animateHero() {
    if (!hero || heroIsAnimating || reducedMotion.matches) {
        return;
    }

    heroIsAnimating = true;
    hero.dataset.phase = "tear";
    await wait(110);

    hero.dataset.phase = "gone";
    await wait(160);

    const nextPosition = Number(hero.dataset.position) % 4 + 1;
    hero.dataset.position = String(nextPosition);
    hero.dataset.phase = "rebuild";
    await wait(40);

    hero.dataset.phase = "idle";
    await wait(220);
    heroIsAnimating = false;
}
// Animationen flytter og skifter farve på forsidens tekst.

if (hero) {
    hero.addEventListener("pointerenter", async event => {
        if (desktopScreen.matches && event.pointerType !== "touch") {
            await animateHero();
        }
    });

    hero.addEventListener("click", async event => {
        if (!desktopScreen.matches || event.pointerType === "touch" || event.detail === 0) {
            await animateHero();
        }
    });
}
// Tekstanimationen starter ved hover, klik eller tastatur.

document.querySelectorAll(".social-link").forEach(link => {
    link.addEventListener("click", async event => {
        if (desktopScreen.matches || reducedMotion.matches ||
            event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }

        event.preventDefault();
        if (link.classList.contains("is-animating")) {
            return;
        }

        link.classList.add("is-animating");
        await wait(360);
        link.classList.remove("is-animating");
        window.location.assign(link.href);
    });
});
// De sociale ikoner animeres på mobil, før linket åbnes.

