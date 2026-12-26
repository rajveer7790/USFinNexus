// Offline build helper: lets `next build` run where fonts.googleapis.com is unreachable.
// Usage: NEXT_FONT_GOOGLE_MOCKED_RESPONSES=$PWD/scripts/mock-google-fonts.cjs npx next build
// For verification builds only; never set this in production configuration.
const face = (family, weight) => `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(https://fonts.gstatic.com/mock/${family.replace(/ /g, '')}-${weight}.woff2) format('woff2');unicode-range:U+0000-00FF;}`;
const css = (family, weights) => weights.map(w => face(family, w)).join('\n');
module.exports = {
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&display=swap': css('IBM Plex Mono', [400, 500, 600, 700]),
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap': css('Inter', [400, 500, 600, 700, 800, 900]),
};
