function updateTimezone() {
    const timezone = document.getElementById("timezone");
    if (!timezone) { return };

    const date = new Date(1796320800 * 1000);
    let hours = date.getHours();
    if (hours < 10) {
        hours = "0" + hours;
    }
    let minutes = date.getMinutes();
    if (minutes < 10) {
        minutes = "0" + minutes;
    }
    timezone.textContent = `> My 12:00 PM (CST) is your ${hours}:${minutes}.`
}

function createNavbar() {
    const navbar = document.getElementById("navbar");
    if (!navbar) { return };

    const links = [
        ["home", "index.html"],
        ["interests", "interests.html"],
        ["dandy's world", [
            ["loadouts", "dandys-world/loadouts.html"]
        ]]
    ];
    for (let link of links) {
        if (typeof(link[1]) === "string") {
            const item = document.createElement("a");
            item.innerText = link[0];
            item.href = `/${link[1]}`;
            navbar.appendChild(document.createTextNode("\n"));
            navbar.appendChild(item);
        } else {
            const dropdown = document.createElement("div");
            dropdown.classList.add("dropdown-menu");
            navbar.appendChild(dropdown);

            const button = document.createElement("button");
            button.innerText = link[0];
            button.classList.add("dropdown-button");
            dropdown.appendChild(button);

            const content = document.createElement("div");
            content.classList.add("dropdown-content");
            dropdown.appendChild(content);

            for (let sublink of link[1]) {
                const subitem = document.createElement("a");
                subitem.innerText = sublink[0];
                subitem.href = `/${sublink[1]}`;
                content.appendChild(subitem);
                content.appendChild(document.createElement("br"));
            }
        }
    }

    navbar.appendChild(document.createTextNode("\n"));
}

updateTimezone();
createNavbar();
