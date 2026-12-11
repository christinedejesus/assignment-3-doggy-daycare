

let costPerDay = 35;
let dayCounter = 0;

const monday = document.getElementById("monday");
const tuesday = document.getElementById("tuesday");
const wednesday = document.getElementById("wednesday");
const thursday = document.getElementById("thursday");
const friday = document.getElementById("friday");

const fullButton = document.getElementById("full");
const halfButton = document.getElementById("half");
const clearButton = document.getElementById("clear-button");
const calculatedCost = document.getElementById("calculated-cost");




function selectDay(dayElement) {
    if (!dayElement.classList.contains("clicked")) {
        dayElement.classList.add("clicked");
        dayCounter++;
        calculate();
    }
}

monday.addEventListener("click", function () {
    selectDay(monday);
});
tuesday.addEventListener("click", function () {
    selectDay(tuesday);
});
wednesday.addEventListener("click", function () {
    selectDay(wednesday);
});
thursday.addEventListener("click", function () {
    selectDay(thursday);
});
friday.addEventListener("click", function () {
    selectDay(friday);
});



clearButton.addEventListener("click", function () {
    monday.classList.remove("clicked");
    tuesday.classList.remove("clicked");
    wednesday.classList.remove("clicked");
    thursday.classList.remove("clicked");
    friday.classList.remove("clicked");

    dayCounter = 0;
    calculate();
});



halfButton.addEventListener("click", function () {
    costPerDay = 20;
    halfButton.classList.add("clicked");
    fullButton.classList.remove("clicked");
    calculate();
});

fullButton.addEventListener("click", function () {
    costPerDay = 35;
    fullButton.classList.add("clicked");
    halfButton.classList.remove("clicked");
    calculate();
});




function calculate() {
    calculatedCost.innerHTML = costPerDay * dayCounter;
}
