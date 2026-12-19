let popupContainer;
let settingsMenuPopupContainer;

let parsingStatusText;

let startParseButton;
let cancelParseButton;
let exportButton;

let openSettingsButton;

const popupContainerId = "#popup-container";
const settingsMenuPopupContainerId = "#popup-container-settings";

const exportButtonId = "#export-button";
const startParseButtonId = "#start-parse-button";
const cancelParseButtonId = "#stop-parse-button";
const parsingStatusTextId = "#parsing-status-text";
const openSettingsButtonId = "#open-settings-menu-button";

browser.action.onClicked.addListener((tab) => {
  // If the tab URL is not set, it is a restricted page.
  if (tab.url.startsWith("https://nubereader-epub.odilotk.es/")) {
    startParseButton.disabled = false; // Enable the button to be clickable
  } else { // If it is not the correct URL, disable the parse button
        startParseButton.disabled = true;
  }
});

document.addEventListener('DOMContentLoaded', async () => {
    popupContainer = document.querySelector(popupContainerId);
    settingsMenuPopupContainer = document.querySelector(settingsMenuPopupContainerId);

    parsingStatusText = document.querySelector(parsingStatusTextId);

    startParseButton = document.querySelector(startParseButtonId);
    exportButton = document.querySelector(exportButtonId);
    cancelParseButton = document.querySelector(cancelParseButtonId);

    startParseButton.addEventListener("click", startParsing);
    cancelParseButton.addEventListener("click", cancelCurrentParse);

    exportButton.addEventListener("click", () => {
        if (bookInformation.name && bookInformation.parsedContent) {
            createParsedBookDownloadFile(bookInformation.name, bookInformation.parsedContent);    
        }
    });

    openSettingsButton = document.querySelector(openSettingsButtonId);
    openSettingsButton.addEventListener("click", openSettingsMenu);

    // Wait for all the elements to be loaded
    await allParserElementsReady;
    await allSettingsElementsReady;

    closeSettingsMenu();
    disableExportButton();

    loadValues();
});

function createParsedBookDownloadFile(bookName, parsedBookString) {
    const fileBlob = new Blob([parsedBookString], { 
        type: "text/markdown;charset=utf-8"
    });

    const url = URL.createObjectURL(fileBlob);

    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = `${bookName}.md`;

    downloadLink.click(); // Redirect the user to the download link

    URL.revokeObjectURL(url);
}

function openSettingsMenu() {
    popupContainer.style.display = "none";
    settingsMenuPopupContainer.style.display = "flex";
}

function closeSettingsMenu() {
    popupContainer.style.display = "flex";
    settingsMenuPopupContainer.style.display = "none";

    console.log("closed settings menu");
}

function enableExportButton() {
    exportButton.disabled = false;
}

function disableExportButton() {
    exportButton.disabled = true;
}

function enableStartParseButton() {
    startParseButton.disabled = false;
}

function disableStartParseButton() {
    startParseButton.disabled = true;
}

function enableCancelParseButton() {
    cancelParseButton.disabled = false;
}

function disableCancelParseButton() {
    cancelParseButton.disabled = true;
}

function saveValues() {
    localStorage.setItem(setPageNavigationSpeedLocalStorageId, currentPageNavigationSpeed);
    localStorage.setItem(setNewChapterLoadSpeedLocalStorageId, currentNewChapterLoadDelay);

    console.log("Saved Values");
}

function loadValues() {
    currentPageNavigationSpeed = localStorage.getItem(setPageNavigationSpeedLocalStorageId);   
    currentNewChapterLoadDelay = localStorage.getItem(setNewChapterLoadSpeedLocalStorageId);   

    if (!currentPageNavigationSpeed) {
        currentPageNavigationSpeed = defaultPageNavigationSpeed;
    }

    if (!currentNewChapterLoadDelay) {
        currentNewChapterLoadDelay = defaultNewChapterLoadDelay;
    }

    // Set the values of the input fields so that the inputs actually display the correct value
    settingsMenuPageFlipDelayDurationInput.value = currentPageNavigationSpeed
    settingsMenuChapterLoadDelayDurationInput.value = currentNewChapterLoadDelay;

    console.log("Loaded Values");
}

// Working Time: 12 hours

// TODO:
// 1. Maybe add an option for the user to adjust the delay themselves within the UI to compensate for better/worse internet connections (which may affect the page reading logic) 👍

// 2. Add a button click animation 👍

// 3. Test the program on a few other books to see if compatibilty is sufficient ⌛ 
// // Comment: Have tested 1 book, made some small changes to the code so that it's more targeted toward all books instead of just the one I've
// been testing all this time, and now that one also fully works

// 4. Let the user have the option to export the book in different file formats (.txt and .md, maybe .pdf)

// 5. Add a webstorage so that the set settings values get saved 👍

// 6. Test which speeds are still acceptable for parsing the book (so that the min value isn't too low, meaning it would be incosistent garunteed)

// Stuff I learned:

// 1. That there's actually a built-in way to check if the inputted number is valid or not with the checkValidity() function, as well as natively being able to warn a user
// if their input is invalid with the reportValidity() function.

// 2. A more in-depth understanding of how Promises work, especially with the resolve you're able to call (as well as other functions)

// 3. What the best way is to go about elements not being initialized in other scripts when trying to access them at start from an other script