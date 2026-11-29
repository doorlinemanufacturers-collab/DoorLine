// Blog helpers: published posts, simple text formatting, FAQ text parser.
export const todayISO = () => new Date().toISOString().slice(0, 10);

export function publishedBlogs(c) {
  return (c.blogs || [])
    .filter((b) => b && b.slug && b.title && b.published !== false)
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}

export function fmtDate(d) {
  if (!d) return '';
  const x = new Date(d);
  return isNaN(x) ? '' : x.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function wordCount(text) {
  return String(text || '').trim().split(/\s+/).filter(Boolean).length;
}

// "Q: question" line, then "A: answer" lines  ->  [{ q, a }]
export function parseFaqs(text) {
  const out = [];
  let q = null;
  let a = [];
  const flush = () => { if (q && a.length) out.push({ q, a: a.join(' ').trim() }); q = null; a = []; };
  for (const raw of String(text || '').split('\n')) {
    const line = raw.trim();
    if (/^q\s*[:.)-]/i.test(line)) { flush(); q = line.replace(/^q\s*[:.)-]\s*/i, ''); }
    else if (/^a\s*[:.)-]/i.test(line)) a.push(line.replace(/^a\s*[:.)-]\s*/i, ''));
    else if (line && q) a.push(line);
  }
  flush();
  return out.slice(0, 8);
}

// "## Heading", "### Sub heading", "- bullet" lines and plain paragraphs separated by a blank line
export function blocks(body) {
  return String(body || '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .flatMap((b) => {
      const lines = b.split('\n').map((l) => l.trim()).filter(Boolean);
      const head = lines[0].match(/^(#{2,3})\s+(.*)$/);
      if (head) {
        const first = { t: head[1].length === 2 ? 'h2' : 'h3', x: head[2] };
        const rest = lines.slice(1).join('\n');
        return rest ? [first, ...blocks(rest)] : [first];
      }
      if (lines.every((l) => /^[-*]\s+/.test(l))) return [{ t: 'ul', x: lines.map((l) => l.replace(/^[-*]\s+/, '')) }];
      return [{ t: 'p', x: lines.join(' ') }];
    });
}
