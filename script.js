
let shifts = JSON.parse(localStorage.getItem("shifts")) || [];

const date = document.getElementById("date");
const time = document.getElementById("time");
const hours = document.getElementById("hours");
const wage = document.getElementById("wage");
const addBtn = document.getElementById("addBtn");
const shiftList = document.getElementById("shiftList");
const total = document.getElementById("total");

function saveData() {
    localStorage.setItem("shifts", JSON.stringify(shifts));
}

function showShifts() {
    shiftList.innerHTML = "";
    let money = 0;

    for (let i = 0; i < shifts.length; i++) {
        let shift = shifts[i];

        let li = document.createElement("li");
        li.textContent = shift.date + " / " + shift.time + " / " +
            shift.hours + "時間 / " +
            (shift.hours * shift.wage) + "円 ";

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "削除";

        deleteBtn.onclick = function() {
            if (confirm("削除しますか？")) {
                shifts.splice(i, 1);
                saveData();
                showShifts();
            }
        };

        li.appendChild(deleteBtn);
        shiftList.appendChild(li);

        money += shift.hours * shift.wage;
    }

    total.textContent = money.toLocaleString() + " 円";
}

addBtn.onclick = function() {
    if (date.value === "" || time.value === "" ||
        hours.value === "" || wage.value === "") {
        alert("すべて入力してください");
        return;
    }

    if (Number(hours.value) <= 0 || Number(wage.value) <= 0) {
        alert("時間と時給は1以上で入力してください");
        return;
    }

    let shift = {
        date: date.value,
        time: time.value,
        hours: Number(hours.value),
        wage: Number(wage.value)
    };

    shifts.push(shift);

    saveData();
    showShifts();

    date.value = "";
    time.value = "";
    hours.value = "";
    wage.value = "";
};

showShifts();
