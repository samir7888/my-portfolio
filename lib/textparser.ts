export function textParser(text: string): string {
  if (!text) return "";

  let parsedText = text;

  // 1. Replace literal "\n" strings (e.g. from JSON escape sequences) with actual newline characters
  parsedText = parsedText.replace(/\\n/g, '\n');

  // 2. Remove markdown bold and italic tags (**, __, *, _)
  parsedText = parsedText.replace(/(\*\*|__)(.*?)\1/g, '$2');
  parsedText = parsedText.replace(/(\*|_)(.*?)\1/g, '$2');

  // 3. Remove markdown headers (e.g., "### Header" -> "Header")
  parsedText = parsedText.replace(/^#+\s+/gm, '');

  // 4. Remove markdown blockquotes (e.g., "> Quote" -> "Quote")
  parsedText = parsedText.replace(/^>\s+/gm, '');

  // 5. Remove inline code backticks and code blocks
  parsedText = parsedText.replace(/```[\s\S]*?```/g, (match) => {
    // Strip the backticks and optional language identifier
    return match.replace(/```[a-z]*\n?/g, '').replace(/```/g, '');
  });
  parsedText = parsedText.replace(/`/g, ''); // Inline code

  // 6. Remove bullet points if needed (optional, uncomment if you want them gone)
  // parsedText = parsedText.replace(/^-\s+/gm, '');

  // 7. Clean up multiple consecutive newlines and extra spaces
  parsedText = parsedText.replace(/\n{3,}/g, '\n\n');
  parsedText = parsedText.trim();

  return parsedText;
}