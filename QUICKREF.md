# 🎯 Developer Quick Reference

## 📋 Quick Checklist

- [ ] Installed Node.js (v16+)
- [ ] Ran `npm install`
- [ ] Started dev server with `npm run dev`
- [ ] App opens at `http://localhost:3000`
- [ ] Tested stopwatch functionality
- [ ] Tested timer functionality
- [ ] Tested responsive design
- [ ] Ready to customize or deploy

## ⚙️ Essential Commands

```bash
# Installation
npm install              # Install all dependencies

# Development
npm run dev             # Start dev server (http://localhost:3000)

# Production
npm run build           # Build optimized production files
npm run preview         # Preview production build locally

# Cleanup
rm -rf node_modules    # Remove dependencies (if needed)
npm install            # Reinstall dependencies
```

## 🎨 Customization Guide

### Change Color Scheme

**File:** `tailwind.config.js`

```javascript
// Change primary color
colors: {
  primary: {
    500: '#YOUR_COLOR',  // Change this
    600: '#YOUR_COLOR',
  },
}
```

**In Components:**
Replace color references:
```jsx
// Change from blue to your color
className="text-blue-400"  // Change blue to your color name
className="bg-blue-500/20" // Change blue to your color name
```

### Adjust Animation Speed

**File:** `src/index.css`

```css
/* Change animation duration */
@keyframes slideUp {
  /* Change 0.3s to faster/slower */
  animation: slideUp 0.3s ease-out;
}

@keyframes fadeIn {
  /* Change 0.5s to faster/slower */
  animation: fadeIn 0.5s ease-in-out;
}
```

### Change Update Frequency

**File:** `src/hooks/useStopwatch.js`

```javascript
// Line ~25: Change interval timing
intervalRef.current = setInterval(() => {
  setTime(Date.now() - startTimeRef.current);
}, 10);  // Change 10 to faster (5) or slower (50)
```

### Modify Button Styling

**File:** `src/components/ControlButtons.jsx`

```javascript
// Line ~15: Modify button colors and styles
const getButtonColor = (variant, isDisabled) => {
  if (isDisabled) {
    return 'bg-gray-600/30 ...';  // Change disabled style
  }
  
  switch (variant) {
    case 'success':
      return 'bg-green-500/20 ...';  // Change success color
    // ... more variants
  }
};
```

## 🔍 Common Code Locations

| Task | File | Line Reference |
|------|------|-----------------|
| Change UI colors | `tailwind.config.js` | Theme colors |
| Add button logic | `src/components/Stopwatch.jsx` | ~80 |
| Modify time format | `src/utils/formatTime.js` | All functions |
| Change interval timing | `src/hooks/useStopwatch.js` | ~25 |
| Modify timer logic | `src/hooks/useTimer.js` | ~30 |
| Update styling | `src/index.css` | Global styles |
| Adjust animations | `tailwind.config.js` | Animation config |

## 🐛 Quick Debugging

### Enable Debug Logs

Add to `src/main.jsx`:
```javascript
window.__DEBUG__ = true;
```

Then use in components:
```javascript
if (window.__DEBUG__) {
  console.log('Current time:', time);
}
```

### Check Performance

Open browser DevTools → Performance tab:
1. Click "Record"
2. Interact with app
3. Click "Stop"
4. Look for long tasks (should be < 50ms)

### Verify Styling

Chrome DevTools → Elements tab:
1. Inspect element
2. Check computed styles
3. Verify Tailwind classes are applied

## 📚 File Size & Performance

### Production Build Size
```
Total JS: ~35 KB (gzipped: ~12 KB)
Total CSS: ~15 KB (gzipped: ~3 KB)
Load time: < 1s on 4G
```

### Optimization Stats
- Code splitting: ✓ Automatic with Vite
- CSS optimization: ✓ Purged unused styles
- Image optimization: N/A (no images)
- Caching: ✓ Long-term cache busting

## 🚀 Deployment Quick Links

### Vercel
1. Push to GitHub
2. Visit https://vercel.com/new
3. Import repository
4. Deploy (automatic)

### Netlify
1. Build locally: `npm run build`
2. Visit https://app.netlify.com
3. Drop `dist` folder or connect Git
4. Deploy

### GitHub Pages
1. Update `vite.config.js`: add `base: '/repo-name/'`
2. Build: `npm run build`
3. Push `dist` folder to `gh-pages` branch
4. Enable Pages in repo settings

## 📞 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Change port in `vite.config.js` |
| Styles not updating | Hard refresh (Ctrl+Shift+R) |
| Module not found | Run `npm install` |
| Build fails | Delete `node_modules` and reinstall |
| Timer not running | Check browser console for errors |
| Notification not showing | Grant permission in browser settings |

## 💡 Best Practices

### Code Style
✅ DO:
- Use meaningful variable names
- Add comments for complex logic
- Keep components focused
- Use utility functions for common tasks

❌ DON'T:
- Write very long components (> 200 lines)
- Duplicate code across components
- Use inline styles instead of Tailwind
- Forget cleanup in useEffect

### Performance
✅ DO:
- Keep state as local as possible
- Use useCallback for event handlers
- Clean up intervals in useEffect
- Lazy load if adding more features

❌ DON'T:
- Create new objects/functions in render
- Forget useEffect dependencies
- Use index as key in lists
- Make synchronous calls in loops

### Accessibility
✅ DO:
- Use semantic HTML
- Add alt text for images (if any)
- Test with keyboard navigation
- Use proper contrast ratios

❌ DON'T:
- Rely only on color
- Use disabled without reason
- Skip labels for inputs
- Use auto-playing content

## 🎓 Learning Resources

### React Hooks
- [React Hooks Documentation](https://react.dev/reference/react)
- [useEffect Hook Guide](https://react.dev/reference/react/useEffect)
- [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com)
- [Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Dark Mode](https://tailwindcss.com/docs/dark-mode)

### Vite
- [Vite Documentation](https://vitejs.dev)
- [Vite Config Guide](https://vitejs.dev/config/)

### Web APIs
- [setInterval/clearInterval](https://developer.mozilla.org/en-US/docs/Web/API/setInterval)
- [Notification API](https://developer.mozilla.org/en-US/docs/Web/API/Notification)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

## 📊 Code Metrics

### Stopwatch Component
- Lines of code: ~180
- Components used: 2 (TimeDisplay, ControlButtons)
- Hooks used: 1 (useStopwatch)
- Props: 0
- State: From hook

### Timer Component
- Lines of code: ~250
- Components used: 2 (TimeDisplay, ControlButtons)
- Hooks used: 1 (useTimer)
- Props: 0
- State: From hook

### Custom Hooks
- useStopwatch: ~80 lines
- useTimer: ~120 lines
- Total hook logic: ~200 lines

### Utilities
- formatTime.js: ~50 lines
- All utility functions: ~50 lines

## ✨ Feature Implementation Checklist

### Stopwatch
- [x] Start/Pause/Resume
- [x] Reset
- [x] Lap recording
- [x] Lap history display
- [x] Time formatting (HH:MM:SS:MS)
- [x] Smooth updates (10ms)
- [x] Prevent multiple intervals
- [x] Clear laps

### Timer
- [x] Custom time input
- [x] Countdown
- [x] Start/Pause/Resume
- [x] Reset/Clear
- [x] Input validation
- [x] Auto-stop at zero
- [x] Sound alert
- [x] Notifications
- [x] Completion state

### UI/UX
- [x] Tab navigation
- [x] Glassmorphism design
- [x] Dark mode
- [x] Responsive design
- [x] Smooth animations
- [x] Button state management
- [x] Error messages
- [x] Loading states

## 🎯 Next Steps

1. **Explore the Code**
   - Start with `src/App.jsx`
   - Check out `src/components/`
   - Review `src/hooks/`

2. **Make Your First Change**
   - Edit a color in `tailwind.config.js`
   - Customize a button label
   - Add a new feature

3. **Deploy**
   - Follow deployment guide in README.md
   - Choose your platform (Vercel/Netlify)
   - Share your link

4. **Extend the App**
   - Add dark/light mode toggle
   - Add settings panel
   - Add keyboard shortcuts
   - Add localStorage persistence

---

**Happy coding! 🚀 Refer to README.md and SETUP.md for more detailed information.**
