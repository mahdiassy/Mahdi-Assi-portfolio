# Mahdi Assi - Personal Portfolio Website

A modern, responsive portfolio website built with React and TailwindCSS, showcasing the work and expertise of Mahdi Assi, Founder of Top Coders.

![Portfolio Preview](https://via.placeholder.com/800x400/667eea/ffffff?text=Mahdi+Assi+Portfolio)

## 🚀 Features

- **Modern Design**: Clean, professional, and unique design with dark/light theme support
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Beautiful animations and transitions using Framer Motion
- **Interactive Sections**:
  - Hero section with professional photo and introduction
  - About section with skills, technologies, and background
  - Projects section with 9 real projects including published mobile apps
  - Services section covering game development, web, mobile, and hardware repair
  - Contact form with validation and success messaging
  - Footer with social links and contact information

## 🛠️ Technologies Used

- **Frontend**: React 18, TailwindCSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Build Tool**: Create React App
- **Deployment**: Firebase Hosting Ready

## 📦 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/mahdiassy/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

The build folder will be ready for deployment.

## 🚀 Firebase Hosting Deployment

### Prerequisites
- Firebase CLI installed: `npm install -g firebase-tools`
- Firebase account and project

### Deployment Steps

1. **Login to Firebase**
   ```bash
   firebase login
   ```

2. **Initialize Firebase (if not already done)**
   ```bash
   firebase init
   ```
   - Select "Hosting"
   - Choose existing project or create new one
   - Set public directory to `build`
   - Configure as single-page app: Yes

3. **Build the project**
   ```bash
   npm run build
   ```

4. **Deploy to Firebase**
   ```bash
   firebase deploy
   ```

Your site will be live at `https://your-project-id.web.app`

## � Project Structure

```
portfolio-website/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Footer.js
│   │   ├── Hero.js
│   │   ├── Navbar.js
│   │   ├── Projects.js
│   │   ├── ScrollToTop.js
│   │   └── Services.js
│   ├── firebase/
│   │   └── config.js
│   ├── App.js
│   ├── index.css
│   └── index.js
├── firebase.json
├── firestore.rules
├── firestore.indexes.json
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎯 Key Sections

### Hero Section
- Professional photo with rotating border animation
- Name: "Mahdi Assi"
- Title: "Founder of Top Coders"
- Description highlighting specialization in Game Development, Web, and Mobile Apps
- Call-to-action buttons for projects and contact

### About Section
- Educational background from LIU (Lebanese International University)
- Top Coders team founding story
- Technical skills with progress bars
- Technology stack showcase
- Achievement statistics

### Projects Section
Features 9 real projects including:
- **Ansar Portal** - Mobile app for Ansar town (Published on Play Store)
- **Shaalan 4 Hardware** - Customer app for hardware store (Published on Play Store)
- **Barbish Institution** - Educational platform
- **Retail Portal** - Management system for retail shops
- **Clinics & Reservations System** - Healthcare management
- **Financial Management System** - Business financial operations
- **POS Assistant** - Point of sale system
- **Municipality App** - Government services app (ongoing)
- **ISP Management System** - Large-scale ISP management for South Lebanon

### Services Section
- Game Development
- Web Development
- Mobile Apps
- Management Systems
- Hardware & Laptop Repair
- Technical Consulting

### Contact Section
- **Email**: assimahdi1144@gmail.com
- **Phone**: +961 76 601305
- **Location**: Ansar, Lebanon
- **GitHub**: https://github.com/mahdiassy
- Working contact form with validation

## 🎨 Design Features

- **Premium Aesthetics**: Modern gradient backgrounds and card designs
- **Interactive Elements**: Hover effects, smooth transitions, and animations
- **Responsive Layout**: Mobile-first design approach
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Professional Typography**: Clean fonts and proper spacing
- **Accessibility**: Semantic HTML and proper contrast ratios

## 📱 Mobile Optimization

- Touch-friendly navigation with hamburger menu
- Optimized images and fast loading
- Responsive grid layouts
- Mobile-optimized typography and spacing

## 🔧 Available Scripts

- `npm start`: Development server with hot reloading
- `npm run build`: Production build
- `npm test`: Run tests
- `firebase deploy`: Deploy to Firebase Hosting

## 📈 Performance

- Optimized bundle size with code splitting
- Efficient image loading and caching
- Fast Firebase hosting with CDN
- Lighthouse performance optimization

## 🤝 Contact

- **Email**: assimahdi1144@gmail.com
- **Phone**: +961 76 601305
- **GitHub**: [mahdiassy](https://github.com/mahdiassy)
- **LinkedIn**: [mahdi-assi-b04109307](https://www.linkedin.com/in/mahdi-assi-b04109307)

## � License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by Mahdi Assi - Founder of Top Coders**
