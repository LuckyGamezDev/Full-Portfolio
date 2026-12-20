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
        type: currentExportAsMarkdownFileCheckboxValue ? "text/markdown;charset=utf-8" : "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(fileBlob);

    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = `${bookName}.${currentExportAsMarkdownFileCheckboxValue ? "md" : "txt"}`;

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
    localStorage.setItem(setNewPageNavigationSpeedLocalStorageId, currentPageNavigationSpeed);
    localStorage.setItem(setNewChapterLoadSpeedLocalStorageId, currentNewChapterLoadDelay);
    localStorage.setItem(setNewExportAsMarkdownFileCheckboxId, JSON.stringify(currentExportAsMarkdownFileCheckboxValue)); // Stringify the value so that you can retrieve the bool

    console.log("Saved this as the bool value: " + (JSON.stringify(currentExportAsMarkdownFileCheckboxValue)));

    console.log("Saved Values");
}

function loadValues() {
    currentPageNavigationSpeed = localStorage.getItem(setNewPageNavigationSpeedLocalStorageId);   
    currentNewChapterLoadDelay = localStorage.getItem(setNewChapterLoadSpeedLocalStorageId);   
    currentExportAsMarkdownFileCheckboxValue = JSON.parse(localStorage.getItem(setNewExportAsMarkdownFileCheckboxId)); // Parse the value to a bool   

    if (!currentPageNavigationSpeed) {
        currentPageNavigationSpeed = defaultPageNavigationSpeed;
    }

    if (!currentNewChapterLoadDelay) {
        currentNewChapterLoadDelay = defaultNewChapterLoadDelay;
    }

    if (currentExportAsMarkdownFileCheckboxValue === null) {
        currentExportAsMarkdownFileCheckboxValue = defaultExportAsMarkdownCheckboxValue;
    }

    // Set the values of the input fields so that the inputs actually display the correct value
    settingsMenuPageFlipDelayDurationInput.value = currentPageNavigationSpeed
    settingsMenuChapterLoadDelayDurationInput.value = currentNewChapterLoadDelay;
    markdownExportToggle.checked = currentExportAsMarkdownFileCheckboxValue;

    console.log("Loaded Values");
}

// Working Time: 13,5 hours

// TODO:
// 1. Test the program on a few other books to see if compatibilty is sufficient 👍 
// // Comment: Have tested 1 book, made some small changes to the code so that it's more targeted toward all books instead of just the one I've
// been testing all this time, and now that one also fully works

// 2. Let the user have the option to export the book in different file formats (.txt and .md, maybe .pdf)
// Comment: I've decided it's not really logical to remove the markdown 'styling', because the only thing that's being styled are the headers, and those are marked with a 
// '#' symbol, which I'm keeping in the .txt format since you wouldn't be able to distinguish chapters without it. That means I'll just make the option to export as .txt/.md
// without changing the actual file contents, just a different file extension 👍

// 3. Test which speeds are still acceptable for parsing the book (so that the min value isn't too low, meaning it would be incosistent garunteed)

// Stuff I learned:

//