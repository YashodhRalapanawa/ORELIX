/** sessionStorage key: set once the first-load intro has played this session. */
export const INTRO_SEEN_KEY = "orelix-intro-seen";

/**
 * Runs in <head> before first paint: if the intro already played this session,
 * mark <html> so CSS hides the overlay immediately (no flash on reloads).
 */
export const INTRO_HEAD_SCRIPT = `try{if(sessionStorage.getItem(${JSON.stringify(
  INTRO_SEEN_KEY
)}))document.documentElement.classList.add("intro-seen")}catch(e){}`;
