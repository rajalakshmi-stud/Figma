
document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const selectedEvent = document.getElementById("event").value;

    document.getElementById("successMessage").innerHTML =
        "Thank you, " + name + "! Your registration for " +
        selectedEvent + " is successful.";

    document.getElementById("registrationForm").reset();
});
