const https = require('https');

const API_URL = 'https://serverless-api-teal.vercel.app';

console.log('\n🧪 Testing Authentication API...\n');

async function testAPI() {
  let token = '';

  // Test 1: Sign In
  console.log('1️⃣  Testing Sign In...');
  try {
    const signInData = JSON.stringify({
      email: 'admin@example.com',
      password: 'admin123'
    });

    const signInResponse = await makeRequest('POST', `${API_URL}/api/auth/signin`, signInData);
    
    if (signInResponse.success) {
      token = signInResponse.data.token;
      console.log('   ✅ Sign In successful');
      console.log(`   Token: ${token.substring(0, 20)}...`);
      console.log(`   User: ${signInResponse.data.user.name} (${signInResponse.data.user.role})\n`);
    } else {
      console.log('   ❌ Sign In failed:', signInResponse.message);
      return;
    }
  } catch (error) {
    console.log('   ❌ Sign In error:', error.message);
    return;
  }

  // Test 2: Verify Token
  console.log('2️⃣  Testing Token Verification...');
  try {
    const verifyResponse = await makeRequest('GET', `${API_URL}/api/auth/verify`, null, token);
    
    if (verifyResponse.success) {
      console.log('   ✅ Token is valid');
      console.log(`   User: ${verifyResponse.data.user.name}\n`);
    }
  } catch (error) {
    console.log('   ❌ Verification error:', error.message);
  }

  // Test 3: Profile
  console.log('3️⃣  Testing Profile Access...');
  try {
    const profileResponse = await makeRequest('GET', `${API_URL}/api/auth/profile`, null, token);
    
    if (profileResponse.success) {
      console.log('   ✅ Profile accessed\n');
    }
  } catch (error) {
    console.log('   ❌ Profile error:', error.message);
  }

  // Test 4: Admin
  console.log('4️⃣  Testing Admin Access...');
  try {
    const adminResponse = await makeRequest('GET', `${API_URL}/api/auth/admin`, null, token);
    
    if (adminResponse.success) {
      console.log('   ✅ Admin access granted\n');
    }
  } catch (error) {
    console.log('   ❌ Admin error:', error.message);
  }

  // Test 5: Logout
  console.log('5️⃣  Testing Logout...');
  try {
    const logoutResponse = await makeRequest('POST', `${API_URL}/api/auth/logout`, null, token);
    
    if (logoutResponse.success) {
      console.log('   ✅ Logout successful\n');
    }
  } catch (error) {
    console.log('   ❌ Logout error:', error.message);
  }

  console.log('✅ All tests completed!\n');
}

function makeRequest(method, url, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    
    const options = {
      hostname: urlObj.hostname,
      path: urlObj.pathname,
      method: method,
      headers: { 'Content-Type': 'application/json' }
    };

    if (token) options.headers['Authorization'] = `Bearer ${token}`;
    if (data) options.headers['Content-Length'] = Buffer.byteLength(data);

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(new Error('Invalid JSON'));
        }
      });
    });

    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

testAPI();