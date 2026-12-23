// ==UserScript==
// @name         SDB - Change Background Color for Item Type Toggle
// @version      1.0.0
// @author       zevanty
// @description  Change the background of SDB to a different color depending on the item type toggle.
// @include      /^https:\/\/www\.neopets\.com\/safetydeposit\.phtml/
// ==/UserScript==

(function() {
    'use strict';

    // CUSTOMIZE THESE VALUES
    const NP_BG_COLOR = '#FFFFFF';
    const NC_BG_COLOR = '#FFEEAF';
    const ALL_BG_COLOR = '#AFFFB0';

    // IF SET TO 'true', IT WILL CHANGE THE ITEM'S ROW COLOR AS WELL.
    const CHANGE_ROW_COLOR = false;

    let head = document.getElementsByTagName('head')[0];
    if (head) {
        let currentBgColor = NP_BG_COLOR;

        // Change the SDB background color when NC filter toggle is used.
        let mainContainer = document.getElementById('container__2020');
        let itemTypeToggle = document.querySelector('div.nptoggle');
        const observeToggle = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.target.classList && mutation.target.classList.contains('invfilter-active') && mutation.target.classList.contains('inv-nc-icon-container')) {
                    currentBgColor = NC_BG_COLOR;
                }
                else if (mutation.target.classList && mutation.target.classList.contains('invfilter-active') && mutation.target.classList.contains('inv-all-container')) {
                    currentBgColor = ALL_BG_COLOR;
                }
                else {
                    currentBgColor = NP_BG_COLOR;
                }
                mainContainer.style.backgroundColor = currentBgColor;
                updateTableRowColor(currentBgColor);
            });
        })
        observeToggle.observe(itemTypeToggle, { attributes: true, attributeOldValue: true, childList: true, subtree: true, attributeFilter: ['class'] });

        // Change the table row color to match the SDB background when user changes filters or load a new page.
        if (CHANGE_ROW_COLOR) {
            let tableBodyElem = document.getElementById('sdb-inner');
            const observeTable = new MutationObserver((mutations) => {
                updateTableRowColor(currentBgColor);
            })
            observeTable.observe(tableBodyElem, { characterData: false, attributes: false, childList: true, subtree: true });
        }

        // Sometimes, SDB is first loaded with the NC or All toggle active
        let ncToggleActive = document.querySelector('div.inv-nc-icon-container.invfilter-active');
        let allToggleActive = document.querySelector('div.inv-all-container.invfilter-active');
        if (ncToggleActive || allToggleActive) {
            if (ncToggleActive) {
                currentBgColor = NC_BG_COLOR;
            }
            else {
                currentBgColor = ALL_BG_COLOR;
            }
            mainContainer.style.backgroundColor = currentBgColor;
            updateTableRowColor(currentBgColor);
        }

        // ----- HELPER FUNCTION -----
        function updateTableRowColor(color) {
            let oddRows = document.querySelectorAll('tr.sdb-row-odd');
            oddRows.forEach((item) => {
                item.style.background = color;
            });
        }

    }
})();