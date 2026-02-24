const https = require('https');

// CHANGE THIS to your deployed API URL
const API_URL = 'https://serverless-api-teal.vercel.app/api/auth/signin';

console.log('\n🔍 Debugging API Response...\n');
console.log(`Testing: ${API_URL}/api/auth/signin\n`);

const signInData = JSON.stringify({
  email: 'admin@example.com',
  password: 'admin123'
});

const urlObj = new URL(`${API_URL}/api/auth/signin`);

const options = {
  hostname: urlObj.hostname,
  path: urlObj.pathname,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(signInData)
  }
};

const req = https.request(options, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  console.log(`Status Message: ${res.statusMessage}`);
  console.log(`Headers:`, res.headers);
  console.log('\n--- Response Body ---');
  
  let body = '';
  
  res.on('data', (chunk) => {
    body += chunk;
  });
  
  res.on('end', () => {
    console.log(body);
    console.log('--- End of Response ---\n');
    
    try {
      const parsed = JSON.parse(body);
      console.log('✅ Response is valid JSON');
      console.log('Parsed:', JSON.stringify(parsed, null, 2));
    } catch (e) {
      console.log('❌ Response is NOT valid JSON');
      console.log('Error:', e.message);
    }
  });
});

req.on('error', (err) => {
  console.log('❌ Request Error:', err.message);
});

req.write(signInData);
req.end();