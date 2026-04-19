# Vision4AI - Sitio Oficial

Modern, premium landing site para Vision4AI. Built with Next.js, Tailwind CSS, y diseño dark luxury minimalism.

## 🎯 Estructura

```
├── src/
│   ├── app/
│   │   ├── layout.jsx           # Root layout
│   │   ├── page.jsx             # Homepage
│   │   ├── iglesias/            # Subpágina low-ticket
│   │   ├── enterprise/          # Subpágina high-ticket
│   │   └── globals.css          # Global styles
│   └── components/
│       ├── Navigation.jsx       # Header con nav
│       └── Footer.jsx           # Footer
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Setup Local

```bash
# 1. Clone / copy to your machine
cd vision4ai

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev

# 4. Open http://localhost:3000
```

## 📦 Deploy a Vercel

1. Push a GitHub:
```bash
git init
git add .
git commit -m "Initial commit: Vision4AI site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vision4ai.git
git push -u origin main
```

2. Entra a https://vercel.com/dashboard
3. Conecta tu repo de GitHub
4. Vercel detecta que es Next.js automáticamente
5. Deploy 🚀

## 🌐 Apuntar Dominio (IONOS → Vercel)

1. **En Vercel:** Project Settings → Domains → Add `thevision4ai.com`
2. **En IONOS:** 
   - Ve a DNS settings de tu dominio
   - Cambia nameservers a los que Vercel te proporciona
   - Vercel te dará instrucciones específicas

DNS propagation toma 24-48h.

## 🎨 Personalización

- **Colores:** Edita `tailwind.config.js` → `colors`
- **Tipografía:** `globals.css` → `h1, h2, h3...`
- **Contenido:** Edita páginas en `src/app/`
- **Foto:** Reemplaza URL en `src/app/page.jsx` con tu imagen

## 📧 Contacto en sitio

- WhatsApp: `+523332472775`
- Email: `thevision4ai@gmail.com`

Estos se pueden cambiar en Navigation.jsx, page.jsx, iglesias/page.jsx, enterprise/page.jsx

## 🛠 Stack

- **Next.js 14** — React framework
- **Tailwind CSS** — Utility styling
- **Vercel** — Hosting & deployment

## 📝 License

© 2025 Vision4AI. All rights reserved.
