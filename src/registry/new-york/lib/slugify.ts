/**
 * Convert a string to a URL-friendly slug.
 * @param text - The text to slugify.
 * @param options - Configuration options for slugification.
 * @param options.separator - Character to use as separator (default: '-').
 * @param options.lowercase - Whether to convert to lowercase (default: true).
 * @param options.strict - Whether to use strict mode (default: false).
 * @returns A URL-friendly slug.
 */

export function slugify(
  text: string,
  options: {
    separator?: string
    lowercase?: boolean
    strict?: boolean
  } = {}
): string {
  const { separator = "-", lowercase = true, strict = false } = options

  if (!text || typeof text !== "string") {
    return ""
  }

  // The separator can be any string, so escape it before using it in a RegExp,
  // and insert it with a function so that "$" is not treated as a pattern.
  const escaped = separator.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const insertSeparator = () => separator

  let slug = text.toString()

  // Convert to lowercase if specified
  if (lowercase) {
    slug = slug.toLowerCase()
  }

  // Replace accented characters with their base equivalents
  slug = slug.normalize("NFD").replace(/\p{M}/gu, "")

  if (strict) {
    // Strict mode: only keep alphanumeric characters and separators
    slug = slug.replace(/[^a-zA-Z0-9]/g, insertSeparator)
  } else {
    // Standard mode: replace spaces and special characters
    slug = slug
      .replace(/[^\w\s-]/g, "") // Remove special characters except word chars, spaces, and hyphens
      .replace(/[\s_-]+/g, insertSeparator) // Replace spaces, underscores, and multiple hyphens with separator
  }

  if (separator) {
    slug = slug
      .replace(new RegExp(`^(?:${escaped})+|(?:${escaped})+$`, "g"), "") // Remove leading/trailing separators
      .replace(new RegExp(`(?:${escaped})+`, "g"), insertSeparator) // Collapse multiple separators
  }

  return slug
}
