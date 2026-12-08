/* Article registry loader for TTH Business.
 * Articles live in content/<category>.js — one file per category.
 * Each entry: { slug, cat, cardT, cardD, title, h1, lead, body, ctaH2?, ctaP? }
 * body = raw inner HTML placed inside .prose (h2/p/ul/li/.note).
 * cat must match a key in CATS in generate.js.
 * All copy is original; regulatory references are stated generally.
 */
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'content');
const EXTRA_ARTICLES = fs.readdirSync(DIR)
  .filter((f) => f.endsWith('.js') && f !== 'page-extras.js')
  .flatMap((f) => require(path.join(DIR, f)))
  .filter((a) => a && a.slug);

module.exports = { EXTRA_ARTICLES };
