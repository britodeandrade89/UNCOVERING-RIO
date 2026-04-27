const https = require('https');

https.get('https://unsplash.com/s/photos/rio-de-janeiro', {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  }
}, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const matches = data.match(/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g);
    if(matches){
        const unique = [...new Set(matches)];
        unique.slice(0, 30).forEach(m => console.log(m));
    }
  });
});
