function loadShifts() {
    return JSON.parse(localStorage.getItem("shifts")) || {};
}

function saveShifts(shifts) {
    localStorage.setItem("shifts", JSON.stringify(shifts));
}