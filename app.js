window.onload = () => {

    showCalendar();
    updateHome();

    document.getElementById("closeButton").onclick = () => {
        document.getElementById("shiftModal").style.display = "none";
    };
document.getElementById("saveButton").onclick = () => {

    const shifts = loadShifts();

    shifts[currentKey] = {
        start: document.getElementById("startTime").value,
        end: document.getElementById("endTime").value,
        break: Number(document.getElementById("breakTime").value)
    };

    saveShifts(shifts);

    document.getElementById("shiftModal").style.display = "none";

    showCalendar();
    updateHome();
};

document.getElementById("deleteButton").onclick = () => {

    const shifts = loadShifts();

    delete shifts[currentKey];

    saveShifts(shifts);

    document.getElementById("shiftModal").style.display = "none";

    showCalendar();
    updateHome();
};
};