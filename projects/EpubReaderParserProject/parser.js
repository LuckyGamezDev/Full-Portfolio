let startParseButton;
let stopParseButton;
let exportButton;

const exportButtonId = "#export-button";
const startParseButtonId = "#start-parse-button";
const stopParseButtonId = "#stop-parse-button";

const chapterNavigationParser = new DOMParser();

// Both should be settable by the user in the UI
const pageNavigationSpeed = 500; // Amount of time the program takes between clicking the next page button again (to avoid being pressed too quickly, not registering on the site)
const pageNewChapterLoadDelayMargin = 400; // Amount of time the program waits for the newly navigated chatper's text to load in (so that it read the correct content)

let chaptersParsedAmount = 0; // Temporary counter that makes sure that we don't skip any chapters or have somehow parsed to many since parsings haven't been equal to eachother.

let shouldParse = true;

document.addEventListener('DOMContentLoaded', async () => {
    exportButton = document.querySelector(exportButtonId);
    startParseButton = document.querySelector(startParseButtonId);
    stopParseButton = document.querySelector(stopParseButtonId);

    startParseButton.addEventListener("click", startParsing);
    stopParseButton.addEventListener("click", stopCurrentParse);

    exportButton.disabled = true;
});

async function parseDocument() {
    const parser = new DOMParser();

    let parsedBookString = "";

    while (shouldParse) {
        console.log("%c Getting the new text for the new chapter. This means that we've entered a new chapter!", "color: orange");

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
            const textContent = child.textContent ?? child.innerHTML;

            isHeader = child.className.includes("chapter");

            if (isHeader) { // Possibly add logic later that organizes the text nicely

            }

            parsedBookString += textContent + "\n";
        }

        chaptersParsedAmount++;

        const chapterTextElement = paragraphElementsParent.querySelector(".chapter");
        console.log("%c Parsed chapter '" + chapterTextElement.textContent + "' " + "Counted parsed chapters: " + chaptersParsedAmount, "color: pink");

        //console.log("parsed a chapter!");

        // +1 Chapter parsed
        isBookComplete = await navigateToNextChapter();

        if (isBookComplete) {
            break;
        }

        await new Promise(resolve => setTimeout(resolve, pageNewChapterLoadDelayMargin)); // Wait for the new chapter's contents to load

        console.log("Gave book time to load its new chapter text...");
    }

    if (!shouldParse) {
        return false;
    }

    console.log("Chapter parsed in total: " + chaptersParsedAmount);
    console.log("Parsed entire book from start point to end: " + parsedBookString);
    enableExportButton();

    return true;
}

async function navigateToNextChapter() {
    console.log("starting to navigate to next chapter...");
    const pagesLeftString = await getCurrentBookPagesLeftUntilNextChapter();

    const match = pagesLeftString.match(/\d+/);

    let pagesLeft;
    if (match !== null) {
        pagesLeft = parseInt(match[0], 10) + 1; // +1 because 0 also counts as 1 page, meaning an extra click is needed
    }

    //console.log("Pages left as of user position: " + pagesLeft);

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

        //console.log("pages until next chapter: " + pagesLeft);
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

async function startParsing() {
    shouldParse = true;

    let result = false;
    try {
        result = await parseDocument(); // Start parsing the entire book from the point the user is on
    } catch (err) {
        console.warn("Something went wrong! Error: " + err);
    }

    if (result) {
        console.log("%c Successfully parsed entire book!", "color: green");
    } else {
        console.log("%c Parsing failed!", "color: red");
    }
}

function stopCurrentParse() {
    shouldParse = false;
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
// yet, giving me the error that it couldn't find the text within it, because of it not being loaded yet. With the delay, it has a little more time to load in properly. 👍

// 2. Figure out why the first parse (of 4 seconds delay) had less words in it than the second, faster parse (500ms delay) eventhough both look valid with no duplicate text found.
// What I've found out so far: The only difference between the two is that the one with the small delay is exactly the same as the slower delay one, just that it has some duplicate
// chapter text, though it doesn't seem to miss anything, just some duplicates, which is interesting, because you'd think it'd lose the chapter that it's supposed to parse.

// 3. Find out why the chapters aren't being counted as expected, resulting in duplicated parses of the same chapter/text  ❗

// 4. Make the export button actually export the parsed text to a file.

// 5. Make the export button grayed out when still parsing.

// 6. Maybe add an option for the user to adjust the delay themselves within the UI to compensate for better/worse internet connections (which may affect the page reading logic)

// Stuff I learned:

// 1.