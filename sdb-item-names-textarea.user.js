// ==UserScript==
// @name         Display SDB Item Names in a Textarea
// @version      2.0.0
// @author       zevanty
// @description  Display SDB item names in a textarea. Makes it easy for copy/paste names for whatever you need to do with it.
// @include      /^https:\/\/www\.neopets\.com\/safetydeposit\.phtml/
// ==/UserScript==

(function() {
    'use strict';

    // CUSTOMIZE THESE VALUES
    const HIDE_COMMON = false;
    const HIDE_UNCOMMON = false;
    const HIDE_RARE = false;
    const HIDE_SPECIAL = false;
    const HIDE_RARITY = false;
    const HIDE_RETIRED = false;
    const HIDE_ARTIFACT = false;
    const SHOW_TEXTAREA_BY_DEFAULT = false;

    let head = document.getElementsByTagName('head')[0];
    if (head) {
        // Slider toggle copied from various sites
        let style = document.createElement('style');
        style.type = 'text/css';
        style.innerHTML = `
input:where([type="checkbox"][role="switch"]) {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  position: relative;
  color: #ccc;
  background-color: #ccc;
  font-size: inherit;
  width: 2.1em;
  height: 1.1em;
  box-sizing: content-box;
  border: 1px solid;
  border-radius: 1em;
  vertical-align: text-bottom;
  margin: auto;
  margin-left: 0.5em;
}

input:where([type="checkbox"][role="switch"])::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 0;
  transform: translate(0, -50%);
  box-sizing: border-box;
  width: 1em;
  height: 1em;
  margin: 0;
  border: 1px solid;
  border-radius: 50%;
  background-color: white;
}

input:where([type="checkbox"][role="switch"]):checked::before {
  left: 1em;
  background-color: #2196F3;
}
        `;
        head.appendChild(style);

    var script = document.createElement("script");

    script.type = "text/javascript";
    script.text = `
function toggleListDisplay() {
    var customSwitch = document.getElementById("CustomSwitch");
    var sdbListSection = document.getElementById("SDBListSection");

    if (customSwitch.checked == true){
        sdbListSection.style.display = "block";
    } else {
        sdbListSection.style.display = "none";
    }
}
    `;
        head.appendChild(script);

        let tableBodyElem = document.getElementById('sdb-inner');
        const observeTable = new MutationObserver((mutations) => {
            let itemsList = '';
            let isNC = false;
            let items = document.querySelectorAll('div.sdb-item-info');

            // NC items no longer have a rarity in SDB, so we should not hide them if opting to hide common items.
            // No need to do extra processing if common item filter is inactive.
            if (HIDE_COMMON) {
                let ncToggleActive = document.querySelector('div.inv-nc-icon-container.invfilter-active');
                if (ncToggleActive) {
                    isNC = true;
                }
            }

            for (let i = 0; i < items.length; i++) {
                let itemName = items[i].querySelector('span.sdb-item-name');
                if (!itemName) {
                    alert('Something went wrong grabbing name of item ' + (i+1));
                    continue;
                }
                itemName = itemName.innerText;

                let itemRarity = items[i].querySelector('span.sdb-item-rarity-text');
                itemRarity = (itemRarity ? itemRarity.innerText : '');

                if (!shouldIgnore(itemRarity, isNC)) {
                    itemsList += itemName + '\n';
                }
            }

            // It's okay if list is empty as that means no items (hopefully...)
            let sdbListTextarea = document.getElementById("SDBListTextArea");
            sdbListTextarea.value = itemsList;
        })
        observeTable.observe(tableBodyElem, { characterData: false, attributes: false, childList: true, subtree: true });

        let ignoreCategoriesMsg = '';
        if (HIDE_COMMON || HIDE_UNCOMMON || HIDE_RARE || HIDE_SPECIAL || HIDE_RARITY || HIDE_RETIRED || HIDE_ARTIFACT) {
            if (HIDE_COMMON) {
                ignoreCategoriesMsg += (ignoreCategoriesMsg == '' ? '' : ', ') + 'Common (r1-r74)';
            }
            if (HIDE_UNCOMMON) {
                ignoreCategoriesMsg += (ignoreCategoriesMsg == '' ? '' : ', ') + 'Uncommon (r75-r84)';
            }
            if (HIDE_RARE) {
                ignoreCategoriesMsg += (ignoreCategoriesMsg == '' ? '' : ', ') + 'Rare (r85-r100)';
            }
            if (HIDE_SPECIAL) {
                ignoreCategoriesMsg += (ignoreCategoriesMsg == '' ? '' : ', ') + 'Special (r101-r104)';
            }
            if (HIDE_RARITY) {
                ignoreCategoriesMsg += (ignoreCategoriesMsg == '' ? '' : ', ') + 'RARITY (r105-r179)';
            }
            if (HIDE_RETIRED) {
                ignoreCategoriesMsg += (ignoreCategoriesMsg == '' ? '' : ', ') + 'Retired (r180)';
            }
            if (HIDE_ARTIFACT) {
                ignoreCategoriesMsg += (ignoreCategoriesMsg == '' ? '' : ', ') + 'Artifact (r200-R250)';
            }

            ignoreCategoriesMsg = '<strong>Ignoring: </strong>' + ignoreCategoriesMsg;
}

        let switchAttr = '';
        let textareaDisplayStyle = 'none';
        if (SHOW_TEXTAREA_BY_DEFAULT) {
            switchAttr = 'checked';
            textareaDisplayStyle = 'block';
        }

        let sdbEndDesc = document.querySelector('p.sdb-header-description');
        sdbEndDesc.insertAdjacentHTML('afterend',
                                      '<label><span><strong>Show SDB List?</strong></span><input id="CustomSwitch" type="checkbox" role="switch" onclick="toggleListDisplay()" '+switchAttr+' /></label><br />' +
                                      '<div id="SDBListSection" style="display:'+textareaDisplayStyle+'">' +
                                      ignoreCategoriesMsg +
                                      '<textarea id="SDBListTextArea" rows="10" style="width:100%;display:block;border:1px solid black"></textarea><br /><hr noshade="" size="1" color="#E4E4E4">' +
                                      '</div>'
        );

        function shouldIgnore(category, isNC) {
            if (category == '') {
                // Don't hide NC items as it no longer has a rarity category in SDB
                if (HIDE_COMMON && !isNC) {
                    return true;
                }
                return false;
            }

            if (HIDE_UNCOMMON && category.match(/\(uncommon\)$/)) {
                return true;
            }
            if (HIDE_RARE && category.match(/\((very|super|ultra)?\s?rare\)$/)) {
                return true;
            }
            if (HIDE_SPECIAL && category.match(/\(special\)$/)) {
                return true;
            }
            if (HIDE_RARITY && category.match(/\((MEGA RARE|RARITY \d+)\)$/)) {
                return true;
            }
            if (HIDE_RETIRED && category.match(/\(retired\)$/)) {
                return true;
            }
            if (HIDE_ARTIFACT && category.match(/\(Artifact.+\)$/)) {
                return true;
            }

            return false;
        }
    }
})();