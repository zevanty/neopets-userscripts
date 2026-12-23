// ==UserScript==
// @name         Additional Navigations
// @version      2.0.0
// @author       zevanty
// @description  Add additional navigations (links) to pages except to shops for performance purposes.
// @include      /^https:\/\/(www|ncmall)\.neopets\.com\//
// @exclude      /^https:\/\/www\.neopets\.com\/objects\.phtml\?(type=shop&)?obj_type=\d+(&type=shop)?$/
// @exclude      https://www.neopets.com/haggle.phtml?*
// ==/UserScript==

(function() {
    'use strict';

    // ENTER YOUR PREFERRED PAGES HERE FOR NEW UI
    let CUSTOM_PAGES_NEW_UI = [
        // USE THE FORMAT: ['Name', 'URL path without the neopets.com domain', 'optional: full URL to an icon']
        ['Altador Cup', 'altador/colosseum/', 'https://images.neopets.com/themes/h5/basic/images/altadorcup-icon.png'],
        ['Faerie Festival', 'faeriefestival/', 'https://images.neopets.com/themes/h5/basic/images/faeriefestival-icon.png'],
        ['Festival of Fears', 'festivaloffears/', 'https://images.neopets.com/themes/h5/basic/images/fof-icon.png'],
        ['Festival of Neggs', 'neggfest/', 'https://images.neopets.com/themes/h5/basic/images/fon-icon.png'],
        ['Neopies', 'neopies/', 'https://images.neopets.com/themes/h5/basic/images/neopies-icon.png'],
        ['The Void Within', 'tvw/', 'https://images.neopets.com/themes/h5/basic/images/tvw-icon.png'],
        ['Wheel of Celebration', 'np27birthday/', 'https://images.neopets.com/themes/h5/basic/images/birthday25-icon.png'],
        ['Winter Starlight Celebration', 'winter/wintercelebration.phtml', 'https://images.neopets.com/themes/h5/basic/images/winterstarlight-icon.png'],
    ];

    // ENTER YOUR PREFERRED PAGES HERE FOR OLD UI. SAME FORMAT AS ABOVE. YOU CAN ALSO DIRECTLY ASSIGN IT TO BE THE SAME.
    let CUSTOM_PAGES_OLD_UI = CUSTOM_PAGES_NEW_UI;
    // If you want it to be different, comment or remove the previous line and uncomment the following:
    /*
    let CUSTOM_PAGES_NEW_UI = [
        // USE THE FORMAT: ['Name', 'URL path without the neopets.com domain', 'full URL to an icon']
        ['Altador Cup', 'altador/colosseum/', 'https://images.neopets.com/themes/h5/basic/images/altadorcup-icon.png'],
        ['Faerie Festival', 'faeriefestival/', 'https://images.neopets.com/themes/h5/basic/images/faeriefestival-icon.png'],
        ['Festival of Fears', 'festivaloffears/', 'https://images.neopets.com/themes/h5/basic/images/fof-icon.png'],
        ['Festival of Neggs', 'neggfest/', 'https://images.neopets.com/themes/h5/basic/images/fon-icon.png'],
        ['Neopies', 'neopies/', 'https://images.neopets.com/themes/h5/basic/images/neopies-icon.png'],
        ['The Void Within', 'tvw/', 'https://images.neopets.com/themes/h5/basic/images/tvw-icon.png'],
        ['Wheel of Celebration', 'np27birthday/', 'https://images.neopets.com/themes/h5/basic/images/birthday25-icon.png'],
        ['Winter Starlight Celebration', 'winter/wintercelebration.phtml', 'https://images.neopets.com/themes/h5/basic/images/winterstarlight-icon.png'],
    ];
    */

    // CHANGE DEFAULT ICON FOR NEW UI'S PREFERRED PAGES
    const DEFAULT_NAV_ICON = 'https://images.neopets.com/neocircles/neo_star.gif';

    let head = document.getElementsByTagName('head')[0];
    if (head) {
        let style = document.createElement('style');
        style.type = 'text/css';
        style.innerHTML = `
            .navsub-inventory-icon {
                background-image: url(https://images.neopets.com/themes/h5/common/inventory/images/inventory-chest.png);
            }
            .nav-closet-icon {
                background-image: url(https://images.neopets.com/themes/h5/basic/images/v3/customise-icon.svg);
            }
            .nav-neodeck-icon {
                /* To-Do: Find a better better icon than the one from profile page */
                background-image: url(https://images.neopets.com/icons/ul/ul_neodeck.gif);
            }
        `
        let newUI = document.querySelector('div.navsub-right__2020');
        let oldUI = document.querySelector('div#header');
        if (newUI) {
            head.appendChild(style);

            quickrefNewProfileNav();
            neodeckNewProfileNav();
            customPagesNewNav();
        }
        else if (oldUI) {
            questlogOldNav();
            customPagesOldNav();
            quickStockOldSubNav();
            galleryOldSubNav();
            stampOldNav();
        }

        /**
         * New UI: Replace profile dropdown's "My Pets" URL with the Quick Reference URL instead
         * because the Neopets logo URL already goes to the home page.
         * Only applies to NC Mall as other pages have already been updated.
         */
        function quickrefNewProfileNav() {
            let currUrl = location.toString();
            if (currUrl.includes('ncmall.neopets.com')) {
                let profilePetAnchor = document.querySelector('div#navprofiledropdown__2020 > ul > li > a');
                profilePetAnchor.setAttribute('href', 'https://www.neopets.com/quickref.phtml');
            }
        }

        /**
         * New UI: Add Neodeck option in the profile dropdown's My Albums sectiion.
         */
        function neodeckNewProfileNav() {
            let profileAlbumBlock = document.querySelector('div#profileAlbumSection');

            let navNeodeckTop = document.createElement('a');
            navNeodeckTop.setAttribute('href', 'https://www.neopets.com/games/neodeck/index.phtml');

            let navNeodeckBlock = document.createElement('li');
            navNeodeckBlock.classList.add('profile-dropdown-subsection');

            let navNeodeckIcon = document.createElement('div');
            navNeodeckIcon.classList.add('nav-neodeck-icon', 'profile-dropdown-link-icon');

            let navNeodeckText = document.createElement('h4');
            navNeodeckText.innerHTML = 'Neodeck';

            navNeodeckBlock.appendChild(navNeodeckIcon);
            navNeodeckBlock.appendChild(navNeodeckText);
            navNeodeckTop.appendChild(navNeodeckBlock);
            profileAlbumBlock.appendChild(navNeodeckTop);
        }

        /**
         * New UI: Add custom links to the Explore dropdown
         */
        function customPagesNewNav() {
            let urlPrefix = getUrlPrefix();
            let navExploreBlock = document.querySelector('div#exploredropdown__2020 > ul');

            CUSTOM_PAGES_NEW_UI.forEach(page => {
                if (page[0] != '' && page[1] != '') {
                    let iconUrlPath = (page.length > 2 && page[2] != '') ? page[2] : DEFAULT_NAV_ICON;

                    let navPageLink = document.createElement('a');
                    navPageLink.setAttribute('href', urlPrefix + page[1]);

                    let navPageBlock = document.createElement('li');

                    let navPageBlockIcon = document.createElement('div');
                    navPageBlockIcon.classList.add('dropdown-icon');
                    navPageBlockIcon.style.backgroundImage = 'url('+iconUrlPath+')';

                    let navPageBlockName = document.createElement('h4');
                    navPageBlockName.innerHTML = page[0];

                    navPageBlock.appendChild(navPageBlockIcon);
                    navPageBlock.appendChild(navPageBlockName);
                    navPageLink.appendChild(navPageBlock);
                    navExploreBlock.appendChild(navPageLink);
                }
            });
        }

        /**
         * Old UI: Add Quest Log to the Explore dropdown
         */
        function questlogOldNav() {
            appendToExploreOldNav('Quest Log', 'questlog/');
        }

        /**
         * Old UI: Add custom links to the Explore dropdown
         */
        function customPagesOldNav() {
            CUSTOM_PAGES_OLD_UI.forEach(page => {
                if (page[0] != '' && page[1] != '') {
                    appendToExploreOldNav(page[0], page[1]);
                }
            });
        }

        /**
         * Old UI: Add Quick Stock to the sub-navigation found in certain pages like shops
         */
        function quickStockOldSubNav() {
            let subNavClosetLink = document.querySelector('td.content div.medText > a:nth-of-type(9)');
            if (subNavClosetLink) {
                subNavClosetLink.insertAdjacentHTML('beforebegin', '<a href=\'/quickstock.phtml\'>Quick Stock</a> | ');
            }
        }

        /**
         * Old UI: Add Gallery to the sub-navigation found in certain pages like shops
         */
        function galleryOldSubNav() {
            let subNavEndOfMid = document.querySelector('td.content div.medText > br:nth-of-type(2)');
            if (subNavEndOfMid) {
                subNavEndOfMid.insertAdjacentHTML('beforebegin', ' | <a href=\'/gallery/index.phtml\'>Gallery</a>');
            }
        }

        /**
         * Old UI: Add Prev and Next buttons to the Stamp Album
         */
        function stampOldNav() {
            let currUrl = location.toString();
            if (/stamps\.phtml\?/.test(currUrl)) {
                let currPageNum = 0;

                // Get the current page number
                if (/type=album/.test(currUrl) && /page_id=\d+/.test(currUrl)) {
                    currPageNum = Number(currUrl.match(/page_id=(\d+)/)[1]);
                }
                // When accessed from user lookup or the new UI navigation, the URL to album cover is different
                else if (/stamps\.phtml\?(owner=|type=album)/.test(currUrl)) {
                    currPageNum = 0;
                }
                // Do nothing as it is not a valid album page.
                else {
                    return;
                }

                let stampPages = document.querySelectorAll('td.content > div > p:nth-of-type(3) > a');
                if (stampPages.length == 0) {
                    stampPages = document.querySelectorAll('td.content > p:nth-of-type(3) > a');
                    if (stampPages.length == 0) {
                        alert('Something is wrong. No stamp pages were found.');
                        return;
                    }
                }

                let prevPageNum = (currPageNum == 0 ? stampPages.length-1 : currPageNum-1);
                let prevPageUrl = stampPages[prevPageNum].getAttribute('href');
                let prevPageImg = 'https://images.neopets.com/images/pics_back.gif';
                let prevButton = document.createElement('td');
                prevButton.setAttribute('align','center');
                prevButton.innerHTML='<a href='+prevPageUrl+'><img src="'+prevPageImg+'" width="60" height="60" border="0"></a><br><b>Prev</b>';

                let nextPageNum = (currPageNum == stampPages.length-1 ? 0 : currPageNum+1);
                let nextPageUrl = stampPages[nextPageNum].getAttribute('href');
                let nextPageImg = 'https://images.neopets.com/images/pics_next.gif';
                let nextButton = document.createElement('td');
                nextButton.setAttribute('align','center');
                nextButton.innerHTML='<a href='+nextPageUrl+'><img src="'+nextPageImg+'" width="60" height="60" border="0"></a><br><b>Next</b>';

                if (currPageNum == 0) {
                    let albumCover = document.querySelector('div#content td.content > div > center:nth-of-type(2)');
                    if (albumCover == null) {
                        albumCover = document.querySelector('div#content td.content > center:nth-of-type(2)');
                        if (albumCover == null) {
                            alert('Something is wrong. Cannot find the stamp album cover.');
                            return;
                        }
                    }
                    let navRow = document.createElement('table');
                    navRow.setAttribute('width','450'); // The album cover is manually set to 450px, so doing the same here.
                    navRow.innerHTML='<tbody><tr>' +
                        '<td align="center" width="90"><a href="'+prevPageUrl+'"><img src="'+prevPageImg+'" width="60" height="60" border="0"></a><br><b>Prev</b></td>' +
                        '<td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>' +
                        '<td align="center" width="90"><a href="'+nextPageUrl+'"><img src="'+nextPageImg+'" width="60" height="60" border="0"></a><br><b>Next</b></td>' +
                        '</tr></tbody>';

                    albumCover.insertBefore(navRow, albumCover.firstChild);
                }
                else {
                    let currPageName = document.querySelector('div#content td.content > div > table td[colspan="5"]');
                    if (currPageName == null) {
                        currPageName = document.querySelector('div#content td.content > p > table td[colspan="5"]');
                        if (currPageName == null) {
                            alert('Something is wrong. Cannot find the current album name.');
                            return;
                        }
                    }
                    currPageName.setAttribute('colspan','3');

                    let currPageNameRow = currPageName.parentNode;
                    currPageNameRow.insertBefore(prevButton, currPageName);
                    currPageNameRow.insertBefore(nextButton, currPageName.nextSibling);
                }
            }
        }

        function getUrlPrefix() {
            let urlPrefix = '/';
            let currUrl = location.toString();
            if (currUrl.startsWith('https://ncmall.neopets.com/')) {
                urlPrefix = 'https://www.neopets.com/'
            }
            return urlPrefix;
        }

        function appendToExploreOldNav(name, urlPath) {
            let urlPrefix = getUrlPrefix();

            let navExploreBlock = document.querySelector('ul#template_nav > li:nth-of-type(4) > ul.dropdown');

            let navPageLink = document.createElement('a');
            navPageLink.setAttribute('href', urlPrefix + urlPath);
            navPageLink.innerHTML = '» ' + name;

            let navPageBlock = document.createElement('li');

            navPageBlock.appendChild(navPageLink);
            navExploreBlock.appendChild(navPageBlock);

        }

    }
})();