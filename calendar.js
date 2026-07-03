function showCalendar() {

    const calendar = document.getElementById("calendar");
    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    const shifts = loadShifts();

    let html = `
    <div class="card">
        <h2>${month + 1}月のカレンダー</h2>
        <div class="calendar">
    `;

    const week = ["日","月","火","水","木","金","土"];

    week.forEach(day=>{
        html += `<div class="week">${day}</div>`;
    });

    for(let i=0;i<firstDay;i++){
        html += `<div></div>`;
    }

    for(let day=1;day<=lastDate;day++){

        const key = `${year}-${month+1}-${day}`;
        const saved = shifts[key] ? "saved" : "";

        html += `
            <button
                class="day ${saved}"
                onclick="openShiftModal('${key}')">
                ${day}
            </button>
        `;
    }

    html += `
        </div>
    </div>
    `;

    calendar.innerHTML = html;
}
let currentKey = "";

function openShiftModal(key){

    currentKey = key;

    const shifts = loadShifts();

    const shift = shifts[key] || {
        start:"",
        end:"",
        break:60
    };

    document.getElementById("selectedDate").textContent = key;
    document.getElementById("startTime").value = shift.start;
    document.getElementById("endTime").value = shift.end;
    document.getElementById("breakTime").value = shift.break;

    document.getElementById("shiftModal").style.display = "flex";
}