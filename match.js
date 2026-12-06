// Voice-follow matcher. A classic script (not a module) so it loads from file://, GitHub Pages and Node.
(function () {
  const LOOKAHEAD = 40;        // how many words ahead a 2-3 word phrase may match (lets you skip a sentence)
  const SINGLE_LOOKAHEAD = 6;  // a lone word is weak evidence, so only look a little ahead

  function normalizeWord(word) {
    return word.toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]/gu, '');
  }

  // script: normalized script words. spoken: the last few normalized words heard.
  // cursor: index of the next unread script word. Returns the new cursor, never smaller.
  function findPosition(script, spoken, cursor) {
    spoken = spoken.filter(Boolean);
    for (let k = Math.min(3, spoken.length); k >= 1; k--) {
      const tail = spoken.slice(-k);
      if (k === 1 && tail[0].length < 4) break; // "the", "and", "to" match everywhere
      // Start k words back so a phrase we already matched (interim results repeat) holds the cursor
      // instead of jumping to a later repeat of the same phrase.
      const start = Math.max(0, cursor - k);
      const end = Math.min(script.length - k, cursor + (k === 1 ? SINGLE_LOOKAHEAD : LOOKAHEAD));
      for (let i = start; i <= end; i++) {
        let j = 0;
        while (j < k && script[i + j] === tail[j]) j++;
        if (j === k) return i + k;
      }
    }
    return cursor;
  }

  globalThis.normalizeWord = normalizeWord;
  globalThis.findPosition = findPosition;
})();
