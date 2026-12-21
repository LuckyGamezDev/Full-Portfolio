let bookInformation = {
    name: null,
    parsedContent: null
};

const chapterNavigationParser = new DOMParser();

let chaptersParsedAmount = 0;

const commonParagraphTextSize = 16;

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

const allParserElementsReady = new Promise(resolve => {
    document.addEventListener('DOMContentLoaded', () => {
        setParsingStatus(ParsingStatus.READY);

        resolve();
    });
});

async function parseBook() {
    const parser = new DOMParser();

    const bookName = await getBookTitleName();

    let parsedBookStringArray = [];
    let parsedChapterParagraphText = "";
    let foundHeader = false;

    while (shouldParse) {
        parsedChapterParagraphText = "";
        foundHeader = false;

        // Start parsing the (next/new) chapter
        const iframeInnerHTML = await getChapterText(); // Get the text of the current chapter we're on
        
        if (!iframeInnerHTML) {
            console.error("Couldn't find the tekst of the chapter!");
            console.warn("this is the current progress of the parsing: " + (parsedBookStringArray.join("\n\n")));

            return { success: false, resultStatus: ParsingStatus.ERROR };
        }

        const parsedDocument = parser.parseFromString(iframeInnerHTML, "text/html"); // Parse it into a DOM
        const parsedDocumentBody = parsedDocument.body;

        // Get the specific div to access the text (may differ per book, meaning some might not have a div)
        const paragraphElementsParent = parsedDocumentBody.querySelector("div") ?? parsedDocumentBody;

        let paragraphBodyText = "";
        for (const child of paragraphElementsParent.children) {
            const textContent = child.textContent ?? child.innerHTML;

            if (!foundHeader) {
                let isHeader = /^H[1-6]$/.test(child.nodeName);

                if (!isHeader) {
                    isHeader = parseFloat(child.style.fontSize) > commonParagraphTextSize;

                    if (isHeader) {
                        console.log("Detected header with the help of font size!");
                    
                        foundHeader = true;

                        parsedBookStringArray.push(`# ${textContent}`); // Add the chapter heading to the array
                    } else { // If it's still not a header, add it as normal text
                        paragraphBodyText += textContent + "\n";
                    }
                }
            } else { // Already found the header, so don't bother doing checks
                paragraphBodyText += textContent + "\n";
            }
        }  

        chaptersParsedAmount++;

        let chapterTextElement = paragraphElementsParent.querySelector(":is(h1, h2, h3, h4, h5, h6)");

        if (chapterTextElement === null) {
            console.log("%c Didn't find any header elements, trying by font size...", "color:gray;");

            const elements = [...paragraphElementsParent.querySelectorAll("*")];

            const matchingElements = elements.filter(element => {
                const fontSize = parseFloat(element.style.fontSize);

                return fontSize > commonParagraphTextSize;
            });

            if (matchingElements.length === 1) { // We don't know what all these could be, so we won't try to guess which one is the header (if any)
                chapterTextElement = matchingElements[0];

                console.log("%c Found a singular element that has a greater font size, meaning it's almost certainly the header! Applying header to this text", "color:green;");

            } else {
                chapterTextElement = null;

                console.log("%c There were more than/less than one element found with a greater font size than the default paragraph size, meaning the search failed!", "color:orange;");

                if (matchingElements.length > 1) {
                    console.log("greater");
                } else {
                    console.log("smaller");
                }
            }
        }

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

        await new Promise(resolve => setTimeout(resolve, currentNewChapterLoadDelay)); // Wait for the new chapter's contents to load
    }

    const parsedBookString = parsedBookStringArray.join("\n\n");

    if (!shouldParse) {
        // Still add the parsed content to the bookInformation property so that the user can still access it eventhough it was canceled/failed
        bookInformation.name = bookName;
        bookInformation.parsedContent = parsedBookString;

        return { success: false, resultStatus: ParsingStatus.CANCELED };
    }

    console.log("%c Chapter parsed in total: " + chaptersParsedAmount, "color: green;");
    console.log("Parsed entire book from start point to end: " + parsedBookString);

    bookInformation.name = bookName;
    bookInformation.parsedContent = parsedBookString;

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

        await new Promise(resolve => setTimeout(resolve, currentPageNavigationSpeed)); // Wait x amount of seconds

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

        enableExportButton(); // Enable the export button so that the user can export the parsings

        console.log("%c Successfully parsed entire book!", "color: green;");
    } else {
        setParsingStatus(result.resultStatus);

        enableExportButton(); // Enable the button anyway so that the user can download whatever HAS been succesfully parsed

        console.log("%c Parsing canceled/failed!", "color: red;");
        console.log("Managed to parse: \n" + bookInformation.parsedContent);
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