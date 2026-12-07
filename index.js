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

    const list = document.createElement("ol");
    navbar.appendChild(list);

    const links = [
        ["home", "index.html"],
        ["interests", "interests.html"]
    ];
    for (let link of links) {
        const item = document.createElement("li");
        item.classList.add("navitem");
        const anchor = document.createElement("a");
        anchor.innerText = link[0];
        anchor.href = link[1];
        list.appendChild(document.createTextNode("\n"));
        item.appendChild(anchor);
        list.appendChild(item);
    }
}

updateTimezone();
createNavbar();
