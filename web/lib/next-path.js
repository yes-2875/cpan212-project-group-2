// After login, we send the user to '/watchlists'
export function safeNextPath(next) {
  if (typeof next !== 'string') {
    return '/watchlists';
  }
  if (!next.startsWith('/') || next.startsWith('//')) {
    return '/watchlists';
  }

  // Browsers drop tabs and line breaks from a URL and read \ as /, so "/<tab>/evil.example"
  // and "/\evil.example" also turn into //evil.example. A real path never has them.
  for (const character of next) {
    if (character === '\\' || character < ' ') {
      return '/watchlists';
    }
  }
  return next;
}