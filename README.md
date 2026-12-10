# Gaurav Pratap Singh · Portfolio

A "production control room" portfolio: interactive terminal, live AWS architecture map, animated WSC registration flow, postmortem-style case studies, side projects, a CI/CD "deploy me" pipeline and a ⌘K command palette.

**Stack:** React 19 + Vite, Tailwind CSS v4, Framer Motion, Express 5 API, Nodemailer.

## Run it on a Mac

1. Install Node.js 20 or newer from https://nodejs.org (the LTS button). Check with `node -v`.
2. Unzip `gaurav-portfolio.zip`, open Terminal, and go into the folder:
   ```bash
   cd ~/Downloads/gaurav-portfolio
   npm install
   ```
3. Turn on email (optional, see below), then start everything with one command:
   ```bash
   npm start
   ```
   Open http://localhost:5174. Stop it with Ctrl + C.

While editing, run `npm run server` in one Terminal tab and `npm run dev` in another, then open http://localhost:5173. Changes show up instantly.

## Get contact form messages by email

1. Turn on 2-Step Verification for your Google account.
2. Create an App Password at https://myaccount.google.com/apppasswords (name it "Portfolio"). Copy the 16 letters.
3. In the project folder: `cp .env.example .env`, then open `.env` and fill in `SMTP_USER`, `SMTP_PASS` (the app password, no spaces) and `MAIL_TO`.
4. Restart with `npm start`. The Terminal should say `email ON`. Send yourself a test from the form.

Every message is also saved to `server/messages.jsonl`. Pressing Reply in Gmail answers the visitor directly. Never commit `.env`; it is already in `.gitignore`.

## Edit content

All text lives in `src/data.js`. The resume PDF is `public/Gaurav_Pratap_Singh_Resume.pdf`. Images and clips are in `public/media/`.
