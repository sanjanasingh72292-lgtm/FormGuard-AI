
console.log("FormGuard AI: Content script loaded!");

// Detect forms available on the current webpage
function detectForms() {
    const forms = document.querySelectorAll("form");

    console.log(`FormGuard AI detected ${forms.length} form(s).`);

    forms.forEach((form, index) => {
        console.log(`Form ${index + 1}:`, form);
    });
}

// Run form detection
detectForms();
