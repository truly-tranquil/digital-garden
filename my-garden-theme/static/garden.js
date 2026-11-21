/* Entry point: loads the page behaviour modules after the DOM is parsed. */

import { initTheme } from "./js/theme.js";
import { initLook } from "./js/look.js";
import { initSearch } from "./js/search.js";
import { initNav } from "./js/nav.js";
import { initHeader } from "./js/header.js";
import { initSprout } from "./js/sprout.js";
import { initReadAloud } from "./js/readaloud.js";
import { initTop } from "./js/top.js";
import { initTrail } from "./js/trail.js";
import { initMap } from "./js/map.js";

/* The icon files are fixed-colour line art, so an <img> cannot inherit text
   colour and would vanish on the dark looks. Swap each one for a masked
   span that paints in currentColor (the gallery tints it with the accent). */
function initIconMasks() {
  document.querySelectorAll("img.icon").forEach((image) => {
    const icon = document.createElement("span");
    icon.className = "icon icon-mask";
    if (image.alt) {
      icon.setAttribute("role", "img");
      icon.setAttribute("aria-label", image.alt);
    } else {
      icon.setAttribute("aria-hidden", "true");
    }
    const mask = `url("${image.currentSrc || image.src}") center / contain no-repeat`;
    icon.style.mask = mask;
    icon.style.webkitMask = mask;
    image.replaceWith(icon);
  });
}

initTheme();
initLook();
initSearch();
initNav();
initHeader();
initSprout();
initReadAloud();
initTop();
initTrail();
initMap();
initIconMasks();
