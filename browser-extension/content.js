
console.log("FormGuard AI: Auto-save system started!");

const AUTO_SAVE_DELAY = 1000;

// Never save sensitive information.
function isSafeField(field) {
    const type = (field.type || "").toLowerCase();
    const name = (field.name || "").toLowerCase();
    const id = (field.id || "").toLowerCase();
    const autocomplete = (field.autocomplete || "").toLowerCase();

    const sensitiveWords = [
        "password", "otp", "token", "secret",
        "credit", "card", "cvv", "cvc",
        "account", "bank", "ssn", "aadhaar",
        "pan", "passport"
    ];

    if (["password", "hidden", "file", "submit",
         "button", "reset", "image"].includes(type)) {
        return false;
    }

    if (field.disabled || field.readOnly) return false;

    if (
        autocomplete.includes("cc-") ||
        autocomplete.includes("one-time-code")
    ) {
        return false;
    }

    const fieldDetails = `${name} ${id} ${autocomplete}`;

    if (sensitiveWords.some(word => fieldDetails.includes(word))) {
        return false;
    }

    return ["text", "email", "tel", "number", "url",
            "search", "textarea", "select-one",
            "checkbox", "radio"].includes(type) ||
            field.tagName === "TEXTAREA" ||
            field.tagName === "SELECT";
}

// Give every form a stable identifier.
function getFormId(form, index) {
    const identifier = form.id || form.getAttribute("name");

    if (identifier) return identifier;

    return `form_${index}`;
}

// Collect permitted form fields.
function collectFormData(form) {
    const data = {};

    Array.from(form.elements).forEach((field, index) => {
        if (!isSafeField(field)) return;

        const key = field.name || field.id || `field_${index}`;

        if (field.type === "checkbox") {
            data[key] = field.checked;
        } else if (field.type === "radio") {
            if (field.checked) data[key] = field.value;
        } else {
            data[key] = field.value;
        }
    });

    return data;
}

// Automatically save a form draft.
function setupAutoSave() {
    const forms = document.querySelectorAll("form");

    forms.forEach((form, index) => {
        const formId = getFormId(form, index);

        let saveTimer;

        form.addEventListener("input", () => {
            clearTimeout(saveTimer);

            saveTimer = setTimeout(async () => {
                const formData = collectFormData(form);

                await FormGuardStorage.saveFormData(formId, formData);
            }, AUTO_SAVE_DELAY);
        });

        form.addEventListener("change", () => {
            clearTimeout(saveTimer);

            saveTimer = setTimeout(async () => {
                const formData = collectFormData(form);

                await FormGuardStorage.saveFormData(formId, formData);
            }, AUTO_SAVE_DELAY);
        });
    });

    console.log(`FormGuard AI: Auto-save enabled for ${forms.length} form(s).`);
}


// Restore previously saved form data.
async function restoreFormData() {
    const forms = document.querySelectorAll("form");

    forms.forEach(async (form, index) => {
        const formId = getFormId(form, index);

        const savedDraft = await FormGuardStorage.getFormData(formId);

        if (!savedDraft || !savedDraft.data) return;

        const shouldRestore = confirm(
            "FormGuard AI found a saved draft. Would you like to restore it?"
        );

        if (!shouldRestore) return;

        Array.from(form.elements).forEach((field, fieldIndex) => {
            if (!isSafeField(field)) return;

            const key = field.name || field.id || `field_${fieldIndex}`;

            if (!(key in savedDraft.data)) return;

            const value = savedDraft.data[key];

            if (field.type === "checkbox") {
                field.checked = value;
            } else if (field.type === "radio") {
                field.checked = field.value === value;
            } else {
                field.value = value;
            }

            field.dispatchEvent(
                new Event("input", { bubbles: true })
            );

            field.dispatchEvent(
                new Event("change", { bubbles: true })
            );
        });

        console.log("FormGuard AI: Draft restored!");
    });
}

// Start auto-save and recovery.
setupAutoSave();
restoreFormData();


