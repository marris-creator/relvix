# Relvix — AI & Computer Vision Solutions

A modern, animated single-page website for Relvix.

## Project Structure

```
relvix-website/
├── index.html          # Main HTML page
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # Animations, interactions, form handling
└── README.md
```

## Hosting Options

### Netlify (Recommended — Free)
1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop the entire `relvix-website` folder onto the Netlify dashboard
3. Your site is live! Connect a custom domain in Site Settings → Domain Management

### Vercel (Free)
1. Go to [vercel.com](https://vercel.com) and sign up
2. Install Vercel CLI: `npm i -g vercel`
3. Run `vercel` inside the project folder
4. Follow the prompts to deploy

### GitHub Pages (Free)
1. Create a new GitHub repository
2. Push the project files to the `main` branch
3. Go to Settings → Pages → Source: `main` branch
4. Your site will be live at `https://yourusername.github.io/repo-name`

### Any Static Hosting
This is a pure static site (HTML + CSS + JS) with no build step required. Upload the files to any web server or static hosting provider.

## Contact Form
The contact form uses a `mailto:` link to send messages to `maris@relvix.org`. For a more robust solution, consider integrating with:
- [Formspree](https://formspree.io)
- [Netlify Forms](https://docs.netlify.com/forms/setup/)
- A custom backend API

## Fonts
The site uses Google Fonts (loaded from CDN):
- **Syne** — Display headings
- **Outfit** — Body text
- **JetBrains Mono** — Monospace accents
