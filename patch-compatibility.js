const fs = require('fs');
const path = require('path');

const packages = ['react-native-reanimated', 'react-native-worklets'];
packages.forEach(pkg => {
  const filePath = path.join('node_modules', pkg, 'compatibility.json');
  if (!fs.existsSync(filePath)) {
    console.log(`Warning: ${pkg}/compatibility.json not found – skipping`);
    return;
  }

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const key = '4.1.x';
  if (data[key] && !data[key]['react-native'].includes('0.82')) {
    data[key]['react-native'].push('0.82');
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
    console.log(`Patched ${pkg} for RN 0.82`);
  } else {
    console.log(`${pkg} already compatible with 0.82`);
  }
});
