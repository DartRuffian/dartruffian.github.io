// Handles replacing placeholder img blocks with actual images

function populate_images() {
    const trinkets = document.getElementsByClassName("dw-trinket");
    for (let trinket of trinkets) {
        const index = 1;
        trinket.src = `../assets/dandys-world/trinkets/${trinket.classList[index]}.webp`
    }

    const toons = document.getElementsByClassName("dw-toon");
    for (let toon of toons) {
        const index = 1;
        toon.src = `../assets/dandys-world/toons/${toon.classList[index]}_render.webp`
    }
}

populate_images();
