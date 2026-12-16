// Contact: Checks the contact form and counts characters

const contactForm = document.getElementById("contact-form");
const message = document.getElementById("c-message");
const contactResult = document.getElementById("contact-result");

// Show an error under a box (empty message = no error)
function setError(id, text)
{
    document.getElementById(id + "-error").innerHTML = text;

    if (text === "")
    {
        document.getElementById(id).classList.remove("invalid");
    }
    else
    {
        document.getElementById(id).classList.add("invalid");
    }

    return text === "";
}

// Character counter for the message box
message.addEventListener("input", function ()
{
    document.getElementById("char-count").innerHTML = message.value.length + " / 500 characters";
});

contactForm.addEventListener("submit", function (event)
{
    event.preventDefault();    // stay on this page
    let ok = true;

    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const topic = document.getElementById("c-topic").value;
    const text = message.value.trim();

    ok = setError("c-name", name.length < 2 ? "Please enter your name." : "") && ok;
    ok = setError("c-email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Please enter a valid email.") && ok;
    ok = setError("c-topic", topic === "" ? "Please choose a topic." : "") && ok;
    ok = setError("c-message", text.length < 10 ? "Please write at least 10 characters." : "") && ok;

    if (!ok)
    {
        contactResult.className = "result-box result-bad";
        contactResult.innerHTML = "Please fix the boxes marked in red.";
        return;
    }

    contactResult.className = "result-box result-good";
    contactResult.innerHTML = "Thank you, " + name + "! Your message was received. I will reply to " + email + " soon.";
    contactForm.reset();
    document.getElementById("char-count").innerHTML = "0 / 500 characters";
});
