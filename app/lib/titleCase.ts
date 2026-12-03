// =============================================================================
// titleCase()
// -----------------------------------------------------------------------------
// Turns "early risers service" into "Early Risers Service".
//
// Every word starts with a capital letter, except small joining words such as
// "and", "of" and "the" when they sit in the middle of the title. That is the
// usual rule for headings and reads better than "Business And Entrepreneurship".
// The first and last word are always capitalised.
//
// Used by the home page ticker and the skills and careers subjects, so the
// source data can stay in normal sentence case.
// =============================================================================

// Short words that stay lowercase in the middle of a title.
const SMALL_WORDS = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "of", "on", "or", "the", "to"]);

export function titleCase(text: string): string {
  const words = text.trim().split(/\s+/);

  return words
    .map((word, index) => {
      const isFirstOrLast = index === 0 || index === words.length - 1;
      const lower = word.toLowerCase();

      // Keep "and", "of", etc. lowercase unless they open or close the title.
      if (!isFirstOrLast && SMALL_WORDS.has(lower)) {
        return lower;
      }

      // Capitalise the first letter and leave the rest of the word as it was,
      // so names such as "AI" or "LP132" are not lowercased by mistake.
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}
