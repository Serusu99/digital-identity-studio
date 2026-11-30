/* Digital Identity Studio: settings for the optional AI photo feature.
   To turn AI photos OFF for the whole site, set imageUrl to '' (the tool then uses its built-in illustrations).
   To use another image service, change imageUrl. Tokens: {prompt} {w} {h} {seed}.
   The service receives only a short description built from fixed menus (for example
   "Korean woman, fitness trainer, in a modern gym"). It never receives anything students type.
   Free keyless services can be slow, limited or change without notice. If one stops working,
   the tool automatically keeps the illustrations. */
window.DIS_CONFIG={
  // Paste your Cloudflare Worker address here, keeping the two tokens, e.g.
  // 'https://dis-images.YOURNAME.workers.dev/?prompt={prompt}&seed={seed}'
  // While this is empty, the tool uses its built-in illustrations.
  imageUrl:'https://dis-images.aibu-serdarsen.workers.dev/',/?prompt={prompt}&seed={seed}
  serviceName:'Cloudflare Workers AI (free image service run by this class)',
  portraitSize:512,
  postSize:640,
  timeoutMs:60000,
  retryDelayMs:5000
};
