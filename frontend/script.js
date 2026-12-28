
// Contact Form Submission

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const contactData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    if (!contactData.name || !contactData.email || !contactData.message) {
        formStatus.textContent = "Please fill all fields.";
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Something went wrong.");
        }

        formStatus.textContent = "Thank you! Your message has been sent.";
        contactForm.reset();

    } catch (error) {
        formStatus.textContent =
            "Unable to send message. Please try again later.";
        console.error(error);
    }
});


// Smooth Navigation

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function () {
        document.querySelectorAll('.nav-links a').forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});


// Welcome Message

console.log("Welcome to Nivetha R's Portfolio!");
console.log("Portfolio website loaded successfully.");
