// popup.js general purpose is actual logic/implementation of HTML format
// all of this takes place within the extensions screen (not in the webpage)


// want to impelement html page which has: 
// - duck-status (text)
// - toggle-duck (button)
// first create local vars to actually store duck-staus and toggle-duck
const duckStatus = document.getElementById("duck-status");
const toggleDuck = document.getElementById("toggle-duck");

// function to switch the text of both variables if user clicks button
function changeDisplay(status) {
    if (status) {
        duckStatus.textContent = "Duck is visible on browser";
        toggleDuck.textContent = "Hide Duck";
    } else {
        duckStatus.textContent = "Duck is not visible on browser";
        toggleDuck.textContent = "Show Duck";
    }
}

// initial staus of duck changes the display
chrome.storage.local.get({duckVisible: true}, function(result) {
    const duckVisible = result.duckVisible;
    changeDisplay(duckVisible);
});

// want to constantly be listening for if user clicked button,
// if they do we need to change status of both and store
toggleDuck.addEventListener("click", function () {
    chrome.storage.local.get({duckVisible: true}, function(result) {
        const nextDuckVisible = !result.duckVisible;
        chrome.storage.local.set({duckVisible: nextDuckVisible}, function(result) {
            changeDisplay(nextDuckVisible);
        });
    });
});