let settingsMenuPageFlipDelayDurationInput;
const settingsMenuPageFlipDelayDurationInputId = "#page-flip-delay-duration";

let settingsMenuChapterLoadDelayDurationInput;
const settingsMenuChapterLoadDelayDurationInputId = "#chapter-load-delay-duration";

let backButton;
const backButtonId = "#settings-back-button";

// Settings Values
const defaultPageNavigationSpeed = 1000; // Amount of time the program takes between clicking the next page button again (to avoid being pressed too quickly, not registering on the site)
const defaultNewChapterLoadDelay = 400; // Amount of time the program waits for the newly navigated chatper's text to load in (so that it read the correct content)

// Needs further testing to see consitency with different speeds
const maxPageNavigationSpeed = 4000;
const minPageNavigationSpeed = 1000;

const maxNewChapterLoadDelay = 6000
const minNewChapterLoadDelay = 400

const setPageNavigationSpeedLocalStorageId = "pageNavigationSpeed";
let currentPageNavigationSpeed = defaultPageNavigationSpeed;

const setNewChapterLoadSpeedLocalStorageId = "loadChapterSpeed";
let currentNewChapterLoadDelay = defaultNewChapterLoadDelay;

const allSettingsElementsReady = new Promise(resolve => {
    document.addEventListener("DOMContentLoaded", () => {
        settingsMenuPageFlipDelayDurationInput = document.querySelector(settingsMenuPageFlipDelayDurationInputId);

        settingsMenuChapterLoadDelayDurationInput = document.querySelector(settingsMenuChapterLoadDelayDurationInputId);

        settingsMenuPageFlipDelayDurationInput.addEventListener("input", onPageFlipDurationChanged);
        settingsMenuPageFlipDelayDurationInput.value = defaultPageNavigationSpeed;

        settingsMenuPageFlipDelayDurationInput.max = maxPageNavigationSpeed;
        settingsMenuPageFlipDelayDurationInput.min = minPageNavigationSpeed;

        settingsMenuChapterLoadDelayDurationInput.addEventListener("input", onChapterLoadDurationChanged);
        settingsMenuChapterLoadDelayDurationInput.value = defaultNewChapterLoadDelay;

        settingsMenuChapterLoadDelayDurationInput.max = maxNewChapterLoadDelay;
        settingsMenuChapterLoadDelayDurationInput.min = minNewChapterLoadDelay;

        backButton = document.querySelector(backButtonId);
        backButton.addEventListener("click", closeSettingsMenu);

        resolve();
    });
});

function onPageFlipDurationChanged() {
    const newValue = Number(settingsMenuPageFlipDelayDurationInput.value);

    if (newValue && newValue >= minPageNavigationSpeed && newValue <= maxPageNavigationSpeed)  {
        currentPageNavigationSpeed = newValue;

        saveValues();

        return;
    } else {
        if (currentPageNavigationSpeed < settingsMenuPageFlipDelayDurationInput.min || currentPageNavigationSpeed > settingsMenuPageFlipDelayDurationInput.max) {
            // Somehow the current input wasn't correct, let's fix it
            currentPageNavigationSpeed = defaultPageNavigationSpeed; // Change it back to the default
            saveValues();
        }

        if (!settingsMenuPageFlipDelayDurationInput.checkValidity()) { // Valid number but too big or small
            settingsMenuPageFlipDelayDurationInput.reportValidity(); // Let the user know it isn't a valid input

            return;
        }

        console.warn("The user inputted an invalid number!");
    }
}

function onChapterLoadDurationChanged() {
    const newValue = Number(settingsMenuChapterLoadDelayDurationInput.value);

    if (newValue && newValue >= minNewChapterLoadDelay && newValue <= maxNewChapterLoadDelay)  {
        currentNewChapterLoadDelay = newValue;

        saveValues();
        return;
    } else {
        if (currentNewChapterLoadDelay < settingsMenuChapterLoadDelayDurationInput.min || currentNewChapterLoadDelay > settingsMenuChapterLoadDelayDurationInput.max) {
            // Somehow the current input wasn't correct, let's fix it
            currentNewChapterLoadDelay = defaultNewChapterLoadDelay; // Change it back to the default
            saveValues();
        }

        if (!settingsMenuChapterLoadDelayDurationInput.checkValidity()) { // Valid number but too big or small
            settingsMenuChapterLoadDelayDurationInput.reportValidity(); // Let the user know it isn't a valid input

            return;
        }

        console.warn("The user inputted an invalid number!");
    }
}