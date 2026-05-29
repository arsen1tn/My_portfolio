const fileNameInputEl = document.getElementById("fileNameInput");
const saveBtnEl = document.getElementById("saveBtn");
const loadFileInputEl = document.getElementById("loadFileInput");
const clearBtnEl = document.getElementById("clearBtn");
const statusEl = document.getElementById("status");

const formSelectEl = document.getElementById("formSelect");
const firstNameEl = document.getElementById("firstName");
const lastNameEl = document.getElementById("lastName");
const emailEl = document.getElementById("email");
const ageEl = document.getElementById("age");
const noteEl = document.getElementById("note");
const polEl = document.getElementById("pol");

let aktualniJson = { forms: [] };

// Pomocné funkce

function normalizujJmenoSouboru(jmeno) {
  const s = (jmeno ?? "").trim();
  if (s === "") return "formular.json";
  return s.toLowerCase().endsWith(".json") ? s : s + ".json";
}

function nastavStatus(text, ok) {
  statusEl.textContent = text;
  statusEl.classList.remove("hidden", "ok", "err");
  statusEl.classList.add(ok ? "ok" : "err");
}

function skryjStatus() {
  statusEl.classList.add("hidden");
  statusEl.classList.remove("ok", "err");
}

function vycistiFormular() {
  firstNameEl.value = "";
  lastNameEl.value = "";
  emailEl.value = "";
  ageEl.value = "";
  polEl.value = "";
  noteEl.value = "";
}

function prectiFormular() {
  return {
    firstName: firstNameEl.value,
    lastName: lastNameEl.value,
    email: emailEl.value,
    age: ageEl.value === "" ? null : parseInt(ageEl.value),
    note: noteEl.value,
    gender: polEl.value
  };
}

function vyplnFormular(data) {
  firstNameEl.value = data.firstName ?? "";
  lastNameEl.value = data.lastName ?? "";
  emailEl.value = data.email ?? "";
  ageEl.value = data.age ?? "";
  noteEl.value = data.note ?? "";
  polEl.value = data.gender ?? "";
}

function ulozJakoJson(data, jmenoSouboru) {
  const jsonText = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = jmenoSouboru;

  document.body.appendChild(a);
  a.click();
  a.remove();

  URL.revokeObjectURL(url);
}

async function nactiJsonZeSouboru(file) {
  const text = await file.text();
  return JSON.parse(text);
}

// VALIDACE

function validujFormular(formData) {
  if (formData.age === null || Number.isNaN(formData.age)) {
    return "Věk musí být číslo.";
  }

  const email = (formData.email ?? "").trim();

  if (email === "") return "E-mail nesmí být prázdný.";
  if (!email.includes("@")) return "E-mail musí obsahovat @.";

  const parts = email.split("@");
  if (parts.length !== 2) return "E-mail musí obsahovat @.";

  const domain = parts[1];
  if (!domain.includes(".")) return "E-mail musí obsahovat tečku.";
  if (domain.startsWith(".")) return "Za @ musí být text.";

  const emailLower = email.toLowerCase();
  const allowed = [".cz", ".com", ".net"];
  const okEnding = allowed.some((x) => emailLower.endsWith(x));

  if (!okEnding) {
    return "E-mail musí končit na: .cz, .com nebo .net";
  }

  const gender = (formData.gender ?? "").trim().toLowerCase();

  if (
    gender !== "muž" &&
    gender !== "žena" &&
    gender !== "croissant"
  ) {
    return "Pohlaví musí být muž, žena nebo croissant.";
  }

  return null;
}

// SELECT

function aktualizujSelect() {
  formSelectEl.innerHTML = "";

  aktualniJson.forms.forEach((form, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${index + 1}. ${form.firstName} ${form.lastName}`;
    formSelectEl.appendChild(option);
  });
}

formSelectEl.addEventListener("change", () => {
  const index = parseInt(formSelectEl.value);
  const formular = aktualniJson.forms[index];
  vyplnFormular(formular);
});


// ULOŽIT
saveBtnEl.addEventListener("click", () => {
  skryjStatus();

  try {
    const formData = prectiFormular();
    const err = validujFormular(formData);

    if (err) {
      nastavStatus(err, false);
      return;
    }

    aktualniJson.forms.push(formData);

    const fileName = normalizujJmenoSouboru(fileNameInputEl.value);
    ulozJakoJson(aktualniJson, fileName);

    aktualizujSelect();

    nastavStatus("Formulář přidán a uložen.", true);
  } catch (e) {
    nastavStatus("Chyba při ukládání.", false);
  }
});

// NAČÍST
loadFileInputEl.addEventListener("change", async () => {
  skryjStatus();

  try {
    const file = loadFileInputEl.files[0];
    if (!file) return;

    const json = await nactiJsonZeSouboru(file);

    if (!json.forms || !Array.isArray(json.forms)) {
      throw new Error();
    }

    aktualniJson = json;

    aktualizujSelect();

    if (json.forms.length > 0) {
      vyplnFormular(json.forms[0]);
    }

    nastavStatus("Soubor byl načten.", true);
  } catch {
    nastavStatus("Chyba při načítání souboru.", false);
  }
});

// VYMAZAT
clearBtnEl.addEventListener("click", () => {
  vycistiFormular();
  nastavStatus("Formulář byl vymazán.", true);
});