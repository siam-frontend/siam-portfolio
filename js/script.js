

const menuToggler = document.getElementById("menuToggler");
const navMenu = document.getElementById("navMenu");

menuToggler.addEventListener("click", () => {

    menuToggler.classList.toggle("active");
    navMenu.classList.toggle("show");

    const isOpen = menuToggler.classList.contains("active");

    menuToggler.setAttribute("aria-expanded", isOpen);

});

// menu 
document.querySelectorAll(".nav-menu .nav-link").forEach(link => {

    link.addEventListener("click", () => {

        menuToggler.classList.remove("active");
        navMenu.classList.remove("show");

        menuToggler.setAttribute("aria-expanded", "false");

    });

});


const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } else {
            entry.target.classList.remove("active");
        }
    });
}, {
    threshold: 0,
    rootMargin: "0px 0px -80px 0px"
});

reveals.forEach((element) => {
    observer.observe(element);
});


// E-mail copy 

let toastTimer;

function showCopyToast() {
    const toast = document.getElementById("copyToast");

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

function copyEmail() {
    const email = document.getElementById("myEmail").innerText.trim();

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email)
            .then(showCopyToast)
            .catch(() => fallbackCopy(email));
    } else {
        fallbackCopy(email);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;

    document.body.appendChild(textarea);
    textarea.select();

    try {
        if (document.execCommand("copy")) {
            showCopyToast();
        }
    } catch (error) {
        console.error("Copy failed:", error);
    }

    document.body.removeChild(textarea);
}



// const contactForm = document.getElementById("contactForm");

// if (contactForm) {
//     contactForm.addEventListener("submit", async function (e) {
//         e.preventDefault();

//         const button = contactForm.querySelector(".send-btn");
//         const originalText = button.innerHTML;

//         button.disabled = true;
//         button.innerHTML = "Sending...";

//         const formData = {
//             name: contactForm.elements["name"].value.trim(),
//             email: contactForm.elements["email"].value.trim(),
//             subject: contactForm.elements["subject"].value.trim(),
//             message: contactForm.elements["message"].value.trim()
//         };

//         try {
//             const response = await fetch(
//                 "http://localhost:5000/send-message",
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json"
//                     },
//                     body: JSON.stringify(formData)
//                 }
//             );

//             const result = await response.json();

//             if (!response.ok) {
//                 throw new Error(result.message || "Message failed!");
//             }

//             alert("Message sent successfully! ✓");
//             contactForm.reset();

//         } catch (error) {
//             console.error(error);
//             alert("Message could not be sent. Please try again.");
//         } finally {
//             button.disabled = false;
//             button.innerHTML = originalText;
//         }
//     });
// }



const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const button = contactForm.querySelector(".send-btn");
        const status = document.getElementById("form-status");
        const originalText = button.innerHTML;

        button.disabled = true;
        button.innerHTML = "Sending...";

        const formData = {
            name: contactForm.elements["name"].value.trim(),
            email: contactForm.elements["email"].value.trim(),
            subject: contactForm.elements["subject"].value.trim(),
            message: contactForm.elements["message"].value.trim()
        };

        try {
            const response = await fetch(
                "https://siam-creative-backend.onrender.com/send-message",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            const successPopup = document.getElementById("successPopup");
            successPopup.classList.add("active");
            contactForm.reset();

        } catch (error) {
            console.error(error);

            status.textContent = error.message || "Message could not be sent!";
            status.style.color = "#ef4444";

        } finally {
            button.disabled = false;
            button.innerHTML = originalText;
        }
    });
}

const successPopup = document.getElementById("successPopup");
const successClose = document.getElementById("successClose");

successClose.addEventListener("click", () => {
    successPopup.classList.remove("active");
});