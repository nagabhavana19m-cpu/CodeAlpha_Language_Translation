
const inputText = document.getElementById("inputText");

const outputText = document.getElementById("outputText");

const sourceLanguage = document.getElementById("sourceLanguage");

const targetLanguage = document.getElementById("targetLanguage");

const translateButton = document.getElementById("translateButton");

const copyButton = document.getElementById("copyButton");

const clearButton = document.getElementById("clearButton");

const swapButton = document.getElementById("swapButton");

const status = document.getElementById("status");


// TRANSLATION FUNCTION

translateButton.addEventListener("click", async function () {

    const text = inputText.value.trim();

    const source = sourceLanguage.value;

    const target = targetLanguage.value;

    if (!text) {
        status.textContent = "Please enter some text!";
        return;
    }

    if (source === target) {
        status.textContent = "Please select different languages!";
        return;
    }

    translateButton.disabled = true;

    translateButton.textContent = "TRANSLATING...";

    status.textContent = "Please wait...";

    try {

        const url = new URL(
            "https://api.mymemory.translated.net/get"
        );

        url.searchParams.set("q", text);

        url.searchParams.set(
            "langpair",
            source + "|" + target
        );

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Translation service unavailable.");
        }

        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(
                data.responseDetails || "Translation failed."
            );
        }

        outputText.value = data.responseData.translatedText;

        status.textContent = "Translation completed successfully!";

    }

    catch (error) {

        status.textContent = error.message;

    }

    finally {

        translateButton.disabled = false;

        translateButton.textContent = "✦ TRANSLATE TEXT";

    }

});


// COPY BUTTON

copyButton.addEventListener("click", async function () {

    if (!outputText.value.trim()) {

        status.textContent = "Nothing to copy!";

        return;

    }

    try {

        await navigator.clipboard.writeText(outputText.value);

        status.textContent = "Text copied successfully!";

    }

    catch (error) {

        status.textContent = "Unable to copy text.";

    }

});


// CLEAR BUTTON

clearButton.addEventListener("click", function () {

    inputText.value = "";

    outputText.value = "";

    status.textContent = "Text cleared successfully!";

});


// SWAP LANGUAGES

swapButton.addEventListener("click", function () {

    const temp = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;

    targetLanguage.value = temp;

});
