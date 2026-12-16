const https = require('https');

const urls = [
  'https://www.fcbarcelona.com/en/',
  'https://fcbayern.com/en',
  'https://messi.com/en/',
  'https://www.liverpoolfc.com/',
  'https://www.topps.com/',
];

function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
      }

      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve(data));
    });

    req.setTimeout(10000, () => req.destroy(new Error('Timeout sau 10s')));
    req.on('error', reject);
  });
}

async function getTitle(url) {
  const html = await fetchHtml(url);
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!match) throw new Error('Không tìm thấy thẻ <title>');
  return match[1].trim();
}

async function main() {
  const results = await Promise.allSettled(urls.map(getTitle));

  results.forEach((result, i) => {
    if (result.status === 'fulfilled') {
      console.log(`${i + 1}. ${urls[i]}\n   Title: ${result.value}`);
    } else {
      console.log(`${i + 1}. ${urls[i]}\n   Lỗi: ${result.reason.message}`);
    }
  });
}

main();