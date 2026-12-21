
// FormGuard AI - Website-Specific Storage Manager

const FormGuardStorage = {

    // Generate a unique storage key for each website and form.
    getStorageKey(formId) {
        const website = location.origin;

        return `formguard_${encodeURIComponent(website)}_${encodeURIComponent(formId)}`;
    },

    // Save form data locally.
    async saveFormData(formId, formData) {
        const storageKey = this.getStorageKey(formId);

        await chrome.storage.local.set({
            [storageKey]: {
                data: formData,
                website: location.origin,
                savedAt: new Date().toISOString()
            }
        });

        console.log("FormGuard AI: Website-specific draft saved!");
    },

    // Retrieve a saved draft.
    async getFormData(formId) {
        const storageKey = this.getStorageKey(formId);

        const result = await chrome.storage.local.get(storageKey);

        return result[storageKey] || null;
    },

    // Delete a saved draft.
    async deleteFormData(formId) {
        const storageKey = this.getStorageKey(formId);

        await chrome.storage.local.remove(storageKey);

        console.log("FormGuard AI: Draft deleted!");
    }

};
