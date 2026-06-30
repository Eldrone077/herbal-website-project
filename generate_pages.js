const fs = require('fs');
const path = require('path');

const scratchDir = 'C:\\Users\\USER\\.gemini\\antigravity-ide\\brain\\3e105604-cf2c-454c-9a80-ad1d834915b9\\scratch';
const appDir = 'c:\\Users\\USER\\Desktop\\herbal-website-project\\app';

const pages = [
  { file: 'home.html', dest: path.join(appDir, 'page.tsx') },
  { file: 'login.html', dest: path.join(appDir, 'login', 'page.tsx') },
  { file: 'details.html', dest: path.join(appDir, 'products', '[id]', 'page.tsx') },
  { file: 'library.html', dest: path.join(appDir, 'library', 'page.tsx') },
];

function extractBodyContent(html) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return '';
  let content = bodyMatch[1];
  
  // Remove scripts
  content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  
  // Also we need to fix SVG class="" to prevent html-react-parser warnings, actually html-react-parser handles it well.
  // Wait, if we use template literal, we must escape backticks and ${}
  content = content.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
  
  return content;
}

for (const page of pages) {
  const htmlPath = path.join(scratchDir, page.file);
  if (!fs.existsSync(htmlPath)) {
    console.error(`File not found: ${htmlPath}`);
    continue;
  }
  
  const rawHtml = fs.readFileSync(htmlPath, 'utf-8');
  let content = extractBodyContent(rawHtml);
  
  // We need to route the links properly
  // Shop -> /library
  // Library -> /library
  // Sign In / Create account -> /login
  // Logo -> /
  
  const destDir = path.dirname(page.dest);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  const componentCode = `import parse, { domToReact } from 'html-react-parser';
import Link from 'next/link';
import Image from 'next/image';

const htmlContent = \`
${content}
\`;

export default function Page() {
  const options = {
    replace: (domNode: any) => {
      if (domNode.type === 'tag' && domNode.name === 'a') {
        const props = domNode.attribs || {};
        let href = props.href || '#';
        
        // Basic routing logic based on text content
        const text = domNode.children?.map((c: any) => c.data).join('') || '';
        if (text.toLowerCase().includes('shop') || text.toLowerCase().includes('library') || text.toLowerCase().includes('all 50 plants')) {
          href = '/library';
        } else if (text.toLowerCase().includes('sign in') || text.toLowerCase().includes('create an account')) {
          href = '/login';
        } else if (text.toLowerCase().includes('verdant apothecary') && props.class && props.class.includes('font-display-lg')) {
          href = '/';
        }
        
        return (
          <Link href={href} className={props.class}>
            {domToReact(domNode.children, options)}
          </Link>
        );
      }
      
      if (domNode.type === 'tag' && domNode.name === 'img') {
        const props = domNode.attribs || {};
        // Use standard img since Next.js Image requires width/height or fill which is hard to map dynamically
        return <img {...props} className={props.class} alt={props.alt || ''} />;
      }
    }
  };

  return <>{parse(htmlContent, options)}</>;
}
`;

  fs.writeFileSync(page.dest, componentCode);
  console.log(`Generated ${page.dest}`);
}
