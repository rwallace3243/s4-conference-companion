# 🚀 Quick Start Guide - Synergies4 Conference Companion

## Fastest Way to Deploy (5 minutes)

### Step 1: Download Files
Ensure you have these files:
- ✅ index.html
- ✅ app.js
- ✅ styles.css

### Step 2: Choose Your Deployment Method

---

## 🌐 OPTION A: Netlify Drop (Easiest - No Coding)

1. Go to https://app.netlify.com/drop
2. Drag and drop all three files into the browser
3. Get instant live URL (e.g., `random-name-12345.netlify.app`)
4. Share URL with attendees
5. **Done!** ✨

**Time: 2 minutes**

---

## 📦 OPTION B: GitHub Pages (Good for Updates)

1. Create new repository: `conference-companion`
2. Upload: index.html, app.js, styles.css
3. Go to Settings → Pages
4. Select "main" branch
5. Get URL: `yourusername.github.io/conference-companion`

**Time: 5 minutes**

---

## 💻 OPTION C: Test Locally First

### Using Python (Mac/Linux):
```bash
cd /path/to/your/files
python3 -m http.server 8000
```
Open: http://localhost:8000

### Using Python (Windows):
```bash
cd C:\path\to\your\files
python -m http.server 8000
```
Open: http://localhost:8000

### Using Node.js:
```bash
npx http-server -p 8000
```
Open: http://localhost:8000

**Time: 1 minute**

---

## 📱 Share with Attendees

### Create a QR Code:
1. Use https://qr-code-generator.com
2. Enter your deployed URL
3. Download QR code image
4. Add to conference materials

### Send via Email:
```
Subject: 📱 Synergies4 Conference Companion App

Access the interactive conference schedule:
👉 [YOUR_URL_HERE]

Features:
✅ Full schedule with search
✅ Build your personal agenda
✅ Speaker bios
✅ Virtual attendance info

Best viewed on mobile - add to home screen for quick access!
```

---

## 🔧 Customization (Optional)

### Change Conference Info:
Edit `CONFERENCE_DATA` in **app.js**

### Change Colors:
Edit CSS variables in **styles.css**:
```css
:root {
    --primary-color: #2563eb;  /* Your brand color */
}
```

### Add Custom Domain (Netlify):
1. Go to Netlify dashboard
2. Domain settings → Add custom domain
3. Follow DNS instructions

---

## ✅ Testing Checklist

Before sharing with attendees:

- [ ] App loads on mobile browser
- [ ] All sessions display correctly
- [ ] Search works
- [ ] Filter buttons work
- [ ] "Add to Agenda" saves sessions
- [ ] Speaker directory shows all speakers
- [ ] Info tab displays correctly
- [ ] Virtual meeting link works

---

## 🆘 Troubleshooting

### App not loading?
- Check all 3 files are in same folder
- Check browser console (F12) for errors
- Try different browser

### Sessions not showing?
- Verify conference_data.json content copied to app.js
- Check JavaScript console for errors

### Styling looks broken?
- Ensure styles.css is loaded
- Check browser network tab
- Try clearing cache

---

## 📊 Analytics (Optional)

Add Google Analytics to track usage:

In `index.html`, add before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

---

## 🎯 Success!

Your conference companion is now live and ready for attendees!

**Next Steps:**
- Share URL via email/QR code
- Test on multiple devices
- Monitor for feedback
- Update schedule if needed (just edit app.js and redeploy)

**Need Help?**
Check README.md for detailed documentation.

---

**Built for Synergies4 Conference - April 19, 2026**
