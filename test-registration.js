const axios = require('axios');

async function testRegistration() {
  try {
    console.log('Testing registration...');
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'password123'
    });
    console.log('✅ Registration successful!');
    console.log('User:', response.data.user);
  } catch (error) {
    console.log('❌ Registration failed:');
    console.log('Status:', error.response?.status);
    console.log('Message:', error.response?.data?.message || error.message);
    console.log('Full error:', error.response?.data);
  }
}

async function testLogin() {
  try {
    console.log('\nTesting login...');
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    console.log('✅ Login successful!');
    console.log('User:', response.data.user);
  } catch (error) {
    console.log('❌ Login failed:');
    console.log('Status:', error.response?.status);
    console.log('Message:', error.response?.data?.message || error.message);
  }
}

testRegistration().then(() => testLogin());
