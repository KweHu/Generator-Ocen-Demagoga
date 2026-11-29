const photo = document.getElementById("photo");

const fields = {
    name:       document.getElementById("name"),
    position:   document.getElementById("position"),
    party:      document.getElementById("party"),
    quote:      document.getElementById("quote"),
    date:       document.getElementById("date"),
    verdict:    document.getElementById("verdict")
};

const preview = {
    photo:      document.getElementById("previewPhoto"),
    name:       document.getElementById("previewName"),
    position:   document.getElementById("previewPosition"),
    party:      document.getElementById("previewParty"),
    quote:      document.getElementById("previewQuote"),
    date:       document.getElementById("previewDate"),
    verdict:    document.getElementById("previewVerdict")
};

const verdicts = {
    false: {
        name: "Fałsz",
        svg: `verdicts/false.svg`
    },

    partial: {
        name: "Częściowa prawda",
        svg: `verdicts/partial.svg`
    },

    manipulation: {
        name: "Manipulacja",
        svg: `verdicts/manipulation.svg`
    },

    true: {
        name: "Prawda",
        svg: `verdicts/true.svg`
    },

    unverifiable: {
        name: "Nieweryfikowalne",
        svg: `verdicts/unverifiable.svg`
    }
};

function updateCard() {
    preview.name.textContent =
        fields.name.value || "Imię i nazwisko";

    preview.position.textContent =
        fields.position.value || "Stanowisko";

    preview.party.textContent =
        fields.party.value || "Partia";

    preview.quote.textContent =
        fields.quote.value || "Tutaj pojawi się treść cytatu.";

    preview.date.textContent =
        fields.date.value || "Miejsce i data nagrania";

    updateVerdict();
}

function updateVerdict() {
    const verdict = verdicts[fields.verdict.value];

    if (!verdict) {
        preview.verdict.className = "verdict";
        preview.verdict.innerHTML = `<span>Wybierz ocenę</span>`;
        return;
    }

    preview.verdict.innerHTML = `
        <span class="verdict-icon">
            <img src="${verdict.svg}" alt="${verdict.name}" width="20px" height="20px">
        </span>
        <span>${verdict.name}</span>
    `;
}

Object.values(fields).forEach(field => {
    field.addEventListener("input", updateCard);
    field.addEventListener("change", updateCard);
});

photo.addEventListener("change", function() {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Wybierz prawidłowy plik graficzny.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        preview.photo.src = event.target.result;
    };

    reader.readAsDataURL(file);
});

async function downloadCard() {
    const card   = document.getElementById("card");
    const button = document.querySelector("button");

    button.disabled = true;
    button.textContent = "Generowanie...";

    try {
        if (typeof html2canvas !== "function") {
            throw new Error("Nie udało się załadować html2canvas.");
        }

        const canvas = await html2canvas(card, {
            scale: 2,
            backgroundColor: "#ffffff",
            useCORS: true
        });

        const link = document.createElement("a");

        link.download = "wizytowka-demagog.png";
        link.href = canvas.toDataURL("image/png");

        link.click();

    } catch (error) {
        alert("Nie udało się pobrać wizytówki: " + error.message);
    } finally {
        button.disabled = false;
        button.textContent = "Pobierz wizytówkę PNG";
    }
}

updateCard();