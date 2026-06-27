const form = document.getElementById("adoptionForm");

if (form) {
form.addEventListener("submit", function(event) {

event.preventDefault();

alert("🎉 Thank you! Your adoption request has been submitted successfully.");

form.reset();

});
}
