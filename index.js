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

updateTimezone();
