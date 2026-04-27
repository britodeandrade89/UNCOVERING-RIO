const https = require('https');

https.get('https://unsplash.com/napi/search/photos?query=rio-de-janeiro&per_page=30', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      parsed.results.forEach((r, i) => {
        console.log(`[${i}] ${r.id} : ${r.description || r.alt_description}`);
      });
    } catch(e) { console.error('Parse error'); }
  });
});
