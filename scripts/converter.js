// Converter: Pounds to kilograms (table + quick converter)

const POUNDS_TO_KG = 0.45359237;

// Build the pounds to kilograms table with innerHTML
function createWeightTable()
{
    let html = `
        <table class="convert-table">
            <caption>Pounds to Kilograms</caption>
            <thead>
                <tr>
                    <th>Pounds (lb)</th>
                    <th>Kilograms (kg)</th>
                </tr>
            </thead>
            <tbody>
    `;

    // From 5 to 70 pounds, in steps of 5
    for (let pounds = 5; pounds <= 70; pounds += 5)
    {
        let kilograms = pounds * POUNDS_TO_KG;

        html += `
                <tr>
                    <td>${pounds} lb</td>
                    <td>${kilograms.toFixed(1)} kg</td>
                </tr>
        `;
    }

    html += `
            </tbody>
        </table>
    `;

    document.getElementById("weights").innerHTML = html;
}

// Quick converter: Check the number, then show the answer
function convertPounds(event)
{
    event.preventDefault();    // stay on this page

    const box = document.getElementById("pounds");
    const result = document.getElementById("convert-result");
    const pounds = parseFloat(box.value);

    if (box.value === "" || isNaN(pounds) || pounds < 0 || pounds > 1000)
    {
        box.classList.add("invalid");
        result.className = "result-box result-bad";
        result.innerHTML = "Please type a number from 0 to 1000.";
        return;
    }

    box.classList.remove("invalid");
    const kilograms = pounds * POUNDS_TO_KG;
    let message = pounds + " lb = <strong>" + kilograms.toFixed(2) + " kg</strong>";

    // Extra tip for checked bags
    if (pounds > 50)
    {
        message += "<br>Careful: many airlines charge extra for checked bags over 50 lb.";
    }

    result.className = "result-box result-good";
    result.innerHTML = message;
}

createWeightTable();
document.getElementById("convert-form").addEventListener("submit", convertPounds);
