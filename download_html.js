const fs = require('fs');
const path = require('path');

const screens = [
  { name: 'login', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2EwNjQ3MjcyOTc0OTRkMWM5MTEyYTg0ZmRkNjQwYzk4EgsSBxCIqY2--xoYAZIBJAoKcHJvamVjdF9pZBIWQhQxMzAxNDU3Mzc1MzQxNDkwNDEwOA&filename=&opi=89354086' },
  { name: 'details', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzRlNjE4YWM2MGVkNjQ1MWY5NzhjMTNiMWU4OGEzNTdmEgsSBxCIqY2--xoYAZIBJAoKcHJvamVjdF9pZBIWQhQxMzAxNDU3Mzc1MzQxNDkwNDEwOA&filename=&opi=89354086' },
  { name: 'home', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzNkZWQzOGI1NTk4NDRjYzQ5NzgwNmMyMTAxOGQxZjg0EgsSBxCIqY2--xoYAZIBJAoKcHJvamVjdF9pZBIWQhQxMzAxNDU3Mzc1MzQxNDkwNDEwOA&filename=&opi=89354086' },
  { name: 'library', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzUyMTUzMTg5ZTYxYjQ2OTM5NzYwNjQyOWUwYmQ3NzIxEgsSBxCIqY2--xoYAZIBJAoKcHJvamVjdF9pZBIWQhQxMzAxNDU3Mzc1MzQxNDkwNDEwOA&filename=&opi=89354086' }
];

const scratchDir = 'C:\\Users\\USER\\.gemini\\antigravity-ide\\brain\\3e105604-cf2c-454c-9a80-ad1d834915b9\\scratch';

if (!fs.existsSync(scratchDir)) {
  fs.mkdirSync(scratchDir, { recursive: true });
}

async function download() {
  for (const screen of screens) {
    console.log(`Downloading ${screen.name}...`);
    const response = await fetch(screen.url);
    const text = await response.text();
    fs.writeFileSync(path.join(scratchDir, `${screen.name}.html`), text);
    console.log(`Saved ${screen.name}.html`);
  }
}

download().catch(console.error);
