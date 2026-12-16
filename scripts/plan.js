// Plan: Checks the trip planner form, then estimates cost and time

const planForm = document.getElementById("plan-form");
const planResult = document.getElementById("plan-result");

// Show an error under a box (empty message = no error)
function showError(boxId, errorId, message)
{
    document.getElementById(errorId).innerHTML = message;

    if (boxId !== "")
    {
        const box = document.getElementById(boxId);
        if (message === "")
        {
            box.classList.remove("invalid");
        }
        else
        {
            box.classList.add("invalid");
        }
    }

    return message === "";
}

// Change 13 into "1:00 PM" and 10.5 into "10:30 AM"
function clockTime(hours)
{
    let h = Math.floor(hours);
    let m = Math.round((hours - h) * 60);
    let ampm = "AM";

    if (h >= 12)
    {
        ampm = "PM";
    }
    if (h > 12)
    {
        h = h - 12;
    }
    if (m < 10)
    {
        m = "0" + m;
    }

    return h + ":" + m + " " + ampm;
}

function checkPlan(event)
{
    event.preventDefault();    // stay on this page
    let ok = true;

    // Name: at least 2 letters
    const name = document.getElementById("full-name").value.trim();
    if (name.length < 2)
    {
        ok = showError("full-name", "name-error", "Please enter your name.") && ok;
    }
    else
    {
        showError("full-name", "name-error", "");
    }

    // Email: must look like name@site.com
    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email))
    {
        ok = showError("email", "email-error", "Please enter a valid email, like name@example.com.") && ok;
    }
    else
    {
        showError("email", "email-error", "");
    }

    // Date: today or later
    const dateValue = document.getElementById("visit-date").value;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const visit = new Date(dateValue + "T00:00:00");
    if (dateValue === "")
    {
        ok = showError("visit-date", "date-error", "Please choose a date.") && ok;
    }
    else if (visit < today)
    {
        ok = showError("visit-date", "date-error", "The date can't be in the past.") && ok;
    }
    else
    {
        showError("visit-date", "date-error", "");
    }

    // Group size
    const adults = Number(document.getElementById("adults").value);
    const children = Number(document.getElementById("children").value);
    if (!Number.isInteger(adults) || adults < 1 || adults > 20)
    {
        ok = showError("adults", "adults-error", "Enter 1 to 20 adults.") && ok;
    }
    else
    {
        showError("adults", "adults-error", "");
    }
    if (!Number.isInteger(children) || children < 0 || children > 20)
    {
        ok = showError("children", "children-error", "Enter 0 to 20 children.") && ok;
    }
    else
    {
        showError("children", "children-error", "");
    }

    // Places: at least one
    const checked = document.querySelectorAll('input[name="places"]:checked');
    if (checked.length === 0)
    {
        ok = showError("", "places-error", "Please choose at least one place.") && ok;
    }
    else
    {
        showError("", "places-error", "");
    }

    // Start time
    const start = document.getElementById("start-time").value;
    if (start === "")
    {
        ok = showError("start-time", "time-error", "Please choose a start time.") && ok;
    }
    else
    {
        showError("start-time", "time-error", "");
    }

    // Stop here if anything is wrong
    if (!ok)
    {
        planResult.className = "result-box result-bad";
        planResult.innerHTML = "<strong>Please fix the boxes marked in red.</strong>";
        return;
    }

    // Add up the cost and time for each place
    let total = 0;
    let hours = 0;
    let list = "";

    for (let i = 0; i < checked.length; i++)
    {
        const place = checked[i];
        const cost = adults * Number(place.dataset.adult) + children * Number(place.dataset.child);
        total += cost;
        hours += Number(place.dataset.hours);
        list += "<li>" + place.dataset.name +
                " - $" + cost.toFixed(2) + "</li>";
    }

    // Add 30 minutes of travel between places
    hours += (checked.length - 1) * 0.5;
    const finish = Number(start) + hours;

    let message = "<h3>Your Boston Day, " + name + "</h3>";
    message += "<ul>" + list + "</ul>";
    message += "<p>Estimated tickets for " + adults + " adult(s) and " + children +
               " child(ren): <strong>$" + total.toFixed(2) + "</strong></p>";
    message += "<p>Start at " + clockTime(Number(start)) + " and finish around <strong>" +
               clockTime(finish) + "</strong> (about " + hours + " hours, including travel).</p>";

    // Warning for a very long day
    if (finish > 18)
    {
        message += "<p>That is a long day! Some places close at 5 PM, so you may want to choose fewer places or start earlier.</p>";
    }

    planResult.className = "result-box result-good";
    planResult.innerHTML = message;
}

// Clear messages when the user presses Start Over
function clearPlan()
{
    const errors = document.getElementsByClassName("error");
    for (let i = 0; i < errors.length; i++)
    {
        errors[i].innerHTML = "";
    }

    const bad = document.querySelectorAll(".invalid");
    for (let i = 0; i < bad.length; i++)
    {
        bad[i].classList.remove("invalid");
    }

    planResult.innerHTML = "";
}

planForm.addEventListener("submit", checkPlan);
planForm.addEventListener("reset", clearPlan);
