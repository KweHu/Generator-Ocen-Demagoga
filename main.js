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
        class: "false",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
            <circle cx="12" cy="12.7302" r="12" fill="#B90000"/>
            <path d="M17 7.73022L7 17.7302" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M7 7.73022L17 17.7302" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },

    partial: {
        name: "Częściowa prawda",
        class: "partial",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="190" fill="#0b5540"/>
            <path fill="#fff" d="m264.29,247.5l39.1-39.1c4.64-4.63,4.64-12.16,0-16.79-4.64-4.64-12.15-4.64-16.79,0l-39.1,39.1-39.1-39.1c-4.64-4.64-12.15-4.64-16.79,0-4.64,4.63-4.64,12.16,0,16.79l39.1,39.1-39.1,39.1c-4.64,4.63-4.64,12.16,0,16.79,2.32,2.32,5.35,3.48,8.4,3.48s6.08-1.16,8.4-3.48l39.1-39.1,39.1,39.1c2.32,2.32,5.35,3.48,8.4,3.48s6.08-1.16,8.4-3.48c4.64-4.63,4.64-12.16,0-16.79l-39.1-39.1Z"/>
            <path fill="#fff" d="m206.25,94.9c-5.58-3.46-12.9-1.73-16.34,3.85l-60.74,98.11-47.45-47.27c-4.65-4.63-12.17-4.6-16.79.03-4.62,4.65-4.61,12.16.03,16.8l68.67,68.38,76.48-123.55c3.45-5.58,1.73-12.9-3.85-16.35Z"/>
        </svg>`
    },

    manipulation: {
        name: "Manipulacja",
        class: "manipulation",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="12" fill="#F9CA51"/>
            <path d="M12 4L11.9989 15" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="12" cy="19" r="1" fill="white"/>
        </svg>`
    },

    true: {
        name: "Prawda",
        class: "true",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="12" fill="#089B16"/>
            <path d="M5 11.2609L10.9583 17L18 6" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },

    unverifiable: {
        name: "Nieweryfikowalne",
        class: "unverifiable",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
            <circle cx="12" cy="12.7302" r="12" fill="#519AF9"/>
            <path d="M11.8115 18.1886C12.4669 18.1886 12.999 18.7206 12.999 19.3761C12.999 20.0316 12.4669 20.5636 11.8115 20.5636C11.156 20.5636 10.624 20.0316 10.624 19.3761C10.624 18.7206 11.156 18.1886 11.8115 18.1886ZM11.8115 4.73022C14.435 4.73022 16.5615 6.85664 16.5615 9.48023C16.5615 11.1942 15.9653 12.0848 14.4445 13.3776C12.919 14.6736 12.6031 15.257 12.6031 16.6052C12.6031 17.9534 11.0198 17.8989 11.0198 16.6052C11.0198 15.3115 11.6428 13.68 13.4193 12.1711C14.6203 11.1506 14.9781 10.6155 14.9781 9.48023C14.9781 7.73064 13.561 6.31356 11.8115 6.31356C10.0619 6.31356 8.64478 7.73064 8.64478 9.48023C8.64478 9.48023 8.78305 9.99537 8.64478 10.2719C8.36826 10.8249 7.33798 10.8249 7.06145 10.2719C6.92319 9.99537 7.06145 9.48023 7.06145 9.48023C7.06145 6.85664 9.18787 4.73022 11.8115 4.73022Z" fill="white"/>
        </svg>`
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
    const verdict  = verdicts[fields.verdict.value];

    if (!verdict) {
        preview.verdict.className = "verdict";
        preview.verdict.innerHTML = `<span>Wybierz ocenę</span>`;
        return;
    }

    preview.verdict.innerHTML = `
        <span class="verdict-icon">
            ${verdict.svg}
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