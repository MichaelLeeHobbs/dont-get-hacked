# Don't Get Hacked

**A short, plain-English guide to keeping your Gmail, Microsoft, and Discord accounts from getting stolen.**
Written for regular people and gamers — no tech background needed — and current on the attacks actually
hitting people in 2026 (including the Google Family Link "hacker-becomes-your-parent" takeover).

[![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](./LICENSE)
&nbsp;PRs and translations welcome.

> Written after two people we care about got hacked within 3 weeks of each other (2026). They were both
> hit the **exact same way**, and a few simple settings would have stopped it. This guide is those
> settings, in plain language. Take it one step at a time.

**Who this is for:** anyone with a Gmail, Microsoft/Xbox/Minecraft, or Discord account — especially
teens, gamers, and non-technical folks who just want the short version that works. If you want an
exhaustive 300-tip reference instead, see [personal-security-checklist](https://github.com/Lissy93/personal-security-checklist).

**How to use it:** read the two boxes at the top *first*, then work down. You can also grab the
[printable PDF](#pdf) to hand to someone.

---

## ⚠️ Read this box first

- **Do all of this on a device you trust.** If the computer that got hacked (or that you think has a
  virus on it) is the one you're using, **stop.** A virus watches everything you type — so setting up
  new passwords *on it* just hands them to the hacker. First get the virus off (wipe/reset the
  computer, or have someone clean it and confirm it's clean), **or** just do these steps on a
  different, safe device like your phone or another computer.
- **Never pay** anyone to "secure" or "recover" your account. Real help is always free. Paying = scam.

---

## 🚨 Is one of your accounts hacked RIGHT NOW? Do this first

If a hacker is *currently* in your account, changing your password alone does **not** kick them out —
they can already be logged in. Do these **in order, from a clean device** (see the box above):

1. **Change the account's password** to a brand-new one.
2. **Sign out of ALL devices / everywhere.** This is the important part — it's what actually kicks the
   hacker out. (Where to click is in each account's section below. Don't try to guess which devices are
   "the hacker" — just sign out *everything* and log back in yourself.)
3. **Look for sneaky changes the hacker left behind** (these survive a password change):
   - Email: any **forwarding** or **filters/rules** they added to steal or hide your mail; any
     **recovery email/phone** you don't recognize.
   - Any **"connected apps"** or **"authorized apps"** you don't recognize — remove them.
4. **Then** do the normal protection steps below so it can't happen again.

> If it's your **Gmail** and it says **"ask a parent"** — that's a specific nasty attack. Jump to the
> [Gmail section](#gmail--the-most-important-one-and-the-parent-trap); sadly there may be no quick fix,
> but it's explained there.

---

## How people actually get hacked (30-second version)

Almost nobody gets hacked by someone guessing their password. Here's what really happens:

1. You run a file you shouldn't — a "free" game mod, a cheat, a crack, an installer a stranger sent, or a
   download from a site a search result or an AI assistant pointed you to (anything ending in **`.exe`**).
   It's secretly a **virus that steals passwords** ("info-stealer").
2. In a couple of seconds it copies **every password your web browser saved** — *and* it copies your
   **"logged-in passes."** (When you log in somewhere, your browser holds a little pass that says
   "this is really me, don't ask again." The virus steals that pass.)
3. With that stolen pass, the hacker **walks straight into your account — no password needed, and your
   2-step code and passkey don't even get asked for**, because to the website it looks like you're
   already logged in.

So the two things that stop this are **(1) never running those files**, and **(2) not letting your
browser be the thing that stores your passwords.** Everything below builds on that.

---

## A link from an AI is not a safety check

Ask an AI assistant a question and it will happily hand you links. **Those links are not checked for
safety.** The AI is repeating what it found in search results and on pages it read, and neither of those
is vetted either. A fake site can rank near the top of search, and a good fake looks *identical* to the
real one, logo and all. It happens: an AI answer points at a lookalike of a well-known site, and the
download on that site is a virus.

This is true of **every** AI assistant, Google's, Claude, ChatGPT, all of them. It's how the technology
works, not one company being careless. So treat them all the same way.

For anything you're going to **download, install, or log into**:

- **Don't click the AI's link.** Go to the site the way you normally would, or type in the address you
  already know is right.
- **Read the web address character by character** before you type a password or run a download. One
  swapped or added letter is the entire trick.

  Real: **example.com**
  Fake: **example.com.it**

  The second one has nothing to do with the first. What matters is the *end* of a web address, not the
  start. Whoever owns the ending can put any words they like in front of it, including a real company's
  name, so read a web address from the right. If you have to squint at it, don't use it: go to the site
  the way you normally would instead.
- If the AI **can't tell you where the link came from**, treat it as unverified.

It's the same rule as #1 below: if you didn't go get the program yourself from the maker's official site,
don't run it.

---

## Words you'll see (quick definitions)

- **Passkey** — the *best* login there is. Instead of a password, you unlock the account with your
  **fingerprint, face, or phone PIN.** There's nothing to type, so it can't be phished or copied. Most
  accounts let you add one, and you should.
- **Authenticator app** — a free phone app (like **Google Authenticator**, **Microsoft Authenticator**,
  or **Authy**) that shows a **6-digit code that changes every 30 seconds.** You type it when logging
  in, proving it's you.
- **2FA / 2-step verification / two-step / MFA** — all names for the **same idea**: after your
  password, the site asks for a *second* proof (a passkey, an authenticator code, etc.). Turn it on.
- **Backup codes / recovery codes** — a short list of one-time codes the site gives you *in case* you
  lose your phone. **Print them or write them on paper** and keep them somewhere safe. They're your
  "spare key."
- **Password manager** — an app (we recommend **Bitwarden**, free) that remembers all your passwords in
  one locked vault, so you don't save them in the browser (which is what the virus steals).

---

## The 5 things that protect you (in plain order)

1. **Never run random `.exe` files, installers, cracks, cheats, or "free" mods.** This is the #1 thing
   that gets people. (Real Minecraft mods are **`.jar`** files from **CurseForge** or **Modrinth** —
   never an installer a stranger links you. And the rule for *everything:* if a program wants to
   install and you didn't go get it yourself from the maker's official site, don't run it.)
2. **Use a password manager (Bitwarden), not your browser, to store passwords.**
3. **Turn on a passkey or authenticator app** on every account (not text-message codes — see below).
4. **Gmail only: turn on Advanced Protection** — the one thing that blocks the scary "hacker becomes
   your parent" lockout (explained in the Gmail section).
5. **Save your backup codes on paper**, and set up your recovery email/phone, so a bad day is a
   10-minute fix instead of losing the account forever.

Do #1 and #2 and you've shut the door both victims were walked through. Do all five and you're a
*much* harder target than almost everyone. (You can still be *tricked* into handing access over — see
the scam warnings at the end — so stay a little suspicious even after this.)

---

## Set up your password manager (do this carefully — it holds everything)

Because Bitwarden will hold *all* your passwords, protect it well:

1. Install **Bitwarden** (free) from your phone's app store or **bitwarden.com** — on a device you
   trust (see the top box).
2. Pick a **strong master password you can remember** — and **write it on paper**, kept somewhere safe.
   ⚠️ **Bitwarden has no "forgot password."** If you forget the master password, the vault is gone
   forever. The paper copy is your safety net.
3. **Turn on 2FA for Bitwarden itself** (Settings → Security) using an authenticator app — so even your
   password vault has a second lock.
4. Add your logins to Bitwarden. You can move them all at once, or just add each one as you log in over
   the next week — either is fine.
5. **Only after you can see your logins inside Bitwarden**, remove them from your browser and stop the
   browser saving new ones:
   - Chrome/Edge: **Settings → "Autofill and passwords" → Google Password Manager (or the browser's
     password page) → turn OFF "Offer to save passwords,"** then delete the saved ones.
   - ⚠️ If you exported a **file** of passwords to move them, **delete that file and empty the trash
     right after** — it's a plain, readable list of every password.
6. **If you're doing this because you were hacked:** after moving your passwords, **change the
   important ones** (your email, anything with money, and any password you'd used on more than one
   site). The virus already copied the old ones.

---

## Gmail — the most important one (and the "parent" trap)

Your Google account is the master key: it's the recovery address for most of your other accounts, so
if it falls, a lot falls with it. It also has a **special nasty attack** worth understanding.

### The "hacker made themselves your parent" attack
Once a hacker is in your Google account, they can:
1. Change your **birthday to under 13**, then
2. Add **their own account as your "parent"** using Google's Family Link (the tool real parents use to
   supervise kids), then
3. Reset the password (which logs you out).

Now every time you try to sign in, Google asks a **"parent" to approve it** — and the "parent" is the
hacker. As of 2026 there is often **no quick self-service way out** of this; getting back in can take
weeks of asking Google real humans, and might not work. **Your normal 2-step verification does not stop
this attack.** (See [Already locked out?](#already-locked-out-quick-pointers) at the end if this already
happened.)

### The one setting that prevents it: Advanced Protection
The security researchers who discovered this attack report that **if your account has Advanced
Protection turned on, it can't be added to a family group** — which blocks the whole attack. (Google
has admitted the attack is real but hasn't officially confirmed this fix, so treat it as the *best
known* protection, not a written guarantee.) It's still the strongest thing you can do.

Turn it on here → **g.co/advancedprotection**

- You can turn it on using just a **passkey** (available since 2024) — you don't need to buy special
  security-key gadgets (though those are even stronger).
- It also forces passkey sign-in, blocks shady apps from reaching your Gmail, and adds extra virus
  checks on downloads.
- Trade-off: it's stricter. A few older apps that read your Gmail may stop working, and **losing your
  way in is harder to fix** — so do the next part first.

> **Before turning on Advanced Protection, make sure you have *two* ways back in** — for example a
> passkey on your phone **plus** printed backup codes, or a second passkey on another device. If your
> only passkey is on one phone and you lose that phone, Advanced Protection can lock *you* out for good.

### Gmail checklist
1. Go to **myaccount.google.com** → click **Security** (left side).
2. Under **"How you sign in to Google,"** add a **passkey.** (Can't find it? Use the search box at the
   top and type *passkey*.)
3. Turn on **2-Step Verification**; set an **authenticator app** as the method (not text messages).
   **Save the backup codes on paper.**
4. Now you have two ways in → go to **g.co/advancedprotection** and turn on **Advanced Protection.**
5. Security → **"Your devices"** → if you were hacked, **sign out of devices** (don't worry if some are
   named weird model numbers like "SM-G991U" — those are just phones; signing out is always safe, you
   just log back in).
6. Check your **recovery email and phone** are correct and *yours*.

---

## Microsoft account (Outlook · Xbox · Minecraft · Windows)

In 2026 Microsoft is moving away from passwords and **turning off text-message codes** for personal
accounts, in favor of passkeys, the Microsoft Authenticator app, and a backup email.

### Microsoft checklist
1. Go to **account.microsoft.com** → **Security.**
2. Add a **passkey** (Windows Hello, your phone, or a security key), and set up the **Microsoft
   Authenticator** app.
3. Turn on **Two-step verification.**
4. Go to **Security → Advanced security options → Recovery code** → **generate and print it.** Keep it
   somewhere safe (ideally two spots). It's an important backup if you ever lose your other ways in.
5. Set a **recovery email you actually control**, and test that you can receive mail there.
6. Review **recent activity**; if anything looks wrong, **sign out everywhere** — but only *after* your
   new passkey works, so you don't lock yourself out.
7. *Optional, only once you have two working ways in + your recovery code saved:* you can "go
   passwordless" (remove the password as a sign-in option). This kills the thing that gets phished —
   but note it does **not** stop the logged-in-pass theft from step 1 up top, so rule #1 still matters.
8. If it's a kid's/Minecraft account inside a Microsoft **Family**, know **who the family organizer
   is**, and lock down *that* account with a passkey too — it's the master key to the family.

---

## Discord

Discord supports **passkeys** and authenticator-app 2FA. Discord says a passkey "renders 99% of hacking
attempts useless." Avoid text-message 2FA if you can (phone numbers can be stolen).

### Discord checklist
1. Open **Settings** (the gear, bottom-left) → **My Account.**
2. Under **"Password and Authentication":** turn on **Authenticator App** two-factor and **save the
   backup codes on paper.**
3. Under **"Security Keys":** add a **passkey.**
4. Use a **unique password** from Bitwarden, and make sure the **email** on your Discord is one *you*
   control and have secured (ideally your Advanced-Protection Gmail above).
5. **Never** click "free Nitro" or "I'll gift you a game, just log in here" links, and **never scan a QR
   code someone sends you** — a fake "scan to log in" QR is the #1 way Discord accounts get stolen. Only
   scan a Discord QR code that *you* opened on Discord's own login screen.
6. **Settings → Authorized Apps** → these are other sites/apps you've clicked "Log in with Discord" on.
   Remove any you don't recognize (it's safe — you'll just log in again next time if you need it).

---

## Do-it-today list (start at the top)

Safe, reversible stuff first — save the harder-to-undo steps for after your backups are set:

1. Install **Bitwarden**, set a master password (**write it on paper**), turn on its 2FA.
2. Add a **passkey** to Gmail, Microsoft, and Discord.
3. Turn on **2-step with an authenticator app** everywhere, and **print the backup/recovery codes** (two
   copies, two places).
4. Make sure you have **two ways back in**, *then* turn on **Gmail Advanced Protection**
   (g.co/advancedprotection).
5. Move passwords into Bitwarden, confirm they're there, **then** clear them from your browser.
6. When an AI answer or a search result links you to something you'd **download or log into**, go to the
   site yourself instead of clicking the link.
7. Promise yourself: **no random `.exe`, no cracks, no "free" mods or cheats. Ever.**

The people who get hacked skipped exactly these steps. You've got this. 💪

---

## Already locked out? (quick pointers)
- **Gmail with the "parent" lockout:** there's no reliable self-serve fix. The things that have worked
  for some people: message **@TeamYouTube** and **@GoogleHelp** on X (Twitter) explaining a hacker used
  Family Link to lock you out (free), and/or use **Google One** support to chat with a real Google
  agent and ask them to escalate it. It can take weeks and may not work — so rebuild your other accounts
  on a fresh, secured email in the meantime.
- **Microsoft:** account.live.com/acsr (recovery form) — give as much proof as you can.
- **Discord:** support.discord.com → Submit a Request → "Hacked Account," with proof it's yours.

---

## PDF

A printable, hand-it-to-someone version lives at **[`dont-get-hacked.pdf`](./dont-get-hacked.pdf)**.
To rebuild it yourself: `npm install && npm run build:pdf` (uses [md-to-pdf](https://github.com/simonhaenisch/md-to-pdf)).

## Contributing

Corrections, clearer wording, and translations are very welcome — open an issue or PR. Two rules:
**(1)** keep it plain-language (a scared newbie should understand every line), and **(2)** cite a source
for any security claim so it stays accurate as things change.

## License

[CC0 1.0 Universal](./LICENSE) — public domain. Copy it, translate it, print it, repackage it, put it on
your own site, whatever helps. No permission or credit needed (though a link back is always appreciated).

## Sources
- Google Family Link takeover attack + Advanced Protection as the reported defense —
  [privacyguides.org (2026-05-29)](https://www.privacyguides.org/news/2026/05/29/google-family-link-exploit-enables-account-lockout-and-surveillance/),
  [techwolf12.nl](https://techwolf12.nl/blog/google-family-link-exploit/),
  [ReversingLabs (2026-05-20)](https://www.reversinglabs.com/blog/parental-control-flaw-google-account)
- Google Advanced Protection (what it does, passkey enrollment since 2024) —
  [support.google.com/7539956](https://support.google.com/accounts/answer/7539956?hl=en),
  [support.google.com/7519408](https://support.google.com/accounts/answer/7519408?hl=en),
  [9to5Google (2024-07-10)](https://9to5google.com/2024/07/10/google-advanced-protection-program-passkey/)
- Microsoft passwordless / turning off SMS codes / recovery —
  [microsoft.com security blog (2026-05-07)](https://www.microsoft.com/en-us/security/blog/2026/05/07/world-passkey-day-advancing-passwordless-authentication/),
  [support.microsoft.com — stop sending SMS codes](https://support.microsoft.com/en-us/accounts-billing/manage/microsoft-to-stop-sending-sms-codes-for-personal-accounts),
  [support.microsoft.com — keep account secure](https://support.microsoft.com/en-us/accounts-billing/manage/how-to-help-keep-your-microsoft-account-secure)
- Discord passkeys + two-factor —
  [support.discord.com — passkeys](https://support.discord.com/hc/en-us/articles/25966860846231-Security-Keys-Passkeys-and-Passwordless-Login-on-Discord),
  [support.discord.com — MFA setup](https://support.discord.com/hc/en-us/articles/219576828-Setting-up-Multi-Factor-Authentication)
