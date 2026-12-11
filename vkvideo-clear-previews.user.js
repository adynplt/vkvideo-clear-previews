// ==UserScript==
// @name         VK Video - Clear Preview Thumbnails
// @namespace    local.vkvideo
// @version      1.6.0
// @description  Clear marked preview covers while keeping VK's notices and controls visible.
// @match        https://vkvideo.ru/*
// @match        https://m.vkvideo.ru/*
// @match        https://vk.com/*
// @match        https://www.vk.com/*
// @match        https://m.vk.com/*
// @exclude      https://*/challenge.html*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

(() => {
  'use strict';

  const card = ':is([data-video-thumb="true"], [data-testid="video_card_thumb"])';
  const overlay = '[data-testid="video_card_restriction_overlay"]';
  const clip = '[data-testid^="clips-restricted-"]';
  const cover = '[data-testid="clipcard-cover"]';
  const controls = ':is(button, a[href], input, select, textarea, summary, [role="button"], [role="link"], [tabindex], [contenteditable])';

  GM_addStyle(`
    /* Only the cover, not badges, avatars or other images in a regular card. */
    ${card}:has(${overlay}) > img:first-of-type,
    ${card}:has(${overlay}) > picture:first-of-type > img,
    ${card}:has(${overlay}) [data-video-thumb="true"] > img:first-of-type,
    ${clip} ${cover},
    ${clip} ${cover} > img:first-of-type,
    ${clip} [data-testid="clip_container_link"] > img:first-of-type {
      filter: none !important;
    }

    /* A decorative layer may contain whitespace. Leave real controls alone. */
    ${clip} ${cover} + div:not(${controls}):not(:has(*)) {
      background-color: transparent !important;
      pointer-events: none !important;
    }
    ${clip} [data-testid="clips_restriction_hide_outline"]:not(${controls}):not(:has(${controls})) {
      display: none !important;
    }

    ${card} ${overlay} {
      backdrop-filter: none !important;
      background-color: transparent !important;
    }
    ${card} ${overlay}:not(${controls}) {
      pointer-events: none !important;
    }
    ${card} ${overlay} ${controls}:not(:disabled, [aria-disabled="true"]) {
      pointer-events: auto !important;
    }
  `);
})();
