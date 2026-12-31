# 🌐 Personal Portfolio Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![EmailJS](https://img.shields.io/badge/EmailJS-contact_form-FF6C37?style=flat-square)
![No build step](https://img.shields.io/badge/build-none-lightgrey?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**Personal Portfolio Website** is a clean, multi-page personal site for **Iqbolshoh Ilhomjonov**, a Full-Stack Web Developer from Samarkand. It is written in plain **HTML, CSS and JavaScript** and has five pages: home, about, a portfolio grid loaded from one JSON file, a contact page with a working **EmailJS** form, and a custom 404 page. It has no framework, nothing to install and no build step. Put it on any static web server and it runs.

![Home page](./screenshots/home.jpg)

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Use](#-how-to-use)
- [Getting Started](#️-getting-started)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- 🏠 **Home page**: a photo, a short introduction, "About me" and "See Projects" buttons, and social icons (GitHub, LinkedIn, Telegram, Instagram, YouTube).
- 👤 **About page**: a second photo and a short bio.
- 🗂️ **JSON-driven portfolio**: `portfolio.html` fetches `src/js/projects.json` and builds one card per project. Each card has a preview image, a link, a GitHub icon and a one-click **source download** (`archive/refs/heads/main.zip`). To add a project, add one JSON object.
- ✉️ **Working contact form**: messages go through [EmailJS](https://www.emailjs.com/), so no backend is needed. The browser checks the required fields, the button changes to "Sending...", and a success or error message appears under the form.
- 📇 **Direct contacts**: email, phone and GitHub links on the contact page.
- 🚫 **Custom 404 page**: `.htaccess` sends Apache's 403 and 404 errors to `404.html`.
- 🔎 **SEO and sharing tags**: a meta description, keywords and Open Graph tags on every page.
- 📱 **Responsive**: separate layouts for desktop, tablet and phone (breakpoints at 1024, 768 and 480 px, plus smaller ones).
- 🎨 **One look everywhere**: the Poppins font, a purple (`#7d2ae8`) accent and Font Awesome 6 icons.

## 👀 Screenshots

| Home | About |
| :---: | :---: |
| ![Home](./screenshots/home.jpg) | ![About](./screenshots/about.jpg) |
| **Contact** | **Message sent** |
| ![Contact](./screenshots/contact.jpg) | ![Contact form after sending](./screenshots/contact-sent.jpg) |
| **Portfolio** | **404 page** |
| ![Portfolio](./screenshots/portfolio.jpg) | ![404 page](./screenshots/404.jpg) |

### 📱 Mobile

| Home | About | Portfolio | Contact | 404 |
| :---: | :---: | :---: | :---: | :---: |
| <img src="./screenshots/mobile-home.jpg" alt="Mobile home" width="150"> | <img src="./screenshots/mobile-about.jpg" alt="Mobile about" width="150"> | <img src="./screenshots/mobile-portfolio.jpg" alt="Mobile portfolio" width="150"> | <img src="./screenshots/mobile-contact.jpg" alt="Mobile contact" width="150"> | <img src="./screenshots/mobile-404.jpg" alt="Mobile 404" width="150"> |

## 🧭 How to Use

### Add or change a project

Every card on the portfolio page comes from `src/js/projects.json`. To add one, append an object to the array:

```json
{
    "name": "My New Project",
    "url": "https://my-project.example.com/",
    "img": "src/images/projects/my-new-project.png",
    "github": "https://github.com/your-name/my-new-project"
}
```

| Key | Meaning |
| --- | --- |
| `name` | Title shown under the preview image |
| `url` | Where the card opens: a live demo, or the repository if there is no demo |
| `img` | Preview image in `src/images/projects/`; a 16:9 ratio looks best |
| `github` | Optional. Adds the GitHub icon and a download link for the `main` branch ZIP |

Cards appear in the same order as in the file.

### Set up the contact form

The form in `contact.html` uses EmailJS. To receive messages in your own inbox:

1. Create a free account at [emailjs.com](https://www.emailjs.com/), then add an email service and an email template.
2. Use these variables in the template: `{{from_name}}`, `{{email_id}}`, `{{message}}`, `{{to_name}}`.
3. In `src/js/script.js`, replace the public key in `emailjs.init("...")`, and the service and template IDs in `emailjs.send("service_...", "template_...", ...)`.

### Personalise it

- Photos: `src/images/iqbolshoh1.jpg` (home) and `src/images/iqbolshoh2.jpg` (about).
- Texts, social links and meta tags: the HTML pages.
- Contact details: the `contact__info` block in `contact.html`.
- Colours and fonts: the CSS files in `src/css/`.

## 🛠️ Getting Started

### Requirements

- Any modern browser.
- Any static web server. `portfolio.html` loads its data with `fetch()`, which doesn't work from `file://`, so opening the file by double-clicking it won't show the projects.
- An internet connection for the CDNs (Google Fonts, Font Awesome, EmailJS).

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/personal-portfolio-website.git
cd personal-portfolio-website
```

### 2️⃣ Start a local server

```bash
python3 -m http.server 8000
# or
npx serve .
# or
php -S localhost:8000
```

### 3️⃣ Open it in your browser

<http://localhost:8000>

### Deploying

Upload the folder to any static host, such as GitHub Pages, Netlify, Vercel or shared hosting. On Apache, the included `.htaccess` turns on the custom 404 page.

## 📂 Project Structure

```
personal-portfolio-website/
├── index.html               # Home page
├── about.html               # About page
├── portfolio.html           # Portfolio grid, built from projects.json by an inline script
├── contact.html             # Contact form and direct contact details
├── 404.html                 # Custom "page not found" page (self-contained styles)
├── .htaccess                # Apache: ErrorDocument 403/404 → /404.html
├── favicon.ico
├── src/
│   ├── css/
│   │   ├── header.css       # Header and navigation
│   │   ├── home-about.css   # Home and About layout
│   │   ├── social-icons.css # Round social buttons
│   │   ├── portfolio.css    # Portfolio cards
│   │   ├── contact.css      # Contact form and info
│   │   └── style.css        # Older shared styles (not linked by any page)
│   ├── js/
│   │   ├── projects.json    # Portfolio data
│   │   └── script.js        # EmailJS contact form logic
│   └── images/
│       ├── iqbolshoh1.jpg   # Home photo
│       ├── iqbolshoh2.jpg   # About photo
│       ├── banner.png
│       └── projects/        # Portfolio preview images
├── screenshots/             # Images used in this README
└── LICENSE
```

## 🖥 Technologies Used

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![EmailJS](https://img.shields.io/badge/EmailJS-FF6C37?style=for-the-badge)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)
![Apache](https://img.shields.io/badge/Apache-D22128?style=for-the-badge&logo=apache&logoColor=white)

## 🤝 Contributing

Contributions are welcome! Some ideas:

- a dark mode toggle that remembers the choice;
- a hamburger menu for small phones;
- a skills and experience timeline on the About page;
- tags and a filter (PHP, JavaScript, Laravel…) on the portfolio grid;
- a spam check (honeypot or reCAPTCHA) for the contact form;
- WebP preview images for faster loading.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit your changes: `git commit -m "Add my idea"`.
4. Push the branch and open a pull request.

## 📜 License

This project is open-source and available under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
