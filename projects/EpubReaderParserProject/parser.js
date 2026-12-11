let exportButton;
const exportButtonId = "#parse-button";

const chapterNavigationParser = new DOMParser();

const pageNavigationSpeed = 1000;

document.addEventListener('DOMContentLoaded', async () => {
    exportButton = document.querySelector(exportButtonId);

    exportButton.disabled = true;

    try {
        await parseDocument(); // Start parsing the entire book from the point the user is on
    } catch (err) {
        console.warn("Something went wrong! Error: " + err);
    }
});

async function parseDocument() {

    const parser = new DOMParser();

    let parsedBookString = "";

    while (true) {
        // Start parsing the (next/new) chapter
        const iframeInnerHTML = await getChapterText(); // Get the text of the current chapter we're on
        
        if (!iframeInnerHTML) {
            console.error("Couldn't find the tekst of the chapter!");
            console.warn("this is the current progress of the parsing: " + parsedBookString);

            return;
        }

        const parsedDocument = parser.parseFromString(iframeInnerHTML, "text/html"); // Parse it into a DOM
        const paragraphElementsParent = parsedDocument.querySelector(".booksection"); // Get the specific booksection class to access the text

        for (const child of paragraphElementsParent.children) {
            const textContent = child.innerHTML;

            isHeader = child.style.fontSize == 20

            if (isHeader) { // Possibly add logic later that organizes the text nicely

            }

            parsedBookString += textContent + "\n";
        }

        console.log("parsed (first) chapter!");

        // +1 Chapter parsed
        isBookComplete = await navigateToNextChapter();

        if (isBookComplete) {
            break;
        }
    }

    console.log("Parsed entire book from start point to end: " + parsedBookString);
    enableExportButton();
}

async function navigateToNextChapter() {
    console.log("starting to navigate to next chapter...");
    const pagesLeftString = await getCurrentBookPagesLeftUntilNextChapter();
    console.log("Got the pages left inner HTML.");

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

                nextPageButton.click();

                return { success: true };
            }
        });

        console.log("Next page clicking result: " + result[0].result.success);

        completionPercentage = await getBookCompletionPercentage(); 

        pagesLeft--;
        console.log("pages until next chapter: " + pagesLeft);
    }

    if (completionPercentage === "100%") {
        console.log("book is at 100%: " + completionPercentage);

        return true;
    }

    console.log("book is at: " + completionPercentage);

    console.log("Reached new chapter!");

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

            return { success: true, completionPercentage: bookCompletionPercentageElement.innerHTML };
        }
    });

    return result[0].result.success ? result[0].result.completionPercentage : null;
}

function enableExportButton() {
    exportButton.disabled = false;
}

function disableExportButton() {
    exportButton.disabled = true;
}

browser.action.onClicked.addListener((tab) => {
  // If the tab URL is not set, it is a restricted page.
  if (tab.url.startsWith("https://nubereader-epub.odilotk.es/")) {
    browser.scripting.executeScript({
      target: { tabId: tab.id },
      func: enableExportButton
    });
  } else { // If it is not the correct URL, disable the parse button
        disableExportButton();
  }
});

// Working Time: 4 hours

// Stuff I learned:

// 1. That when accessing classes/ids of elements with CSS with the querySelector, for example, that when accessing an element which inherits multiple classes that you need to
// connected the classes with dots instead of leaving spaces between them. Leaving spaces between them means classes within classes, so the class within the class specified before it
// Same goes for accessing an element with a certain class + id. You NEED to connect that id to the class name with no space in between, because if you leave a space in between, the
// query will search for a child within that class with that ID.

// 2. How to access the DOM of the site the user is currently on with the extension enabled/open

// 3. That when you save the full body of the site the user is on, for example, or an element of the page the user is on, that if you access it's value when the value has been
// changed on the page, you won't get the new value, since it's a copy of the original body/element (which is obvious but I didn't notice this at first)

// 4. That when you try to wait in a while loop with the setTimeout function, that you musn't do it by running the code in an anonymous function within that setTimeout function, since
// looping will continue, spamming callbacks. Instead, you should create a promise for the setTimeout()