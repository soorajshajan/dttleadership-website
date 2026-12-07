# One-Time Setup and Handoff

These steps get dttleadership.com live and hand ownership to the site owner, so he can run it alone.
**Principle: every account ends up in the owner's name, email, and payment card.**
The builder (you) gets added as a helper, not the owner.

---

## Step 1. GitHub (hosting)

Set the site up in **his** GitHub account from the start. That avoids moving it later.

1. He creates a free account at https://github.com/signup (if he doesn't have one), using his email.
2. In his account: **+** → **New repository**
   - Name: `dttleadership-website` (any name works because the site uses a custom domain)
   - **Public** → **Create repository**
3. To keep building it yourself: his repo → **Settings → Collaborators → Add people** → add your
   GitHub username. You can then upload and edit files without his password.
4. Upload the site: on the repo page click **uploading an existing file** and drag in everything
   from the handoff ZIP (`index.html`, `CNAME`, `.nojekyll`, `README.md`, `SETUP.md`, and the
   `css`, `js`, `images` folders) → **Commit changes**.
5. **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main** / **(root)** → **Save**.

> Already created the repo in your own account? Move it to him: repo → **Settings** → scroll to
> **Danger Zone** → **Transfer ownership** → enter his username. Then redo the Custom domain step
> (Step 2B) in his copy.

---

## Step 2. Domain (GoDaddy)

### A. Get the domain into his GoDaddy account
The domain was bought in your GoDaddy account. Move it to his:
1. He creates a GoDaddy account (his email).
2. In **your** GoDaddy: **My Products → dttleadership.com → Domain Settings** → look for
   **Transfer to another GoDaddy account** (also called "Change account"). Enter his customer
   number or email. Moving within GoDaddy is free and doesn't affect the website.
3. In **his** account: turn **Auto-renew ON** and add his payment card.

(Alternative if you'll still be making DNS changes for a while: do the DNS step below first,
then move the domain.)

### B. Point the domain at GitHub
GoDaddy → **My Products → dttleadership.com → DNS**:
1. Delete the existing **A** record for `@` (often "Parked"), plus any Forwarding.
2. Add four **A** records, Name `@`:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. **CNAME** record, Name `www` → value `soorajshajan.github.io`

Then in GitHub, in his repo → **Settings → Pages → Custom domain** → `dttleadership.com` → **Save**.
When the check passes (minutes, sometimes up to 24h), tick **Enforce HTTPS**.

Recommended: in his **account** Settings → **Pages** → **Add a domain**, verify
`dttleadership.com` (add the TXT record GitHub gives you in GoDaddy DNS). This stops anyone else
from claiming the domain on GitHub.

---

## Step 3. Booking (Calendly)

Calendly must be **his** account, because it reads his calendar and books his time.

1. He signs up at https://calendly.com (free) and connects his Google or Outlook calendar.
2. Create an event: **Free 15-Minute Call**, 15 min, Zoom, Google Meet, or phone.
3. Copy the event link, then in GitHub edit `js/main.js`:
   `const CALENDLY_URL = "https://calendly.com/his-name/15min";`
4. Add his LinkedIn URL to `LINKEDIN_URL` in the same file (optional).

---

## Step 4. Email forwarding (info@dttleadership.com)

1. He signs up at https://improvmx.com (free), adds `dttleadership.com`,
   and creates the alias `info` → his personal email.
2. Add the **MX** and **TXT** records ImprovMX shows in GoDaddy DNS
   (delete any existing GoDaddy MX records first).
3. Send a test email to info@dttleadership.com.

---

## Step 5. Final content

- [ ] Replace `images/about.jpg` with his headshot (square)
- [ ] He reads through all the text on the live site and is happy with it
- [ ] Calendly link set and a test booking made (then cancelled)
- [ ] LinkedIn link added (or left hidden)

---

## Handoff checklist

Go through this together, ideally on a quick call where he does each step himself.

- [ ] GitHub repo is in **his** account; he can sign in
- [ ] Domain is in **his** GoDaddy account, **auto-renew ON**, his card on file
- [ ] Calendly is **his** account, connected to **his** calendar
- [ ] ImprovMX is **his** account; a test email reached him
- [ ] https://dttleadership.com loads with the padlock (HTTPS)
- [ ] He has made one practice edit himself (e.g. change a word in `index.html`, check it's live, change it back)
- [ ] He knows where `README.md` is (his maintenance guide)
- [ ] Two-factor authentication is on for his GitHub and GoDaddy accounts
- [ ] Optional: remove yourself as a collaborator on GitHub, or stay on as backup help
