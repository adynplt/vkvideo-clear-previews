# VK Video Clear Previews

Tampermonkey userscript that removes the blur/censor treatment from video and
clip previews on VK, VK Video, and their mobile sites. The player's age
warning stays: the **Watch** button is never pressed, so playback only starts
when you click it.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open `vkvideo-clear-previews.user.js` and click **Raw**; Tampermonkey offers to install it.
3. Reload any VK page.

## What it clears

| Surface | Change |
| --- | --- |
| Video cards (`data-video-thumb`) | thumbnail blur removed, hide icon hidden |
| Restricted player cover | backdrop blur and dark veil removed, warning text hidden, **Watch** left clickable |
| Clips grid (desktop) | cover blur, dim layer and age-restricted notice hidden |
| Clips grid (mobile) | same covers, via `clip_container_link` |
| Mobile video cards | thumbnail blur, overlay veil and overlay title hidden |

## Scope and limits

- CSS only (`GM_addStyle`); no network requests, no automatic clicks.
- Desktop and mobile hosts: `vkvideo.ru`, `m.vkvideo.ru`, `vk.com`, `www.vk.com`, `m.vk.com`.
- Selectors follow VK's current `data-testid` attributes; a VK redesign may need an update.
- It changes what a page displays, not what VK serves or what your account is allowed to see.

## License

MIT
