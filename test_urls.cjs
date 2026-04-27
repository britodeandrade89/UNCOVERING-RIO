const https = require('https');
const urls = [
  "https://images.unsplash.com/photo-1483729558449-99ef09a8c325",
  "https://images.unsplash.com/photo-1591888741348-18e001859841",
  "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04",
  "https://images.unsplash.com/photo-1552554746-d82c4cc31230",
  "https://images.unsplash.com/photo-1511181827495-2ebcd538fc17",
  "https://images.unsplash.com/photo-1583099956637-23b9d0b00569"
];

urls.forEach(url => {
  https.get(url, (res) => {
    console.log(`${url} -> ${res.statusCode}`);
  }).on('error', (e) => {
    console.error(`${url} -> ${e.message}`);
  });
});
