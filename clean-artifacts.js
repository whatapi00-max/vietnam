// Removes conversion artifacts left in imported/licensed content:
// share+author blocks, bio paragraphs, related-article teasers with staff names,
// scale claims, squashed table headers, footnote digits, decision-card markers,
// glued FAQ questions, date stamps, missing spaces.
const fs = require('fs');

const FILES = [
  'content/page-extras.js',
  'content/fdi-market-entry.js', 'content/company-setup.js', 'content/tax-accounting.js',
  'content/labour-immigration.js', 'content/manufacturing.js', 'content/trade-customs.js',
  'content/data-technology.js', 'content/ma-transactions.js', 'content/sector-guides.js',
];

const NAMES = 'Sarah Paul|Sohaib Arshad|Colin Young|Marjorie Mendoza|Marlissa Dessy|Grace Patel|Amira Jeffrey';

function cleanAll(s) {
  const counts = {};
  const rule = (name, re, fn) => {
    s = s.replace(re, (...a) => {
      const out = fn(...a);
      if (out !== a[0]) counts[name] = (counts[name] || 0) + 1;
      return out;
    });
  };

  rule('shareBlock', /Share this[^<]*/g, () => '');
  rule('bioPara', /<p>[^<]*More from [A-Z][^<]*<\/p>/g, () => '');
  rule('relatedBlock', /<h2>More from our Vietnam coverage\.<\/h2>[\s\S]*?(?=<h2>)/g, () => '');
  rule('teaserPara', new RegExp('<p>(?:' + NAMES + ')→[^<]*</p>', 'g'), () => '');
  rule('scaleClaim', /<p>[^<]*11,700\+[^<]*<\/p>/g, () => '');
  rule('sqHeaderTbl', /<p>([^<]{1,200})<\/p>(\s*)<table class=\\?"?spec-table/g, (m, txt) => {
    if (!/[a-z)][A-Z]/.test(txt) && txt.includes(' ')) return m;
    const cells = txt.replace(/([a-z)\u2019'])([A-Z])/g, '$1\x00$2').split('\x00')
      .map(c => c.trim()).filter(Boolean);
    if (cells.length < 2) return m;
    return '<table class="spec-table"><tr>' + cells.map(c => '<th>' + c + '</th>').join('') + '</tr>';
  });
  rule('sqHeaderPipe', /<p>([^<]{1,120})<\/p>(\s*<p>[^<]*\|)/g, (m, txt, rest) =>
    /[.!?,;:|]/.test(txt) ? m
      : '<p>' + txt.replace(/([a-z])([A-Z])/g, '$1 | $2') + '</p>' + rest);
  rule('howArrow', /\s*How the [a-z][^<]{0,120}?→Decision \d+/g, () => '');
  rule('arrowDec', /→Decision \d+/g, () => '');
  rule('danglingArrow', /\s*→(?=<)/g, () => '');
  rule('decisionMark', /\s*Decision \d{2}\.?(?=<)/g, () => '');
  rule('footnote', /([a-z’'"\)])\.(\d{1,2})(?=[<'\n])/g, (m, a) => a + '.');
  rule('updatedStamp', /\s*Updated [A-Z][a-z]+ \d{1,2}, \d{4}/g, () => '');
  rule('nameEnd', new RegExp('\\. (' + NAMES + ')(?=</p>)', 'g'), () => '.');
  // staff name + title + date glued at paragraph end ("Sohaib ArshadHead of MarketingMay 27, 2026")
  rule('nameTail', new RegExp('\\s*(' + NAMES + ')[^<]{0,80}?(?=</p>)', 'g'), () => '');
  // standalone byline paragraph that is just a staff name
  rule('loneName', new RegExp('<p>(' + NAMES + ')</p>', 'g'), () => '');
  // "See how/our ... ->" link teaser glued before a "NN · " step marker
  rule('seeTeaser', /See (?:how )?our [^<]{0,60}?→(?=\d{2} · )/g, () => '');
  // "... -> Common questions" teaser glued at paragraph end
  rule('commonQTeaser', /[ \n]*[^<.]{0,100}?→Common questions(?=<\/p>)/g, () => '');
  // "Service name -> Next section" link-card teasers before a heading
  rule('navTeaser', /[ \n]*[^<.]{0,100}?→[^<]{0,100}?(?=<\/p>\s*<h)/g, () => '');
  rule('pitfall', /Common pitfall([A-Z])/g, (m, c) => '<strong>Common pitfall:</strong> ' + c);
  // glued FAQ question: "...answer.2. Question?</p>" / "...answer. Question?</p>"
  rule('gluedQ', /(<p>[^<]*[a-z\)”])\. ?(\d{1,2}\. )?([A-Z][^<]{8,160}\?)<\/p>/g,
    (m, head, num, q) => head + '.</p>\n      <p><strong>' + (num || '') + q + '</strong></p>');
  // numbered FAQ question paragraph -> bold
  rule('numQ', /<p>(\d{1,2}\. [^<]{8,160}\?)<\/p>/g,
    (m, q) => '<p><strong>' + q + '</strong></p>');
  // missing space after . ! ? before a capital letter
  rule('spaceCap', /([a-z])([.!?])([A-Z])/g, (m, a, p, c) => a + p + ' ' + c);

  return [s, counts];
}

for (const f of FILES) {
  if (!fs.existsSync(f)) continue;
  const s = fs.readFileSync(f, 'utf8');
  const [out, counts] = cleanAll(s);
  if (out !== s) fs.writeFileSync(f, out);
  console.log(f, JSON.stringify(counts));
}
