(() => {
    const DUCK_ID = "productivity-duck";
    
    // ensureDuck() creates duck image
    function ensureDuck () {
        if (document.getElementById(DUCK_ID)) {
            return;
        }

        const duck = document.createElement("img");
        // must use chrome.runtime.getURL because its a chrome extension
        duck.src = chrome.runtime.getURL("images/duck_100.png");  
        duck.id = DUCK_ID;
        duck.alt = "Productivity Duck Image";

        document.body.appendChild(duck);

        Object.assign(duck.style, {
            position: "fixed",
            right: "16px",
            bottom: "16px",
            height: "100px",
            width: "100px",
            zIndex: "2147483647",
            pointerEvents: "none",
            userSelect: "none"
        });
    }

    // checks if changes were made to server
    const duckWatcher = new MutationObserver(() => {
        ensureDuck();
    });

    ensureDuck();

    // constantly check the page so if it it changed, duck is re-applied
    duckWatcher.observe(document.body, {
        childList: true,
        subtree: true
    });

})();
