# 🚀 Rajvir's Portfolio - CSE Student

A modern, fully animated portfolio website designed for a Computer Science Engineering student in their 3rd year. Built with HTML5, CSS3, and vanilla JavaScript, featuring stunning animations and a beautiful dark theme.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-brightgreen)
![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub%20Pages-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## ✨ Features

### 🎨 Design
- **Dark Theme**: Modern, eye-catching dark color scheme
- **Fully Animated**: Smooth scroll animations, hover effects, and micro-interactions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Glass Morphism**: Modern UI elements with backdrop blur effects
- **Gradient Accents**: Beautiful purple-blue gradient highlights

### 📑 Sections Included
1. **Landing Page & About Me** - Hero section with animated code block
2. **Skills** - Technical skills with animated progress bars
3. **Internships/Work Experience** - Timeline-based experience display
4. **Projects** - Interactive project cards with hover effects
5. **Training** - Workshop and training programs attended
6. **Certifications** - Professional certifications and achievements
7. **Achievements** - Awards and accomplishments
8. **Co-curricular Activities** - Extracurricular involvement
9. **Education** - Academic background timeline
10. **Contact** - Functional contact form with validation

### ⚡ Animations
- **Typing Effect**: Hero section with typewriter animation
- **Scroll Animations**: Elements fade in as you scroll
- **Skill Bar Animations**: Progress bars animate on scroll
- **Counter Animations**: Numbers animate when in view
- **Parallax Effects**: Depth-based scrolling in hero section
- **Hover Effects**: Interactive feedback on all interactive elements
- **Floating Particles**: Ambient background animation
- **Smooth Transitions**: Premium feel throughout the site

## 🚀 Quick Start

### Prerequisites
- A web browser (Chrome, Firefox, Safari, or Edge)
- Git installed on your computer
- A GitHub account

### Local Development

1. **Clone or Download the Repository**
   ```bash
   # If using Git
   git clone https://github.com/yourusername/yourusername.github.io.git
   
   # Or download and extract the ZIP file
   ```

2. **Open in Browser**
   - Navigate to the project folder
   - Open `index.html` in your preferred web browser

3. **Start Development**
   - Edit the content in `index.html` to personalize
   - Modify styles in `styles.css`
   - Add interactivity in `script.js`

## 🌐 Deploy to GitHub Pages

### Method 1: User Site (username.github.io)

1. **Create a New Repository**
   - Go to [GitHub](https://github.com)
   - Click the **+** icon and select **New repository**
   - Name it exactly: `yourusername.github.io` (replace with your GitHub username)
   - Make it **Public**
   - Click **Create repository**

2. **Push Your Files**
   ```bash
   cd yourusername.github.io
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository **Settings**
   - Scroll to **GitHub Pages** section
   - Under **Source**, select **Deploy from a branch**
   - Select **main** branch and **/ (root)** folder
   - Click **Save**

4. **Access Your Site**
   - Wait 2-5 minutes for deployment
   - Visit: `https://yourusername.github.io`

### Method 2: Project Site

1. **Push to Existing Repository**
   ```bash
   git add .
   git commit -m "Add portfolio website"
   git push
   ```

2. **Enable GitHub Pages**
   - Go to repository **Settings** → **GitHub Pages**
   - Select **main** branch and click **Save**

3. **Access Your Site**
   - Visit: `https://yourusername.github.io/repository-name`

## 📝 Customization Guide

### Personal Information

Edit these sections in `index.html`:

#### 1. Name and Title
```html
<!-- In the hero section -->
<h1 class="hero-title">
    <span class="animate-text">Hi, I'm</span>
    <span class="name-highlight animate-text-delay">YOUR_NAME</span>
</h1>
```

#### 2. About Me Section
```html
<!-- In the About section -->
<p>
    Replace this with your own bio...
</p>
```

#### 3. Contact Information
```html
<!-- In the contact section -->
<div class="contact-item">
    <i class="fas fa-envelope"></i>
    <span>your.email@example.com</span>
</div>
```

#### 4. Social Links
```html
<!-- Update your social media links -->
<a href="https://github.com/yourusername" class="social-link" aria-label="GitHub">
    <i class="fab fa-github"></i>
</a>
```

### Skills and Progress Bars

Modify the skill percentages in `index.html`:
```html
<div class="skill-progress" data-progress="85"></div>
<!-- Change 85 to your skill percentage -->
```

### Projects

Update project cards with your own projects:
```html
<div class="project-card">
    <div class="project-image">
        <div class="project-placeholder">
            <i class="fas fa-YOUR_ICON"></i>
        </div>
    </div>
    <div class="project-content">
        <h3 class="project-title">Your Project Name</h3>
        <p class="project-description">Your project description...</p>
        <div class="project-tech">
            <span>Tech1</span>
            <span>Tech2</span>
        </div>
    </div>
</div>
```

### Timeline Events

For experience and education:
```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <h3 class="timeline-title">Your Title</h3>
        <span class="timeline-company">Company Name</span>
        <span class="timeline-date">Date Range</span>
        <p class="timeline-description">Description...</p>
        <div class="timeline-tags">
            <span>Skill1</span>
            <span>Skill2</span>
        </div>
    </div>
</div>
```

## 🎨 Color Customization

Modify the CSS variables in `styles.css`:

```css
:root {
    --bg-primary: #0a0a0f;          /* Main background */
    --bg-secondary: #12121a;        /* Section backgrounds */
    --accent-primary: #6c5ce7;     /* Primary accent color */
    --accent-secondary: #a29bfe;   /* Secondary accent */
    --text-primary: #ffffff;        /* Main text */
    --text-secondary: #b2b2cc;      /* Secondary text */
}
```

### Color Palette Suggestions

**Purple Theme (Current)**
- Primary: `#6c5ce7`
- Secondary: `#a29bfe`

**Blue Theme**
- Primary: `#0984e3`
- Secondary: `#74b9ff`

**Green Theme**
- Primary: `#00b894`
- Secondary: `#55efc4`

**Orange Theme**
- Primary: `#e17055`
- Secondary: `#fab1a0`

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🛠 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Vanilla JavaScript for interactivity
- **Font Awesome 6** - Icon library
- **Google Fonts** - Typography (Poppins & Fira Code)
- **GitHub Pages** - Free hosting platform

## 📂 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── README.md           # Documentation
└── .gitignore          # Git ignore file (optional)
```

## 🔧 Advanced Customizations

### Add More Sections

1. Add HTML structure in `index.html`
2. Add styles in `styles.css`
3. Add animations in `script.js`

### Add Animations

Use the `data-animate` attribute:
```html
<div data-animate="fade-up">
    <!-- Your content -->
</div>
```

Available animations:
- `fade-up`
- `fade-left`
- `fade-right`
- `fade-in`

### Form Backend

The contact form is currently frontend-only. To receive emails:

1. **Formspree** (Recommended)
   ```html
   <form action="https://formspree.io/f/yourformid" method="POST">
   ```

2. **EmailJS**
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Follow their integration guide

3. **Netlify Forms**
   ```html
   <form name="contact" netlify>
   ```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Font Awesome** for the amazing icon library
- **Google Fonts** for beautiful typography
- **Unsplash** for placeholder images (if used)
- **GitHub Pages** for free hosting

## 📬 Contact

Feel free to reach out for collaborations or questions:
- **GitHub**: [yourusername](https://github.com/yourusername)
- **LinkedIn**: [yourprofile](https://linkedin.com/in/yourprofile)
- **Email**: your.email@example.com

---

**Made with ❤️ and lots of ☕**

**Last Updated**: March 2025