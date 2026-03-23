(() => {
    const DUCK_ID = "productivity-duck";
    let duckVisible = true;
    
    // ensureDuck() creates duck image
    function ensureDuck () {
        if (!duckVisible) {
            return;
        }

        if (document.getElementById(DUCK_ID)) {
            return;
        }

        const duckContainer = document.body || document.documentElement;
        if (!duckContainer) {
            return;
        }

        const duck = document.createElement("img");
        // must use chrome.runtime.getURL because its a chrome extension
        duck.src = chrome.runtime.getURL("images/duck_100.png");  
        duck.id = DUCK_ID;
        duck.alt = "Productivity Duck Image";

        duckContainer.appendChild(duck);

        Object.assign(duck.style, {
            position: "fixed",
            right: "16px",
            bottom: "16px",
            height: "150px",
            width: "150px",
            zIndex: "2147483647",
            pointerEvents: "none",
            userSelect: "none"
        });
    }

    function removeDuck() {
        const duck = document.getElementById(DUCK_ID);
        if (duck) {
            duck.remove();
        }
    }

    function applyDuckVisibility(nextDuckVisible) {
        duckVisible = nextDuckVisible;

        if (duckVisible) {
            ensureDuck();
            return;
        }

        removeDuck();
    }

    // checks if changes were made to server
    const duckWatcher = new MutationObserver(() => {
        ensureDuck();
    });

    function startDuckWatcher() {
        const watchTarget = document.body || document.documentElement;
        if (!watchTarget) {
            return false;
        }

        duckWatcher.observe(watchTarget, {
            childList: true,
            subtree: true
        });

        return true;
    }

    chrome.storage.local.get({ duckVisible: true }, ({ duckVisible: storedDuckVisible }) => {
        applyDuckVisibility(storedDuckVisible);
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== "local" || !changes.duckVisible) {
            return;
        }

        applyDuckVisibility(changes.duckVisible.newValue);
    });

    // constantly check the page so if it it changed, duck is re-applied
    if (!startDuckWatcher()) {
        document.addEventListener("DOMContentLoaded", () => {
            startDuckWatcher();
            ensureDuck();
        }, { once: true });
    }

})();
