# 💼 JavaScript Personal Portfolio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![EmailJS](https://img.shields.io/badge/EmailJS-contact_form-FF6C37?style=flat-square)
![No build step](https://img.shields.io/badge/build-none-lightgrey?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

A clean, multi-page developer portfolio for **Iqbolshoh Ilhomjonov**, a Full-Stack Web Developer from Samarkand. It is plain **HTML, CSS and JavaScript**: five pages, a project grid built from one JSON file, a contact form that sends real email through **EmailJS**, and a custom 404 page. No framework, no install, no build step.

![Home page](./screenshots/home.jpg)

## 📑 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🏠 **Home page** with a photo, a short intro, "About me" / "See Projects" buttons and round social icons.
- 👤 **About page** with a second photo and a short bio.
- 🗂 **JSON-driven project grid**: `portfolio.html` reads `src/js/projects.json` and draws one card per project, with a preview image, a GitHub link and a one-click source ZIP download.
- ✉️ **Working contact form** through EmailJS, with no backend: browser validation, a "Sending..." state, and a clear success or error message.
- 📇 **Direct contacts**: email, phone, Telegram, WhatsApp and GitHub on the contact page.
- 🚫 **Custom 404 page**, wired up for Apache through `.htaccess`.
- 🔎 **SEO and sharing**: meta description, keywords and Open Graph tags on every page.
- 📱 **Responsive** layouts for desktop, tablet and phone.
- 🎨 **One look everywhere**: Poppins font, a purple `#7d2ae8` accent and Font Awesome 6 icons.

## 📸 Screenshots

### 🖥 Desktop

| Home | About |
| :---: | :---: |
| ![Home](./screenshots/home.jpg) | ![About](./screenshots/about.jpg) |
| **Portfolio grid** | **Card hover** |
| ![Portfolio](./screenshots/portfolio.jpg) | ![Portfolio card hover](./screenshots/portfolio-hover.jpg) |
| **404 page** | **Contact page** |
| ![404 page](./screenshots/404.jpg) | ![Contact](./screenshots/contact.jpg) |

### ✉️ Contact form states

| Filling in (invalid email) | Sending... |
| :---: | :---: |
| ![Filling in the form](./screenshots/contact-filling.jpg) | ![Sending](./screenshots/contact-sending.jpg) |
| **Message sent** | **Send failed** |
| ![Message sent](./screenshots/contact-sent.jpg) | ![Send failed](./screenshots/contact-error.jpg) |

### 📱 Mobile (390 px)

| Home | About | Portfolio | Contact | Sent | 404 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="./screenshots/mobile-home.jpg" alt="Mobile home" width="130"> | <img src="./screenshots/mobile-about.jpg" alt="Mobile about" width="130"> | <img src="./screenshots/mobile-portfolio.jpg" alt="Mobile portfolio" width="130"> | <img src="./screenshots/mobile-contact.jpg" alt="Mobile contact" width="130"> | <img src="./screenshots/mobile-contact-sent.jpg" alt="Mobile message sent" width="130"> | <img src="./screenshots/mobile-404.jpg" alt="Mobile 404" width="130"> |

### 📟 Tablet (768 px)

| Home | Portfolio | Contact |
| :---: | :---: | :---: |
| <img src="./screenshots/tablet-home.jpg" alt="Tablet home" width="220"> | <img src="./screenshots/tablet-portfolio.jpg" alt="Tablet portfolio" width="220"> | <img src="./screenshots/tablet-contact.jpg" alt="Tablet contact" width="220"> |

## 🧭 How to Use

### ➕ Add a project

Every card comes from `src/js/projects.json`. Append one object:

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
| `name` | Title under the preview image |
| `url` | Where the card opens: a live demo, or the repository |
| `img` | Preview image in `src/images/projects/` (16:9 looks best) |
| `github` | Optional: adds the GitHub icon and a `main` branch ZIP download |

Cards keep the order of the file.

### 📮 Connect the contact form

1. Create a free [EmailJS](https://www.emailjs.com/) account, an email service and a template.
2. Use the template variables `{{from_name}}`, `{{email_id}}`, `{{message}}` and `{{to_name}}`.
3. In `src/js/script.js`, put your public key in `emailjs.init("...")` and your service and template IDs in `emailjs.send(...)`.

### 🎨 Make it yours

- 🖼 Photos: `src/images/iqbolshoh1.jpg` (home) and `src/images/iqbolshoh2.jpg` (about).
- ✏️ Texts, social links and meta tags: the HTML pages.
- 📇 Contact details: the `contact__info` block in `contact.html`.
- 🎨 Colours and fonts: `src/css/`.

## 🚀 Getting Started

`portfolio.html` loads its data with `fetch()`, which browsers block on `file://`, so serve the folder over HTTP:

```bash
git clone https://github.com/Iqbolshoh/javascript-personal-portfolio.git
cd javascript-personal-portfolio
python3 -m http.server 8000   # or: npx serve .   or: php -S localhost:8000
```

Then open <http://localhost:8000>. Google Fonts, Font Awesome and EmailJS load from CDNs, so you need an internet connection.

**Deploy** by uploading the folder to any static host (GitHub Pages, Netlify, Vercel, shared hosting). On Apache, `.htaccess` turns on the custom 404 page.

## 🗂 Structure

```
javascript-personal-portfolio/
├── index.html            # Home
├── about.html            # About
├── portfolio.html        # Project grid (inline script reads projects.json)
├── contact.html          # Contact form + direct contacts
├── 404.html              # Self-contained "page not found"
├── .htaccess             # ErrorDocument 403/404 → /404.html
├── favicon.ico
├── src/
│   ├── css/              # header, home-about, social-icons, portfolio, contact
│   ├── js/
│   │   ├── projects.json # Portfolio data
│   │   └── script.js     # EmailJS contact form logic
│   └── images/           # Photos, banner and project previews
├── screenshots/          # Images used in this README
└── LICENSE
```

## 🛠 Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![EmailJS](https://img.shields.io/badge/EmailJS-FF6C37?style=for-the-badge)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)

## 🤝 Contributing

Ideas that would make it better:

- 🌙 a dark mode toggle that remembers the choice;
- 🍔 a hamburger menu for small phones;
- 🏷 tags and a filter (PHP, JavaScript, Laravel…) on the project grid;
- 🛡 a honeypot spam check on the contact form;
- 🖼 WebP preview images for faster loading.

Fork the repo, create a branch (`git checkout -b feature/my-idea`), commit, push and open a pull request.

## 📄 License

Released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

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
