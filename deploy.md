# Deployment Guide

## Quick Deployment to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `build` folder to deploy
   - Or connect your GitHub repository for continuous deployment

3. **Environment Variables (Optional):**
   - Set up environment variables in Netlify dashboard if needed
   - Update Google Apps Script URLs in production

## Google Sheets Setup

1. **Create a Google Sheet:**
   - Go to [sheets.google.com](https://sheets.google.com)
   - Create a new sheet named "Portfolio Data"
   - Add headers: Timestamp, Type, Name/PlayerName, Email/Score, Message/GameTimestamp, Extra

2. **Set up Google Apps Script:**
   - Go to [script.google.com](https://script.google.com)
   - Create new project
   - Copy code from `google-apps-script.js`
   - Update SPREADSHEET_ID
   - Deploy as web app with "Anyone" access
   - Update URLs in Contact.js and MiniGame.js

## Custom Domain (Optional)

1. **Add custom domain in Netlify:**
   - Go to Site settings > Domain management
   - Add your custom domain
   - Configure DNS settings

2. **Update meta tags:**
   - Update URLs in `public/index.html` with your domain

## Performance Optimization

- The app is already optimized with:
  - Code splitting with React
  - Optimized images and assets
  - Efficient animations with Framer Motion
  - Responsive design with TailwindCSS

## SEO Optimization

- Meta tags are already configured
- Add Google Analytics if needed
- Submit sitemap to search engines
- Use Google Search Console for monitoring
