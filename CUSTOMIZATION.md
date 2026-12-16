# Portfolio Customization Guide — Mohd Yasin

Your portfolio is intentionally structured so that **all personal details, images, skills, education, projects, certifications, learning items, and contact settings** live in one centralized file:

`src/config/portfolioData.ts`

You do **not** need to edit layout or component files to update your content.

---

## 1. Update Personal Info, Social Links & Profile Photo

Open `src/config/portfolioData.ts`:
- Edit `portfolioData.personal` (`name`, `roleHeadline`, `shortIntro`, `college`, `location`, etc.).
- Edit `portfolioData.socialLinks` to put your real GitHub, LinkedIn, Instagram, and Email URLs.
- To replace your profile photo:
  1. Put your new photo inside `public/images/` (e.g., `public/images/mohd-yasin-profile.jpg`).
  2. Update `profileImageHero` and `profileImageAbout` in `src/config/portfolioData.ts`.

---

## 2. Update Your Resume PDF

1. Save your real resume PDF as `public/resume/Mohd_Yasin_Resume.pdf` (replacing the starter placeholder file).
2. If you choose a different filename, update `resumeUrl` and `resumeFileName` in `portfolioData.personal`.

---

## 3. Add, Edit, or Remove Projects

In `src/config/portfolioData.ts`, find the `projects` array:
- **Edit a placeholder**: Update `Project One`, `Project Two`, or `Project Three` with your real `title`, `shortDescription`, `fullDescription`, `technologies`, `githubUrl`, `liveUrl`, and set `isPlaceholder: false`.
- **Add unlimited projects**: Copy any object inside `projects` and append it to the array. Category filter buttons update automatically.
- **Change project thumbnails**: Place screenshots in `public/images/` and point `thumbnail` to `/images/your-screenshot.jpg`.
- **Delete a project**: Remove its object from the `projects` array.

---

## 4. Update Education, Skills, Certifications & Currently Learning

- **Education (`portfolioData.education`)**: Add your Intermediate / Class XII, Class X, or future degrees to the array (or remove the placeholder template entry).
- **Technical Skills (`portfolioData.skills.categories`)**: Add or remove strings inside any category's `skills` array, or add a new category object.
- **Certifications & Achievements (`portfolioData.certifications`)**: Add certificate images to `public/images/`, set `certificateImage`, `credentialUrl`, `organization`, `date`, and `category`.
- **Currently Learning (`portfolioData.currentlyLearning`)**: Update topics, descriptions, and focus tags anytime.

---

## 5. Enable Direct Contact Form Email Delivery

By default (`provider: 'mailto'`), submitting the contact form opens the visitor's default email app pre-filled with your email address (`portfolioData.contact.email`).

To send form submissions directly from the webpage without opening an email app:
1. Sign up for a free key at **Web3Forms** (`https://web3forms.com`) or create a form endpoint on **Formspree** (`https://formspree.io`).
2. Update `portfolioData.contact` in `src/config/portfolioData.ts`:
   ```ts
   contact: {
     email: 'your-real-email@example.com',
     location: 'Hyderabad, Telangana, India',
     availabilityText: '...',
     provider: 'web3forms',
     formEndpoint: 'https://api.web3forms.com/submit',
     web3formsAccessKey: 'YOUR_ACTUAL_KEY_HERE',
   }
   ```

---

## 6. Local Development & Production Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check & build production bundle in dist/
npm run preview  # Preview the production build locally
```
