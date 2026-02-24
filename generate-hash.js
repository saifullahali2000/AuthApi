import bcrypt from 'bcryptjs';

async function generateHashes() {
  const adminPassword = 'admin123';
  const userPassword = 'user123';
  
  const adminHash = await bcrypt.hash(adminPassword, 10);
  const userHash = await bcrypt.hash(userPassword, 10);
  
  console.log('\nGenerated Hashes:\n');
  console.log('Admin (admin123):');
  console.log(adminHash);
  console.log('\nUser (user123):');
  console.log(userHash);
  console.log('\n');
}

generateHashes();