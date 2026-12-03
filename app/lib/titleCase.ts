// =============================================================================
// titleCase()
// -----------------------------------------------------------------------------
// Turns "baptismal and believers class" into "Baptismal And Believers Class".
//
// Every word starts with a capital letter, the same rule the CSS applies to
// all headings (see "HEADINGS IN TITLE CASE" in app/globals.css). Used where
// the text is not a heading, such as the home page ticker.
// =============================================================================

export function titleCase(text: string): string {
  return text
    .trim()
    .split(/\s+/)
    // Capitalise the first letter and leave the rest of the word as it was,
    // so names such as "AI" or "LP132" are not lowercased by mistake.
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
