let position = 0;
let direction = 1;
let started = false;

function startAnimation() {
    if (started === true) {
        return;
    }

    started = true;

    let note = document.getElementById("musicNote");

    setInterval(function () {
        position = position + direction * 5;

        if (position > 150) {
            direction = -1;
        }

        if (position < -150) {
            direction = 1;
        }

        note.style.left = position + "px";
    }, 30);
}