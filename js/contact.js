const form = document.getElementById("contactForm");

const rules = {
    name: {
        regex: /^[A-Za-zÇçËë\s]{3,50}$/,
        message: "Name must have 3-50 letters."
    },
    email: {
        regex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
        message: "Enter a valid email."
    },
    subject: {
        regex: /^.+$/,
        message: "Please select a subject."
    },
    message: {
        regex: /^[\s\S]{10,500}$/,
        message: "Message must have 10-500 characters."
    }
};

function checkField(id) {
    const input = document.getElementById(id);
    const error = input.parentElement.querySelector(".error");
    const valid = rules[id].regex.test(input.value.trim());

    input.classList.toggle("invalid", !valid);
    error.textContent = valid ? "" : rules[id].message;

    return valid;
}

Object.keys(rules).forEach(id => {
    document.getElementById(id).addEventListener("blur", () => checkField(id));
});

form.addEventListener("submit", event => {
    event.preventDefault();

    const results = Object.keys(rules).map(checkField);
    const success = document.getElementById("success");

    if (results.every(Boolean)) {
        success.textContent = "Thank you! Your message was sent.";
        form.reset();
    } else {
        success.textContent = "";
    }
});