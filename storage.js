// storage.js: load / save items in localStorage (Goal 4).
const STORAGE_KEY = "dailyDoseItems";

// Set once, so a browser that refuses storage warns the user a single time
// instead of on every tap.
let saveWarned = false;

function saveItems(items) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
        // Private browsing, a full disk, or a storage quota can all land here.
        // The app keeps working for this session - it just won't be there
        // tomorrow, and saying nothing would be the worse failure.
        console.warn("Could not save to localStorage.", err);

        if (!saveWarned) {
            saveWarned = true;
            alert("This browser is not letting the app save. Your changes will "
                + "be lost when you close the tab - use Export backup to keep them.");
        }
    }
}

function loadItems() {
    let raw;

    try {
        raw = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
        // Some browsers throw on the read itself when storage is blocked.
        console.warn("Could not read localStorage.", err);
        return [];
    }

    if (!raw) {
        return [];
    }

    try {
        const parsed = JSON.parse(raw);

        // A backup file edited by hand, or a half-written value, can parse
        // into something that is not a list of items. Anything but an array
        // would break every render, so it is treated as unreadable.
        if (!Array.isArray(parsed)) {
            throw new TypeError("stored value is not an array");
        }

        return parsed;
    } catch (err) {
        // Starting empty keeps the app usable, but the next save would write
        // over whatever was there. Park the unreadable copy under its own key
        // first, so the history is still recoverable by hand instead of gone.
        console.warn("Saved data was unreadable and has been set aside.", err);

        try {
            localStorage.setItem(STORAGE_KEY + "-unreadable", raw);
        } catch (ignored) {
            // Nothing more to try - the app still opens.
        }

        return [];
    }
}
