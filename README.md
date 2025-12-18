# 🎂 Birthday Surprise for Aditi

A premium, cinematic birthday surprise web application built with React, Vite, and modern animation libraries.

![React](https://img.shields.io/badge/React-18.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-teal)
![GSAP](https://img.shields.io/badge/GSAP-3.12-green)

## ✨ Features

- **Cinematic Countdown**: Beautiful pre-birthday experience with live countdown
- **Date-Based Unlock**: Content reveals on 6th January at midnight
- **Animated CTA Button**: GSAP-powered glow, pulse, and transition effects
- **Celebration Effects**: 
  - 🎊 Confetti blast
  - 🎈 Floating balloons
  - 🎉 Party poppers
- **Typing Animation**: Emotional headline with typewriter effect
- **Photo Gallery**: GSAP stagger entrance with hover parallax
- **Background Music**: Auto-play with mute/unmute control
- **Mobile-First Design**: Optimized for all devices

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
├── public/
│   ├── heart.svg          # Favicon
│   ├── music/             # Add romantic-track.mp3 here
│   └── photos/            # Add photos here (photo1.jpg, photo2.jpg, etc.)
├── src/
│   ├── components/
│   │   ├── AnimatedButton.jsx
│   │   ├── ConfettiBlast.jsx
│   │   ├── CountdownTimer.jsx
│   │   ├── FloatingBalloons.jsx
│   │   ├── MusicPlayer.jsx
│   │   ├── PageTransition.jsx
│   │   ├── PartyPopper.jsx
│   │   ├── PhotoGallery.jsx
│   │   └── TypingText.jsx
│   ├── hooks/
│   │   └── useGSAPTimeline.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── CelebrationPage.jsx
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   └── dateUtils.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 🎵 Adding Music

1. Add your romantic track as `public/music/romantic-track.mp3`
2. The music will auto-play after user interaction (browser-safe)

## 📸 Adding Photos

1. Add photos to `public/photos/` folder
2. Name them: `photo1.jpg`, `photo2.jpg`, etc.
3. Update the `PhotoGallery.jsx` if needed

## 🎯 Customization

### Change Birthday Date
Edit `src/utils/dateUtils.js`:
```js
const BIRTHDAY_DATE = new Date('2025-01-06T00:00:00');
```

### Change Messages
Edit `src/pages/CelebrationPage.jsx` - `birthdayMessages` array

### Change Colors
Edit `tailwind.config.js` - `romantic` and `purple` color palettes

## 🌐 Deployment

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag & drop `dist` folder to Netlify
```

Or connect your GitHub repo directly to Vercel/Netlify for auto-deploys.

## 🛠️ Tech Stack

- **React 18** - UI Library
- **Vite 5** - Build Tool
- **Tailwind CSS 3** - Styling
- **GSAP** - Cinematic Animations
- **Framer Motion** - Micro-interactions
- **React Router 6** - Navigation
- **react-confetti** - Confetti Effect
- **react-icons** - Icons

## 💖 Made with Love

This project was created to celebrate Aditi's special day with a memorable digital experience.

---

*Happy Birthday, Aditi!* 🎂✨
