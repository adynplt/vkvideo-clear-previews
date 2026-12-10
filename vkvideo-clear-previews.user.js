// ==UserScript==
// @name         VK Video - Clear Preview Thumbnails
// @namespace    local.vkvideo
// @version      1.5.0
// @description  Clear video previews on VK and VK Video without starting playback.
// @match        https://vkvideo.ru/*
// @match        https://m.vkvideo.ru/*
// @match        https://vk.com/*
// @match        https://www.vk.com/*
// @match        https://m.vk.com/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

GM_addStyle(`
  :is([data-video-thumb="true"], [data-testid="video_card_thumb"], [data-testid="clip_container_link"]) img,
  [data-testid^="clips-restricted-"] [data-testid="clipcard-cover"] {
    filter: none !important;
  }
  [data-testid^="clips-restricted-"] [data-testid="clipcard-cover"] + div:empty {
    background-color: transparent !important;
  }
  [data-testid^="clips-restricted-"] [data-testid="clips_restriction_hide_outline"] {
    opacity: 0 !important;
  }
  [data-testid="video_card_restriction_overlay"] {
    backdrop-filter: none !important;
    background-color: transparent !important;
  }
  [data-testid="video_card_thumb"] [data-testid="video_card_restriction_overlay_title"],
  [data-testid="video_card_restriction_overlay"] svg[class*="vkuiIcon--hide_outline_"] {
    visibility: hidden !important;
  }
  [data-testid="video_card_restriction_overlay"]:has(button[data-testid="video_player_restriction_button"]:enabled) > div:has(.vkuiSubhead__host):not(:has(button)) {
    display: none !important;
  }
`);
