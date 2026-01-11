const progress = document.getElementById("line");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const num = document.querySelectorAll(".num");

let currentActive = 1;

next.addEventListener("click", () => {
    currentActive++;
    if (currentActive > num.length) {
        currentActive = num.length;
    }
    update();
});

prev.addEventListener("click", () => {
    currentActive--;
    if (currentActive < 1) {
        currentActive = 1;
    }
    update();
});

function update() {
    for (let i = 0; i < num.length; i++) {
        num[i].classList.toggle("active", i < currentActive);
    }
    const actives = document.querySelectorAll(".active");
    progress.style.width =
        ((actives.length - 1) / (num.length - 1)) * 100 + "%";

    if (currentActive === 1) {
        prev.disabled = true;
    } else if (currentActive === num.length) {
        next.disabled = true;
    } else {
        prev.disabled = false;
        next.disabled = false;
    }
}

update();
