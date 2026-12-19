
// FormGuard AI - Local Storage Manager

const FormGuardStorage = {

    // Save form data locally
    async saveFormData(formId, formData) {
        const storageKey = `formguard_${formId}`;

        await chrome.storage.local.set({
            [storageKey]: {
                data: formData,
                savedAt: new Date().toISOString()
            }
        });

        console.log("FormGuard AI: Draft saved!");
    },

    // Restore previously saved form data
    async getFormData(formId) {
        const storageKey = `formguard_${formId}`;

        const result = await chrome.storage.local.get(storageKey);

        return result[storageKey] || null;
    },

    // Delete a saved draft
    async deleteFormData(formId) {
        const storageKey = `formguard_${formId}`;

        await chrome.storage.local.remove(storageKey);

        console.log("FormGuard AI: Draft deleted!");
    }

};

