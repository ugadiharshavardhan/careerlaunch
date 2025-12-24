# CareerLaunch - Internship & Career Platform

A modern, professional landing page for an Internship & Career Discovery Platform built with React.js and Tailwind CSS. This project is designed to help students, fresh graduates, and early-career professionals discover and apply for verified internships and career opportunities.

## 🚀 Project Overview

CareerLaunch is a frontend-only landing page that showcases a career platform's features, benefits, and value proposition. It's built with modern web technologies and follows best practices for performance, accessibility, and user experience.

## 🎨 Tech Stack

- **React.js** (Vite) - Fast, modern React setup
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Modern JavaScript features
- **Google Fonts (Inter)** - Clean, professional typography

## 📁 Folder Structure

```
career-landing-page/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navigation with mobile menu
│   │   ├── Hero.jsx            # Hero section with CTA
│   │   ├── Trust.jsx           # Social proof section
│   │   ├── Features.jsx        # Feature cards
│   │   ├── HowItWorks.jsx      # Step-by-step guide
│   │   ├── Benefits.jsx        # Platform benefits
│   │   ├── Testimonials.jsx    # Student testimonials
│   │   ├── CTA.jsx             # Call-to-action section
│   │   └── Footer.jsx          # Footer with links
│   │
│   ├── pages/
│   │   └── Home.jsx            # Main page component
│   │
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
│
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## ✨ Features

### Landing Page Sections

1. **Navbar** - Sticky navigation with smooth scroll, mobile hamburger menu
2. **Hero** - Eye-catching headline with gradient background and CTAs
3. **Trust** - Social proof showing college partnerships
4. **Features** - 6 interactive feature cards with hover effects
5. **How It Works** - 3-step process explanation
6. **Benefits** - Why choose this platform
7. **Testimonials** - Student success stories with ratings
8. **CTA** - Final call-to-action with statistics
9. **Footer** - Comprehensive footer with links and social media

### Design Features

- 🎨 Custom color scheme (Indigo & Cyan gradient)
- 📱 Fully responsive (mobile-first approach)
- ✨ Smooth animations and transitions
- 🎯 Hover effects on interactive elements
- 🌊 Gradient backgrounds and shapes
- 📐 Clean, professional layout
- ♿ Accessible markup

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd career-landing-page
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🌐 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Run deployment:
   ```bash
   vercel
   ```

3. Follow the prompts to complete deployment

### Deploy to Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

### Alternative: Git-based Deployment

Both Vercel and Netlify support automatic deployments from Git repositories:

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Vercel or Netlify
3. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy automatically on every push

## 🎨 Design System

### Colors

- **Primary:** `#4F46E5` (Indigo)
- **Secondary:** `#06B6D4` (Cyan)
- **Background:** `#F9FAFB` (Light Gray)
- **Text Primary:** `#111827` (Dark Gray)
- **Text Secondary:** `#6B7280` (Medium Gray)

### Typography

- **Font Family:** Inter (Google Fonts)
- **Weights:** 400, 500, 600, 700, 800

## 🛠️ Customization

### Changing Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',
      secondary: '#YOUR_COLOR',
      // ...
    }
  }
}
```

### Modifying Content

Each component is self-contained in `src/components/`. Edit the relevant `.jsx` file to update content, styling, or functionality.

### Adding Animations

All animations use Tailwind's built-in utilities. You can add custom animations in `tailwind.config.js`.

## 📝 Code Quality

- ✅ Functional components only
- ✅ Clean, readable JSX
- ✅ Reusable component architecture
- ✅ No inline styles (Tailwind utility-first)
- ✅ Proper semantic HTML
- ✅ Mobile-responsive design

## 🤝 Contributing

This is a demonstration project for an internship assignment. Feel free to fork and customize for your own needs.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as an internship assignment to demonstrate frontend development skills with React.js and Tailwind CSS.

## 🙏 Acknowledgments

- React.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Vite for the lightning-fast build tool
- Google Fonts for the Inter typeface

---

**Ready to launch your career?** 🚀
