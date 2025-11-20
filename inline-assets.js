const fs = require('fs');
const path = require('path');

// Load the HTML file
const htmlPath = path.join(process.cwd(), 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Helper to read a file relative to the repo root
const readAsset = (src) => {
  const assetPath = path.join(process.cwd(), src);
  if (!fs.existsSync(assetPath)) {
    console.warn(`⚠️ Asset not found: ${src}`);
    return null;
  }
  return fs.readFileSync(assetPath, 'utf8');
};

// Replace <script src="..."></script> with inline <script>
html = html.replace(
  /<script\s+[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/gi,
  (_, src) => {
    const content = readAsset(src);
    if (content === null) return _;
    return `<script>\n${content}\n</script>`;
  }
);

// Replace <link rel="stylesheet" href="..."> with inline <style>
html = html.replace(
 /<link\s+[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi,
  (_, href) => {
    const content = readAsset(href);
    if (content === null) return _;
    return `<style>\n${content}\n</style>`;
  }
);

// Write the transformed HTML back
fs.writeFileSync(htmlPath, html, 'utf8');
console.log('✅ Inline replacement completed.');