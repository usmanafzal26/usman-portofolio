// True when a link still holds one of the template placeholders.
export const isPlaceholderUrl = (u = '') => !u || /your-handle|example\.com|your\.email/i.test(u);

// Turns [bracketed text] into a visibly highlighted placeholder span.
// Input is trusted content from /src/data, so it is escaped first.
export const phify = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\[([^\]]+)\]/g, '<span class="ph" title="Placeholder — edit in src/data">[$1]</span>');

export const hasBracket = (s = '') => /\[[^\]]+\]/.test(s);

// **bold** markup → <strong>, with HTML escaped. For trusted copy in /src/data.
export const md = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

// Replaces {name} tokens with values.
export const fill = (s = '', vars = {}) => String(s).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
