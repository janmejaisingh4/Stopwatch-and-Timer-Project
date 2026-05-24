# ⏱ Stopwatch & Timer App

A modern, responsive, production-quality Stopwatch and Timer application built with React, Vite, and Tailwind CSS. Features a sleek dark mode interface with glassmorphism design and smooth animations.

## 🎯 Features

### Stopwatch
- ✅ **Accurate Time Tracking** - Precise millisecond tracking with HH:MM:SS:MS format
- ✅ **Start/Pause/Resume** - Full control over the stopwatch
- ✅ **Lap Records** - Record lap times during counting
- ✅ **Lap History** - View all laps with lap and total time
- ✅ **Reset** - Clear all data and start fresh
- ✅ **Prevent Multiple Intervals** - Ensures only one interval runs at a time
- ✅ **Smooth UI Updates** - 10ms refresh rate for fluid display

### Timer (Countdown)
- ✅ **Custom Time Input** - Set hours, minutes, and seconds
- ✅ **Countdown Display** - Real-time countdown in HH:MM:SS format
- ✅ **Start/Pause/Resume** - Full timer control
- ✅ **Reset** - Return to initial time
- ✅ **Clear** - Clear all timer data
- ✅ **Input Validation** - User-friendly error messages
- ✅ **Auto Stop at Zero** - Automatically stops when countdown reaches zero
- ✅ **Completion State** - Shows when timer finishes
- ✅ **Browser Notifications** - Get notified when timer ends
- ✅ **Sound Alert** - Plays a pleasant beep when complete

## 🎨 Design & UX

### Visual Design
- 🌙 **Dark Mode Theme** - Easy on the eyes with gradient backgrounds
- 💎 **Glassmorphism Cards** - Modern frosted glass effect with backdrop blur
- 🌈 **Gradient Accents** - Beautiful color gradients throughout
- ✨ **Smooth Animations** - Fade-in and slide-up effects
- 🎯 **Responsive Icons** - Emoji-based icons for intuitive UI

### Responsive Layout
- 📱 **Mobile First** - Optimized for mobile devices
- 📱 **Tablet Support** - Perfect display on tablets
- 🖥️ **Desktop Optimized** - Full-featured desktop experience
- 🔄 **Flexible Grid** - Adapts to all screen sizes

### User Experience
- 🚫 **Smart Button States** - Disabled buttons when inappropriate
- 💡 **Helpful Tooltips** - Hover hints explain button states
- ⚠️ **Input Validation** - Clear error messages for invalid input
- 🎪 **Loading-Free** - Instantly responsive without loading states
- ⌨️ **Keyboard Ready** - Full keyboard navigation support

## 🛠️ Technical Stack

- **React 18** - Modern React with Hooks
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - `useState`, `useEffect`, `useRef`
- **JavaScript ES6+** - Modern JavaScript features

## 📁 Project Structure

```
src/
├── components/
│   ├── Stopwatch.jsx      # Main stopwatch component with lap features
│   ├── Timer.jsx          # Countdown timer component
│   ├── TimeDisplay.jsx    # Reusable time display with glassmorphism
│   └── ControlButtons.jsx # Reusable button component
│
├── hooks/
│   ├── useStopwatch.js    # Custom hook for stopwatch logic
│   └── useTimer.js        # Custom hook for timer logic
│
├── utils/
│   └── formatTime.js      # Time formatting and validation utilities
│
├── App.jsx                # Main app with tab navigation
├── main.jsx               # React entry point
└── index.css              # Global styles and animations
```

## 🚀 Installation

### Prerequisites
- **Node.js** 16.0 or higher
- **npm** or **yarn** package manager

### Setup Steps

1. **Clone or download the project**
   ```bash
   cd StopwatchandTimer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`
   - Or manually navigate to the URL shown in terminal

## 🏗️ Build for Production

### Build the app
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview production build
```bash
npm run preview
```

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

### Dev Dependencies
```json
{
  "@vitejs/plugin-react": "^4.0.0",
  "autoprefixer": "^10.4.14",
  "postcss": "^8.4.24",
  "tailwindcss": "^3.3.2",
  "vite": "^4.3.9"
}
```

## 🚀 Deployment

### Deploy to Vercel

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/stopwatch-timer-app.git
   git push -u origin main
   ```

2. **Go to Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Click "Add New..." → "Project"
   - Import your GitHub repository

3. **Configure Build Settings**
   - Framework: React
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Deploy**
   - Vercel will automatically deploy your app
   - Your live URL will be provided

### Deploy to Netlify

1. **Build your project locally**
   ```bash
   npm run build
   ```

2. **Option A: Direct Upload**
   - Go to https://app.netlify.com
   - Drag and drop the `dist` folder to deploy

3. **Option B: Git Integration**
   - Connect your GitHub repository to Netlify
   - Netlify automatically deploys on push
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

4. **Your site is live!**
   - Netlify provides a live URL

### Deploy to GitHub Pages

1. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/repository-name/', // Change to your repo name
     // ... other config
   })
   ```

2. **Build and deploy**
   ```bash
   npm run build
   git add dist -f
   git commit -m "Deploy to GitHub Pages"
   git push
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Set source to "Deploy from a branch"
   - Select "main" branch and "/dist" folder

## 💻 Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🧩 Component Architecture

### Custom Hooks

#### `useStopwatch()`
Manages stopwatch state and logic:
- Tracks elapsed time with 10ms precision
- Handles start, pause, resume operations
- Records lap times with total time tracking
- Prevents multiple intervals from running

**Usage:**
```javascript
const { time, isRunning, laps, start, pause, resume, reset, addLap } = useStopwatch();
```

#### `useTimer()`
Manages countdown timer state:
- Handles custom time input
- Manages countdown with accuracy
- Triggers notifications on completion
- Plays completion sound
- Supports pause and resume

**Usage:**
```javascript
const { 
  hours, minutes, seconds, remainingTime, isRunning, isFinished,
  setTime, start, pause, resume, reset, clear
} = useTimer();
```

### Utility Functions

#### `formatTime(ms)`
Converts milliseconds to HH:MM:SS:MS format.

#### `formatTimeFromComponents(h, m, s)`
Formats time components to HH:MM:SS format.

#### `isValidTimeInput(h, m, s)`
Validates time input values.

#### `toMilliseconds(h, m, s)`
Converts time components to milliseconds.

## 🎨 Styling Features

### Dark Mode
- Slate and gray color palette
- Optimized for eye comfort
- High contrast text for readability

### Glassmorphism
- Backdrop blur effect (10px)
- Semi-transparent backgrounds
- Border accent lines
- Shadow depth for layering

### Animations
- Fade-in effect (0.5s)
- Slide-up effect (0.3s)
- Pulse animation for completion
- Smooth hover scales (1.05)
- Active button press effect (0.95 scale)

### Responsive Design
- Mobile: Single column, larger touch targets
- Tablet: Optimized spacing and sizing
- Desktop: Full-featured layout with animations

## 🔧 Browser Support

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (not supported)

## 📱 Features by Device

### Mobile (< 640px)
- Single column layout
- Large touch-friendly buttons (44px minimum)
- Simplified input layout
- Responsive typography (14px base)
- Bottom-aligned footer

### Tablet (640px - 1024px)
- Optimized spacing
- Medium-sized controls
- Readable display sizes
- Balanced padding

### Desktop (> 1024px)
- Full featured interface
- Animated hover effects
- Smooth transitions
- Advanced controls visible

## 🐛 Debugging

### Enable Debug Mode
Add this to `main.jsx` for development logging:
```javascript
if (import.meta.env.DEV) {
  window.__DEBUG__ = true;
}
```

### Common Issues

**Timer not working?**
- Check browser console for errors
- Ensure JavaScript is enabled
- Try clearing browser cache

**Notification not showing?**
- Grant browser notification permission
- Check if notifications are enabled in browser settings
- Some browsers require user interaction first

**Styling issues?**
- Clear Tailwind CSS cache: `rm -rf node_modules/.cache`
- Rebuild: `npm run build`
- Check if Tailwind configuration is correct

## 📚 API Reference

### Stopwatch Component Props
None - uses internal hooks

### Timer Component Props
None - uses internal hooks

### TimeDisplay Props
- `time` (string, required) - Formatted time string
- `isFinished` (boolean) - Whether timer finished
- `isRunning` (boolean) - Whether timer is running

### ControlButtons Props
- `buttons` (array, required) - Button configuration array

## 🧑🏼‍💻 Author

Janmejai Singh

## 🎓 Learning Resources

### React Documentation
- [React Hooks](https://react.dev/reference/react)
- [useEffect Guide](https://react.dev/reference/react/useEffect)
- [useState Guide](https://react.dev/reference/react/useState)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Dark Mode](https://tailwindcss.com/docs/dark-mode)

### Vite
- [Vite Guide](https://vitejs.dev/guide/)
- [React Plugin](https://github.com/vitejs/vite-plugin-react)

## 🎯 Project Highlights

This project demonstrates:
- ✅ React state management with Hooks
- ✅ Interval management and cleanup
- ✅ useEffect dependency management
- ✅ Reusable component architecture
- ✅ Custom hook patterns
- ✅ Responsive UI design
- ✅ CSS animations and transitions
- ✅ Form input validation
- ✅ Error handling
- ✅ Professional frontend practices

## 🚀 Future Enhancements

Potential features for future versions:
- [ ] Dark/Light mode toggle
- [ ] Settings panel for customization
- [ ] Keyboard shortcuts
- [ ] Data persistence (localStorage)
- [ ] Multiple timers
- [ ] Statistics and history
- [ ] Custom color themes
- [ ] Accessibility improvements

---

**Built with ❤️ using React, Vite, and Tailwind CSS**

Enjoy using Stopwatch & Timer App! ⏱️
