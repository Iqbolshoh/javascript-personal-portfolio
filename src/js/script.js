(function () {
    emailjs.init("7L36WTC-cbuJJaVDq");
})();

const contactForm = document.getElementById('contact-form');
const submitButton = document.getElementById('submit');
const statusText = document.getElementById('contact-status');

function showStatus(text, type) {
    statusText.textContent = text;
    statusText.className = 'contact__status contact__status--' + type;
}

// The browser validates the required fields before this "submit" event fires.
contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim(),
        email = document.getElementById('email').value.trim(),
        message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        showStatus('Please fill in all fields.', 'error');
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    showStatus('', 'info');

    emailjs.send("service_jiprdt", "template_uvfhdfe", {
        to_name: "Iqbolshoh",
        message: message,
        email_id: email,
        from_name: name,
    }).then(function () {
        contactForm.reset();
        showStatus('Thank you! Your message has been sent.', 'success');
    }, function () {
        showStatus('Sorry, the message could not be sent. Please email me directly.', 'error');
    }).finally(function () {
        submitButton.disabled = false;
        submitButton.textContent = 'Send Message';
    });
});
