let exportButton;
const exportButtonId = "#parse-button";

const chapterNavigationParser = new DOMParser();

const pageNavigationSpeed = 2000;

let chaptersParsedAmount = 0; // Temporary counter that makes sure that we don't skip any chapters or have somehow parsed to many since parsings haven't been equal to eachother.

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

        chaptersParsedAmount++;
        console.log("parsed a chapter!");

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

        await new Promise(resolve => setTimeout(resolve, 400)); // Wait for the page counter to update
    }

    if (completionPercentage === "100%") {
        console.log("book is at 100%: " + completionPercentage);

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

// Working Time: 5 hours

// TODO:
// 1. Figure out why the implemented delay before going into the next while loop (which then also has another timeout) fixes the problem where it can't read the next chapter
// Theory as to why that delay solves the problem: I think that there's a very big possiblity that because of the problem only occuring when switching to a new chapter, the delay
// Is only helping to resolve that issue specifically, not the page switching itself. When the last page is turned, into the new chapter, the loop gets exited because no more
// pages are left to switch (because the previous chapter is over), it exits the loop because of this, without the delay being triggered that is usually triggered to prevent the
// pages from switching too fast. Because of the additionally delay being at the end of the loop, that delay does get run one last time in the last loop, before exiting, meaning
// It waites a bit before returning a result. That means that the program takes slightly longer to get the new chapter's text (which is handled in the main loop outside of the
// page flipping function loop), which is handled with an imap, meaning the text has to be pulled from a source and loaded in. Without the delay, it might not be loaded properly
// yet, giving me the error that it couldn't find the text within it, because of it not being loaded yet. With the delay, it has a little more time to load in properly.

// 2. Figure out why the first parse (of 4 seconds delay) had less words in it than the second, faster parse (500ms delay) eventhough both look valid with no duplicate text found.

// 3. Make the export button actually export the parsed text to a file.

// 4. Make the export button grayed out when still parsing.

// 5. Maybe add an option for the user to adjust the delay themselves within the UI to compensate for better/worse internet connections (which may affect the page reading logic)

// Stuff I learned:

// 1. That you're able to give console logs a color/styling with the '%c' syntax