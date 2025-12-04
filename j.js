document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let errors = [];

    if (name === "") errors.push("Name cannot be empty");
    if (email === "" || !email.includes("@")) errors.push("Enter a valid email");
    if (subject === "") errors.push("Subject cannot be empty");
    if (message.length < 10) errors.push("Message must be at least 10 characters");

    if (errors.length > 0) {
        alert("Fix the following:\n\n- " + errors.join("\n- "));
        return;
    }

    alert("Thank you! Your message has been submitted.");
    document.getElementById("contactForm").reset();
});
