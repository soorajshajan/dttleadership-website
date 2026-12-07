# Do The Thing Leadership: Your Website Guide

This is your website: **https://dttleadership.com**

It's a simple one-page site. There is no website builder, no monthly fee, and nothing to update or patch.
The only yearly cost is the domain name, about $20–25 a year at GoDaddy.

This guide covers everything you need to keep it running and make changes yourself.

---

## 1. What you own (and where to log in)

Everything below should be in **your** name, with **your** email and payment card.

| What | Website | What it does | Cost |
|---|---|---|---|
| **GitHub** | github.com | Stores and hosts the website | Free |
| **GoDaddy** | godaddy.com | Owns the name `dttleadership.com` | ~$20–25/yr |
| **Calendly** | calendly.com | The booking calendar on the site | Free |
| **ImprovMX** | improvmx.com | Forwards `info@dttleadership.com` to your inbox | Free |

**Once a year:** make sure **auto-renew** is on for the domain in GoDaddy and the card on file is current.
If the domain expires, the website and the info@ email both stop working.

**Tip:** don't change anything in GoDaddy's **DNS** settings unless this guide says to.
Those settings connect the domain to the site and to your email.

---

## 2. How to make a change (no software needed)

All changes are made on the GitHub website. Changes go live about 1–2 minutes after you save.

1. Go to github.com and sign in.
2. Open the website repository: https://github.com/soorajshajan/dttleadership-website
3. Click the file you want to change (see the table in section 3).
4. Click the ✏️ **pencil icon** (top right of the file).
5. Make your change. Use **Ctrl+F** / **Cmd+F** to find the words you want to edit.
6. Click **Commit changes…** → **Commit changes**.
7. Wait 1–2 minutes, then refresh dttleadership.com. If you still see the old version,
   do a hard refresh (Ctrl+Shift+R or Cmd+Shift+R).

**Made a mistake?** Every change is saved in history. Open the file and click **History**
to see past versions, then copy the old text back. Nothing is ever permanently lost.

**Rules of thumb when editing `index.html`:**
- Only change the plain words *between* the tags. In `<p>Hello there</p>`, only edit `Hello there`.
- Don't delete anything inside `< >` angle brackets.
- Apostrophes and quotes in normal text are fine.

---

## 3. Where things are

| To change… | Edit this file | Look for |
|---|---|---|
| Any text on the page (headline, About story, steps, etc.) | `index.html` | Search for the words you see on the site |
| Booking calendar link | `js/main.js` | `CALENDLY_URL` (top of file) |
| LinkedIn icon in the footer | `js/main.js` | `LINKEDIN_URL` (top of file) |
| Contact email | `index.html` | `info@dttleadership.com` (appears 4 times; change all) |
| Photos | `images/` folder | See section 5 |
| Colors | `css/styles.css` | The `:root` block at the very top |

You can ignore the other files. `CNAME` must stay exactly as it is, because it connects your domain.

---

## 4. Booking calls (Calendly)

People book through the calendar in the "Book a free 15-minute call" section.

- **Change your availability, meeting length, or questions:** do it in Calendly
  (calendly.com → your event → Edit). The website updates automatically.
- **Only if your Calendly link changes:** open `js/main.js` and paste the new link:
  ```js
  const CALENDLY_URL = "https://calendly.com/your-name/15min";
  ```
- If `CALENDLY_URL` is ever empty (`""`), the site shows an "email me" message instead of the calendar.

---

## 5. Replacing photos

1. In GitHub, open the `images` folder.
2. Click **Add file → Upload files**.
3. Drag in your new photo, **named exactly the same** as the one it replaces (for example, `about.jpg`).
4. Click **Commit changes**. The new photo replaces the old one.

| File | Where it's used | Best shape |
|---|---|---|
| `about.jpg` | About section. **Your headshot goes here.** | Square, ~1000×1000 |
| `hero.jpg` | Top of the page, right side | Landscape, ~1600px wide |
| `plant-floor.jpg` | Darkened background behind the quote | Landscape, ~2000px wide |

Keep photos under about 400 KB so the page loads fast. https://squoosh.app shrinks photos for free.
Use photos you took or have the rights to.

---

## 6. If something looks broken

| Problem | What to check |
|---|---|
| Site doesn't load at all | GoDaddy: is the domain expired? Is auto-renew on? |
| "Not secure" warning | GitHub repo → **Settings → Pages**: is **Enforce HTTPS** ticked? |
| Calendar box is empty | Is the Calendly link in `js/main.js` correct? Try opening it on its own. |
| Page looks jumbled after an edit | You probably removed a `<` or `>`. Open the file's **History** and restore the previous version. |
| Emails to info@ not arriving | Log in to ImprovMX and check the domain shows as active. |

---

## 7. Previewing on your computer (optional)

On GitHub, click the green **Code** button → **Download ZIP**. Unzip it and double-click `index.html`
to open the site in your browser. This is only for looking; changes there don't go live until you upload them.

---

### Photo credits
The current photos are free to use under the [Unsplash License](https://unsplash.com/license):
- `hero.jpg`: https://unsplash.com/photos/XBWF6_TEsFM
- `plant-floor.jpg`: https://unsplash.com/photos/iE8gGyIrAAw
- `about.jpg`: https://unsplash.com/photos/Ass0DusYDk4

`SETUP.md` has the one-time setup steps. You shouldn't need them unless you ever rebuild from scratch.
