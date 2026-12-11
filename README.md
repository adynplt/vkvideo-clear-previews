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
| Marked video cards (desktop and mobile) | Cover and backdrop blur removed; warning text and controls stay visible |
| Restricted clips | Cover blur, decorative dim layer and non-interactive hide icon removed |
| Ordinary cards | No changes |

## Scope and limits

- CSS only (`GM_addStyle`); no network requests, no automatic clicks.
- Desktop and mobile hosts: `vkvideo.ru`, `m.vkvideo.ru`, `vk.com`, `www.vk.com`, `m.vk.com`.
- Verification pages (`/challenge.html`) are excluded.
- Selectors follow VK's current `data-testid` attributes; a VK redesign may need an update.
- It changes what a page displays, not what VK serves or what your account is allowed to see.

## License

MIT
