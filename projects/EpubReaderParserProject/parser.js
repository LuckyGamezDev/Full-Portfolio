let parsingStatusText;

let startParseButton;
let cancelParseButton;
let exportButton;

let bookInformation = {
    name: null,
    parsedContent: null
};

const exportButtonId = "#export-button";
const startParseButtonId = "#start-parse-button";
const cancelParseButtonId = "#stop-parse-button";
const parsingStatusTextId = "#parsing-status-text";

const chapterNavigationParser = new DOMParser();

// Both should be settable by the user in the UI
const pageNavigationSpeed = 1000; // Amount of time the program takes between clicking the next page button again (to avoid being pressed too quickly, not registering on the site)
const pageNewChapterLoadDelayMargin = 400; // Amount of time the program waits for the newly navigated chatper's text to load in (so that it read the correct content)

let chaptersParsedAmount = 0;

const noChapterSpacerString = "\n---------\n";

const ParsingStatus = {
    READY: "Ready To Parse!",
    PARSING: "Parsing...",
    DONE: "Parsing Succeeded!",
    CANCELING: "Canceling...",
    CANCELED: "Canceled.",
    ERROR: "ERROR!",
}

let currentParsingStatus;

let shouldParse = false;

document.addEventListener('DOMContentLoaded', async () => {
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

    setParsingStatus(ParsingStatus.READY);
    disableExportButton();
});

async function parseBook() {
    const parser = new DOMParser();

    const bookName = await getBookTitleName();

    let parsedBookStringArray = [];
    let parsedChapterParagraphText = "";

    while (shouldParse) {
        parsedChapterParagraphText = "";
        
        // Start parsing the (next/new) chapter
        const iframeInnerHTML = await getChapterText(); // Get the text of the current chapter we're on
        
        if (!iframeInnerHTML) {
            console.error("Couldn't find the tekst of the chapter!");
            console.warn("this is the current progress of the parsing: " + (parsedBookStringArray.join("\n\n")));

            return { success: false, resultStatus: ParsingStatus.ERROR };
        }

        const parsedDocument = parser.parseFromString(iframeInnerHTML, "text/html"); // Parse it into a DOM
        const paragraphElementsParent = parsedDocument.querySelector(".booksection"); // Get the specific booksection class to access the text

        let paragraphBodyText = "";
        for (const child of paragraphElementsParent.children) {
            const textContent = child.textContent ?? child.innerHTML;

            let isHeader = child.className.includes("chapter") || child.className.includes("part");

            if (isHeader) { // Possibly add logic later that organizes the text nicely
                parsedBookStringArray.push(`# ${textContent}`); // Add the chapter heading to the array
            } else {
                paragraphBodyText += textContent + "\n";
            }
        }

        chaptersParsedAmount++;

        const chapterTextElement = 
            paragraphElementsParent.querySelector('[class^="chapter"]') ??
            paragraphElementsParent.querySelector('[class^="part"]');


        if (chapterTextElement !== null) {
            console.log("%c Parsed chapter '" + chapterTextElement.textContent + "' " + "Counted parsed chapters: " + chaptersParsedAmount, "color: pink;");

            parsedChapterParagraphText += paragraphBodyText;
        } else {
            console.log("%c Parsed chapter (could not find valid chapter text for this chapter, falling back to adding '-' as chapter separator)", "color: magenta;");

            // Add spacers to indicate the chapter's begining/end when no chapter name is found
            parsedChapterParagraphText += noChapterSpacerString;
            parsedChapterParagraphText += paragraphBodyText;
            parsedChapterParagraphText += noChapterSpacerString;
        }

        parsedBookStringArray.push(parsedChapterParagraphText); // Add the chapter's body text to the array

        // +1 Chapter parsed
        isBookComplete = await navigateToNextChapter();

        if (isBookComplete) {
            break;
        }

        await new Promise(resolve => setTimeout(resolve, pageNewChapterLoadDelayMargin)); // Wait for the new chapter's contents to load
    }

    if (!shouldParse) {
        return { success: false, resultStatus: ParsingStatus.CANCELED };
    }

    const parsedBookString = parsedBookStringArray.join("\n\n");

    console.log("%c Chapter parsed in total: " + chaptersParsedAmount, "color: green;");
    console.log("Parsed entire book from start point to end: " + parsedBookString);

    bookInformation.name = bookName;
    bookInformation.parsedContent = parsedBookString;

    enableExportButton();

    return { success: true, resultStatus: ParsingStatus.DONE};
}

async function navigateToNextChapter() {
    console.log("%c starting to navigate to next chapter...", "color: blue;");
    const pagesLeftString = await getCurrentBookPagesLeftUntilNextChapter();

    const match = pagesLeftString.match(/\d+/);

    let pagesLeft;
    if (match !== null) {
        pagesLeft = parseInt(match[0], 10) + 1; // +1 because 0 also counts as 1 page, meaning an extra click is needed
    }

    console.log("Pages left as of user position: " + pagesLeft);

    let completionPercentage = await getBookCompletionPercentage(); // How much percent is left until completion of the book

    if (!completionPercentage) {
        console.error("Failed to find the completion percentage element!");
    }
    
    while (pagesLeft > 0 && completionPercentage != "100%") {
        
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true});

        await new Promise(resolve => setTimeout(resolve, pageNavigationSpeed)); // Wait x amount of seconds

        // Inject a function into the current tab to get the page title
        const result = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                const nextPageButton = document.querySelector(".page-switch-overlay-icon.md-button.ng-scope#right-page-btn");

                if (!nextPageButton) {
                    return { success: false, error: "Next page button not found!" };
                }

                if (nextPageButton.style.disabled === "disabled") {
                    return { success: false };
                }

                nextPageButton.click();

                return { success: true };
            }
        });

        if (result[0].result.success == false) {
            console.warn("Couldn't find the next page button or it wasn't clickable, this might happen because it didn't load quickly enough. Trying again...");

            continue; // Go to the next loop to try to find the button again
        }

        completionPercentage = await getBookCompletionPercentage(); 

        pagesLeft--;

        console.log("pages until next chapter: " + pagesLeft);
    }

    if (completionPercentage === "100%") {
        console.log("%c book is at 100%: " + completionPercentage, "color: green;");

        return true;
    }

    console.log("book is at: " + completionPercentage);

    console.log("%c Reached new chapter!", "color:purple;");

    return false;
}

async function getChapterText() {
    // Get the currently active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true});

    // Inject a function into the current tab to get the page title
    const result = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const iframe = document.querySelector("#epubContentIframe");

            if (!iframe) {
                return { error: "Iframe not found!" };
            }

            const iframeDocument = iframe.contentDocument;

            if (!iframeDocument) {
                return { error: "Could not access iframe document!" };
            }

            return {
                url: iframeDocument.location.href,
                readyState: iframeDocument.readyState,
                body: iframeDocument.body?.innerHTML,
                fullBody: document.body.innerHTML
            };
        }
    });

    return result[0].result.body;
}

async function getCurrentBookPagesLeftUntilNextChapter() {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true});

    const result = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const bookChapterPagesLeftElement = document.querySelector(".truncate-text.ng-binding.ng-scope");
            if (!bookChapterPagesLeftElement) {
                return { success: false, error: "Pages left until next chapter element not found!" };
            }

            return { success: true, pagesLeft: bookChapterPagesLeftElement.textContent };
        }
    });

    return result[0].result.success ? result[0].result.pagesLeft : null;
}

async function getBookCompletionPercentage() {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true});

    const result = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const bookCompletionPercentageElement = document.querySelector(".pageNumber.ng-binding");
            if (!bookCompletionPercentageElement) {
                return { success: false, error: "Completion percentage element not found!" };
            }

            return { success: true, completionPercentage: bookCompletionPercentageElement.textContent };
        }
    });

    return result[0].result.success ? result[0].result.completionPercentage : null;
}

async function getBookTitleName() {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true});

    const result = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const bookTitleNameElement = document.querySelector("#bookTitle .truncate-text.ng-binding");

            if (!bookTitleNameElement) {
                return { success: false, error: "Completion percentage element not found!" };
            }

            return { success: true, titleName: bookTitleNameElement.textContent };
        }
    });

    return result[0].result.success ? result[0].result.titleName : null;
}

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

function setParsingStatus(status) {
    currentParsingStatus = status;

    if (status === ParsingStatus.PARSING) {
        enableCancelParseButton();
    } else {
        disableCancelParseButton();
    }

    if (status === ParsingStatus.CANCELING) {
        disableStartParseButton();
        console.log("%c Canceling Parse...", "color: red;");
    } else {
        enableStartParseButton();
    }

    updateParsingStatusText();
}

function updateParsingStatusText() {
    const parseStatusSpan = document.createElement("span");
    parseStatusSpan.innerText = currentParsingStatus;

    switch(currentParsingStatus) {
        case ParsingStatus.READY:
            parseStatusSpan.style.color = "rgb(18, 187, 82)";
        break;
        case ParsingStatus.DONE:
            parseStatusSpan.style.color = "rgb(51, 207, 111)";
        break;
        case ParsingStatus.PARSING:
            parseStatusSpan.style.color = "rgb(132, 41, 172)";
        break;
        case ParsingStatus.CANCELING:
            parseStatusSpan.style.color = "rgb(145, 47, 52)";
        break;
        case ParsingStatus.CANCELED:
            parseStatusSpan.style.color = "rgb(142, 2, 19)";
        break;
        case ParsingStatus.ERROR:
            parseStatusSpan.style.color = "rgb(211, 34, 34)";
        break;
    }

    parsingStatusText.textContent = "Parsing Status: ";
    parsingStatusText.appendChild(parseStatusSpan);
}

async function startParsing() {
    if (shouldParse === true) { // Already Parsing
        return;
    }

    // Clear all the values, because we're starting a new parse
    resetValues();

    shouldParse = true;

    let result;
    try {
        setParsingStatus(ParsingStatus.PARSING);
        result = await parseBook(); // Start parsing the entire book from the point the user is on
    } catch (err) {
        console.warn("Something went wrong! Error: " + err.message);
        console.warn(err.stack);

        setParsingStatus(ParsingStatus.ERROR);
    }

    if (result.success === true) {
        setParsingStatus(ParsingStatus.DONE);
        shouldParse = false;

        console.log("%c Successfully parsed entire book!", "color: green;");
    } else {
        setParsingStatus(result.resultStatus);

        console.log("%c Parsing canceled/failed!", "color: red;");
    }
}

function cancelCurrentParse() {
    if (shouldParse === false) { // Isn't active
        return;
    }

    shouldParse = false;

    setParsingStatus(ParsingStatus.CANCELING);
}

function resetValues() {
    bookInformation.name = null;
    bookInformation.parsedContent = null;

    shouldParse = false;
    chaptersParsedAmount = 0;

    disableExportButton();

    currentParsingStatus = ParsingStatus.READY;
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

browser.action.onClicked.addListener((tab) => {
  // If the tab URL is not set, it is a restricted page.
  if (tab.url.startsWith("https://nubereader-epub.odilotk.es/")) {
    startParseButton.disabled = false; // Enable the button to be clickable
  } else { // If it is not the correct URL, disable the parse button
        startParseButton.disabled = true;
  }
});

// Working Time: 9.5 hours

// TODO:
// 1. Maybe add an option for the user to adjust the delay themselves within the UI to compensate for better/worse internet connections (which may affect the page reading logic)

// Stuff I learned:

// 1. ...