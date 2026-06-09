const form = document.getElementById("formular");
const vysledek = document.getElementById("vysledek");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const data = new FormData(form);
    const json = Object.fromEntries(data.entries());

    console.log(JSON.stringify(json, null, 2));

    const text = JSON.stringify(json, null, 2);
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const odkaz = document.createElement("a");
    odkaz.href = url;
    odkaz.download = "formular.json";
    odkaz.textContent = "Stáhnout JSON";
    odkaz.click();

    URL.revokeObjectURL(url);

document.getElementById("json-output").textContent = JSON.stringify(json, null, 2);

document.getElementById("first-look").textContent = "První pohled na data:";

vysledek.textContent = "Data byla odeslána.";
});
