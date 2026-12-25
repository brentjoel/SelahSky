// The BSB source puts a psalm's title at the start of verse 1. KJV, WEB and ASV files leave titles out,
// so the readings do too. Exact titles, never a pattern, so no word of a verse can be cut by mistake.
export const bsbPsalmTitles = {
  "Psalm 13:1": "For the choirmaster. A Psalm of David. ",
  "Psalm 23:1": "A Psalm of David. ",
  "Psalm 27:1": "Of David. ",
  "Psalm 40:1": "For the choirmaster. A Psalm of David. ",
  "Psalm 42:1": "For the choirmaster. A Maskil of the sons of Korah. ",
  "Psalm 46:1": "For the choirmaster. Of the sons of Korah. According to Alamoth. A song. ",
  "Psalm 62:1": "For the choirmaster. According to Jeduthun. A Psalm of David. ",
  "Psalm 63:1": "A Psalm of David, when he was in the Wilderness of Judah. ",
  "Psalm 77:1": "For the choirmaster. According to Jeduthun. A Psalm of Asaph. ",
  "Psalm 103:1": "Of David. ",
};

/** `verse` is a single source key such as "Psalm 23:1". */
export function withoutPsalmTitle(verse, text) {
  const title = bsbPsalmTitles[verse];
  return title && text.startsWith(title) ? text.slice(title.length) : text;
}
