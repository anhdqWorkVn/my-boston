// Temperature: Builds a Fahrenheit to Celsius table with innerHTML

function createTemperatureTable()
{
    let html = `
        <table class="convert-table">
            <caption>Fahrenheit to Celsius</caption>
            <thead>
                <tr>
                    <th>Fahrenheit (&deg;F)</th>
                    <th>Celsius (&deg;C)</th>
                    <th>What to wear</th>
                </tr>
            </thead>
            <tbody>
    `;

    // From 0 to 100 degrees, in steps of 10
    for (let fahrenheit = 0; fahrenheit <= 100; fahrenheit += 10)
    {
        let celsius = (fahrenheit - 32) * 5 / 9;

        html += `
                <tr>
                    <td>${fahrenheit}&deg;F</td>
                    <td>${celsius.toFixed(1)}&deg;C</td>
                    <td>${clothesFor(fahrenheit)}</td>
                </tr>
        `;
    }

    html += `
            </tbody>
        </table>
    `;

    // Put the table into the element with id "temps"
    document.getElementById("temps").innerHTML = html;
}

// Simple clothing tip for each temperature
function clothesFor(fahrenheit)
{
    if (fahrenheit <= 30)
    {
        return "Heavy coat, hat, gloves";
    }
    else if (fahrenheit <= 50)
    {
        return "Warm jacket";
    }
    else if (fahrenheit <= 70)
    {
        return "Light jacket or sweater";
    }
    else
    {
        return "T-shirt and sunscreen";
    }
}

// Run the routine
createTemperatureTable();
