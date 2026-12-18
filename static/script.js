
// PASSWORD GENERATOR
async function generatePassword() {

    let length = document.getElementById("length").value;

    let response = await fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            length: length,
            uppercase: document.getElementById("uppercase").checked,
            digits: document.getElementById("digits").checked,
            symbols: document.getElementById("symbols").checked
        })
    });

    let data = await response.json();

    if (!response.ok) {
        alert(data.error);
        return;
    }

    document.getElementById("generatedPassword").value =
        data.password;
}


// PASSWORD STRENGTH CHECKER
async function checkStrength() {

    let password = document.getElementById("password").value;

    if (password === "") {
        alert("Please enter a password!");
        return;
    }

    let response = await fetch("/check", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            password: password
        })
    });

    let data = await response.json();

    // Display rating
    document.getElementById("rating").innerText =
        "Rating: " + data.rating;

    // Display score
    document.getElementById("score").innerText =
        data.score + " / 100";

    // Update strength meter
    let meter = document.getElementById("meter");

    meter.style.width = data.score + "%";

    if (data.rating === "Strong") {
        meter.style.background = "#22c55e";
    }
    else if (data.rating === "Moderate") {
        meter.style.background = "#f59e0b";
    }
    else {
        meter.style.background = "#ef4444";
    }

    // Display improvement tips
    let tips = document.getElementById("tips");

    tips.innerHTML = "";

    for (let tip of data.tips) {

        let li = document.createElement("li");

        li.innerText = tip;

        tips.appendChild(li);
    }
}
