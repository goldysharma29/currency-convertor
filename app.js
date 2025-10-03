const API_KEY = "219deb43aef56f49165fe5eb812f3c1b"; // ← Replace this if needed
const BASE_URL = "https://api.exchangerate.host/convert";

const dropdowns = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.value = currCode;
        newOption.innerText = currCode;
        select.appendChild(newOption);
    }

    select.addEventListener("change", () => {
        updateFlag(select);
    });
}

// Now set default values AFTER options are added
fromCurr.value = "USD";
toCurr.value = "INR";
updateFlag(fromCurr);
updateFlag(toCurr);

// Convert button click
btn.addEventListener("click", async (e) => {
    e.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal <= 0) {
        amtVal = 1;
        amount.value = "1";
    }

    updateExchangeRate(amtVal);
});

// Exchange rate logic
async function updateExchangeRate(amtVal) {
    const from = fromCurr.value;
    const to = toCurr.value;

    const URL = `${BASE_URL}?access_key=${API_KEY}&from=${from}&to=${to}&amount=${amtVal}`;

    try {
        const res = await fetch(URL);
        const data = await res.json();

        if (!data.success) {
            throw new Error(data.error?.info || "Failed to fetch exchange rate.");
        }

        const finalAmount = data.result.toFixed(2);
        msg.innerText = `${amtVal} ${from} = ${finalAmount} ${to}`;
    } catch (error) {
        msg.innerText = "Error: " + error.message;
        console.error("API Error:", error.message);
    }
}

// Flag update
function updateFlag(element) {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    if (img) {
        img.src = newSrc;
    }
}
