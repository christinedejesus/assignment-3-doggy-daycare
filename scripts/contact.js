
const submitButton = document.getElementById("submit-button");
const contactPage = document.getElementById("contact-page");

submitButton.addEventListener("click", function (event) {
    event.preventDefault();
    contactPage.innerHTML = "<p style='font-size: 24px;'>Thank you for your message!</p>";
});