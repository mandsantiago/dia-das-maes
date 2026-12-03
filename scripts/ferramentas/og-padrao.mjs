// Gera public/og/padrao.png (1200x630), a imagem de compartilhamento padrão.
// Uso: node scripts/ferramentas/og-padrao.mjs
import sharp from 'sharp';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff5f7"/><stop offset="1" stop-color="#f5f0ff"/></linearGradient>
    <linearGradient id="t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f43f7a"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#f)"/>
  <circle cx="1080" cy="90" r="220" fill="#ffc2d4" opacity="0.45"/>
  <circle cx="120" cy="580" r="200" fill="#ddd0ff" opacity="0.5"/>
  <text x="100" y="250" font-family="Georgia, 'DejaVu Serif', serif" font-size="84" font-weight="700" fill="url(#t)">Presente</text>
  <text x="100" y="350" font-family="Georgia, 'DejaVu Serif', serif" font-size="84" font-weight="700" fill="#1f2937">Dia das Mães</text>
  <text x="100" y="440" font-family="'DejaVu Sans', Arial, sans-serif" font-size="34" fill="#4b5563">Ideias por perfil e orçamento, mensagens e versículos</text>
  <text x="100" y="545" font-family="'DejaVu Sans', Arial, sans-serif" font-size="30" font-weight="700" fill="#d92560">nodiadasmaes.com.br</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og/padrao.png');
console.log('public/og/padrao.png gerado');
