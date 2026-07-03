const MAX_HOURS = 87;

function updateHome() {

    const shifts = loadShifts();

    let totalMinutes = 0;

    Object.values(shifts).forEach(shift => {

        if (!shift.start || !shift.end) return;

        const [sh, sm] = shift.start.split(":").map(Number);
        const [eh, em] = shift.end.split(":").map(Number);

        const breakTime = Number(shift.break || 0);

        totalMinutes += (eh * 60 + em) - (sh * 60 + sm) - breakTime;

    });

    const hours = totalMinutes / 60;

    document.querySelector(".big").textContent =
        (MAX_HOURS - hours).toFixed(1) + "時間";
}