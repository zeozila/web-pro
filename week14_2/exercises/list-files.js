// Exercise 3: print every file in the current folder with its size
const fs = require('fs/promises');
const path = require('path');

async function listFiles(dir = '.') {
  const names = await fs.readdir(dir);
  for (const name of names) {
    const stat = await fs.stat(path.join(dir, name));
    if (stat.isFile()) {
      console.log(`${name}: ${stat.size} bytes`);
    }
  }
}

listFiles().catch((err) => console.error('Could not list files:', err.message));
