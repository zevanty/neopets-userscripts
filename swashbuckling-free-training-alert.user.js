// ==UserScript==
// @name         Swashbuckling Academy: Free Training Alert
// @version      1.0.0
// @author       zevanty
// @description  Displays an alert when a pet has free training at Swashbuckling Academy due to pet day.
// @match        https://www.neopets.com/pirates/academy.phtml?type=courses
// ==/UserScript==

(function() {
    'use strict';

    let head = document.getElementsByTagName('head')[0];
    if (head) {
        let options = document.querySelectorAll('select[name="pet_name"] > option');
        for (let i = 0; i < options.length; i++) {
            if (options[i].innerText.match(/\(Free!\)/)) {
                alert("One or more pets have free training!");
                break;
            }
        };
    }
})();