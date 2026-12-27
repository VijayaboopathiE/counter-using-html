let count = 0;


const countElement = document.getElementById("count");
const errorElement = document.getElementById("error");

const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
const clearButton = document.getElementById("clear");


function updateCounter() {
    countElement.innerHTML = count;

    errorElement.style.display = "none";

    if (count === 0) {
        clearButton.style.display = "none";
    } else {
        clearButton.style.display = "block";
    }
}


incrementButton.addEventListener("click", function () {
    count++;
    updateCounter();
});


decrementButton.addEventListener("click", function () {
    if (count === 0) {
        errorElement.style.display = "block";
    } else {
        count--;
        updateCounter();
    }
});


clearButton.addEventListener("click", function () {
    count = 0;
    updateCounter();
});

updateCounter();