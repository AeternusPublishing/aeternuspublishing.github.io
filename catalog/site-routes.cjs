const authorMoves = {
  '/authors/younghusband/': '/authors/francis-younghusband/',
  '/authors/melliss/': '/authors/charles-john-melliss/',
  '/authors/parry/': '/authors/william-edward-parry/',
};

const englishOrigin = 'https://aeternuspublishing.com';
const legacyAuthors = [
  'ernest-thompson-seton', 'robert-montgomery-bird', 'henry-ford',
  'lady-florentia-sale', 'robert-baden-powell', 'george-washington-sears',
  'francis-parkman', 'james-hall', 'daniel-carter-beard',
  'henry-rider-haggard', 'richard-jefferies', 'charles-brockden-brown',
];
const legacyEnglish = Object.fromEntries([
  ['', '/'], ['edition/', '/editorial-method/'], ['press/', '/press/'],
  ['house/', '/about/'], ['series/', '/series/'],
  ...['anthrazit', 'gruen', 'rot', 'blau', 'bernstein', 'purpur'].map(id => [
    'series/' + id + '/', '/series/' + id + '/',
  ]),
  ...legacyAuthors.map(slug => ['authors/' + slug + '/', '/authors/' + slug + '/']),
].map(([from, to]) => ['/en/' + from, englishOrigin + to]));

const authorRoute = slug => authorMoves['/authors/' + slug + '/'] || '/authors/' + slug + '/';
const replaceLinks = (html, routes, origin) => html.replace(
  /(\b(?:href|content)=["'])([^"'?#]*\/)(?=["'?#])/g,
  (match, attribute, url) => {
    const absolute = url.startsWith(origin);
    const target = routes[absolute ? url.slice(origin.length) : url];
    if (!target) return match;
    return attribute + (absolute && target.startsWith('/') ? origin : '') + target;
  },
);

module.exports = { authorMoves, authorRoute, legacyEnglish, replaceLinks };
