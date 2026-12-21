let popupContainer;
let settingsMenuPopupContainer;

let startupView;
let closeStartupViewButton;

let externalLinkElements;

let parsingStatusText;

let startParseButton;
let cancelParseButton;
let exportButton;

let openSettingsButton;

let hasShownStartupMessage = false;

const popupContainerId = "#popup-container";
const settingsMenuPopupContainerId = "#popup-container-settings";

const startupViewId = "#startup-message-container";
const closeStartupViewButtonId = "#close-startup";

const externalLinkElementsClassName = ".external-link";

const setHasShownStartupMessageId = "hasShownStartup";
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

    startupView = document.querySelector(startupViewId);
    closeStartupViewButton = document.querySelector(closeStartupViewButtonId);

    startParseButton.addEventListener("click", startParsing);
    cancelParseButton.addEventListener("click", cancelCurrentParse);

    externalLinkElements = document.querySelectorAll(externalLinkElementsClassName);

    for (let link of externalLinkElements) {
        link.addEventListener("click", (event) => {
            event.preventDefault(); // Stop the regular event from firing

            chrome.tabs.create({
                url: event.currentTarget.href
            });
        });
    }

    exportButton.addEventListener("click", () => {
        if (bookInformation.name && bookInformation.parsedContent) {
            createParsedBookDownloadFile(bookInformation.name, bookInformation.parsedContent);    
        } else { // If it somehow wasn't disabled eventhough the bookinformation doesn't exist, disable it.
            disableExportButton();
        }
    });

    openSettingsButton = document.querySelector(openSettingsButtonId);
    openSettingsButton.addEventListener("click", openSettingsMenu);

    closeStartupViewButton.addEventListener("click", () => {
        hideStartupView();

        hasShownStartupMessage = true;
        saveValues();
    });

    // See if this is the first time the user is using the extension
    hasShownStartupMessage = JSON.parse(localStorage.getItem(setHasShownStartupMessageId));

    if (!hasShownStartupMessage || hasShownStartupMessage === false) { // Show the startup
        showStartupView();
    } else {
        hideStartupView();
    }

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

function showStartupView() {
    startupView.style.display = "flex";
    popupContainer.style.display = "none";
    settingsMenuPopupContainer.style.display = "none";
}

function hideStartupView() {
    startupView.style.display = "none";
    popupContainer.style.display = "flex";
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
    localStorage.setItem(setNewPageNavigationSpeedLocalStorageId, JSON.stringify(currentPageNavigationSpeed));
    localStorage.setItem(setNewChapterLoadSpeedLocalStorageId, currentNewChapterLoadDelay);
    localStorage.setItem(setNewExportAsMarkdownFileCheckboxId, JSON.stringify(currentExportAsMarkdownFileCheckboxValue)); // Stringify the value so that you can retrieve the bool
    localStorage.setItem(setHasShownStartupMessageId, JSON.stringify(hasShownStartupMessage));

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

function resetSettingsValuesToDefaults() {
    localStorage.removeItem(setNewPageNavigationSpeedLocalStorageId);
    localStorage.removeItem(setNewChapterLoadSpeedLocalStorageId);
    localStorage.removeItem(setNewExportAsMarkdownFileCheckboxId);

    loadValues(); // Load the values to update the elements accordingly
    saveValues(); // Save them so that they actually get remembered
}

// Working Time: 15 hours

// TODO:
// 1. Test which speeds are still acceptable for parsing the book (so that the min value isn't too low, meaning it would be incosistent garunteed) 👍

// 2. Add a first time screen that shows up and explains how the program works for new users 👍

// 3. Add an icon for the extension 👍

// 4. Add a button so that the user can re-open the beginner guide screen in the settings 👍

// 5. Add a button that allows the user to rest all the settings to their default values 👍

// Stuff I learned:
    
// 1. That you can't just use a <a> element in a popup extension and let the browser open the window when clicking it. Instead, you need to use the crome.scripting for this as well.

// 2. That the position: fixed is used to overlap all elements instead of just keeping all the elements under it. It is useful for popups/overlay messages

// 3. What flex-shrink is; it is a property that defines wheter it is okay for a flexbox parent to shrink an item so that it fits within the flexbox's space.
// If set to 0, it won't shrink the element and thus the element will be as large as expected, which obviously may cause overflow if you don't allow scrolling. 

// 4. That you can style the scrollbar in CSS