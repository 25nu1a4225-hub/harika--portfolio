# G. Harika's Portfolio

A modern, responsive personal portfolio made with plain HTML, CSS, and JavaScript. No framework, build step, or package installation is required.

## Project structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── images.jpeg                  # G. Harika's portrait
    │   ├── project-resume-builder.svg
    │   └── project-skillbridge.svg
    ├── certificates/                    # Add completed certificates
    └── resume/
        └── resume.pdf                   # Add your PDF here
```

## Run locally in VS Code

1. Open the `portfolio` folder in VS Code.
2. Install the **Live Server** extension by Ritwick Dey (ID `ritwickdey.LiveServer`). **Prettier** is optional.
3. Open `index.html` and choose **Go Live** from the status bar (or right-click the file and choose **Open with Live Server**).
4. The website opens in your browser and reloads as you edit files.

Google Fonts and Font Awesome are loaded from CDNs, so an internet connection is needed for those visual extras.

## Personal details

The portfolio is filled with the provided details:

- Name: G. Harika
- College: NSRIT
- Degree: B.Tech CSE (Artificial Intelligence and Machine Learning)
- Study period: 2025–2029
- Email: harikajeswanth@gmail.com
- LinkedIn: [Harika's LinkedIn profile](https://www.linkedin.com/in/harika-gembali-22a44743b?utm_source=share_via&utm_content=profile&utm_medium=member_android)
- Skills: C, Python, Java, HTML, CSS
- Projects: Resume Builder, SkillBridge

No GitHub URL was provided, so the page does not show a GitHub link. Project repository links and Resume Builder technologies can be added in `index.html` when known. Replace bracketed placeholders for earlier education, certificates, and achievements with accurate details.

## Change the portrait

The supplied photograph is `assets/images/images.jpeg` and appears in the hero and About sections. Replace that image with your new portrait, or update both references in `index.html`. Keep the portrait alt text descriptive.

## Add your resume

Place the PDF at `assets/resume/resume.pdf`. The View and Download buttons check for this file first. The downloaded filename is `G-Harika-Resume.pdf`.

## Configure the contact form

The form validates input in the browser. To deliver messages, create a form at [Formspree](https://formspree.io/), copy its endpoint, and set `FORM_ENDPOINT` near the bottom of `script.js` to that endpoint. Test on the deployed site. Do not put secret API keys in frontend code.

## Deploy

### GitHub Pages

1. Push this folder's contents to the root of a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Open the published URL shown in the Pages settings.

### Netlify

Import the GitHub repository or drag the portfolio folder into Netlify's manual deploy area. Use the project root as the publish directory; no build command is needed.
