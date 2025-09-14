const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Job Portal Frontend Setup...\n');

// Check if node_modules exists
if (!fs.existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully!\n');
  } catch (error) {
    console.error('❌ Error installing dependencies:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Dependencies already installed\n');
}

// Check if all required files exist
const requiredFiles = [
  'src/App.js',
  'src/index.js',
  'src/components/Navbar.js',
  'src/components/Footer.js',
  'src/pages/Home.js',
  'package.json'
];

console.log('🔍 Checking required files...');
let allFilesExist = true;

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.log('\n❌ Some required files are missing. Please check the project structure.');
  process.exit(1);
}

console.log('\n✅ All required files are present!');
console.log('\n🚀 Starting development server...');
console.log('📱 The app will open at http://localhost:3000');
console.log('🛑 Press Ctrl+C to stop the server\n');

try {
  execSync('npm start', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Error starting the development server:', error.message);
  process.exit(1);
}
