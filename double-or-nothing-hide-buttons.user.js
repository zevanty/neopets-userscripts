// ==UserScript==
// @name         Double or Nothing: Hide Collect and Return Buttons
// @version      1.0.0
// @author       zevanty
// @description  Button to hide the collect and return buttons in Double or Nothing so you can mindlessly click without accidentally ending early. Exception will be if you want to stop after winning a certain amount.
// @include      /^https:\/\/www\.neopets\.com\/medieval\/doubleornothing\.phtml\?/
// ==/UserScript==

(function() {
    'use strict';

    // Replace this value with the minimum NP amount before the collect button will appear.
    // Note that avatar requires at least 320 NP.
    const MINIMUM_NP = 320;

    let head = document.getElementsByTagName('head')[0];
    if (head) {
        let inputs = document.querySelectorAll('form[action="process_doubleornothing.phtml"] > input[type="submit"], form[action="index_castle.phtml"] > input[type="submit"]');
        for (let i = 0; i < inputs.length; i++) {
            let buttonLabel = inputs[i].getAttribute('value');

            if (buttonLabel != null) {
                // Hide the return button
                if (buttonLabel == 'Back to the Castle') {
                    inputs[i].style.setProperty('display','none','important');
                    break;
                }
                // Hide the collect button if minimum NP threshold is not met
                else if (buttonLabel.match(/^Collect Your Winnings/)) {
                    let collectNP = Number(buttonLabel.replace(/^.* (\d+) .*$/, '$1'));
                    if (collectNP < MINIMUM_NP) {
                        inputs[i].style.setProperty('display','none','important');
                    }
                    break;
                }
            }
        };
    }
})();