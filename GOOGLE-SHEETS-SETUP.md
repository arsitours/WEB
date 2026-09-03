# Connecting the website forms to Google Sheets and email

This guide sets up the two inquiry forms on the website so that, when someone
submits one:

1. the details are added as a new row in **your Google Sheet**,
2. **you** get an email with the details,
3. **the visitor** gets a thank-you email.

No coding knowledge is needed. Follow it in order and it takes about 20 minutes.

> **About the "from" address.** You asked for the emails to be sent from
> `info@arsitours.com`. Please read [Step 7](#step-7-sending-from-infoarsitourscom)
> before you start, because there is one condition attached to that. If it turns
> out not to be possible for you, everything else still works, and the emails
> simply come from the Google account you use in Step 3.

---

## What you will end up with

| Piece                             | What it does                                            |
| --------------------------------- | ------------------------------------------------------- |
| A Google Sheet                    | Two tabs, one per form, holding every submission        |
| An Apps Script                    | The small program that writes rows and sends the emails |
| Two settings on your website host | Tells the website where to send submissions             |

---

## Step 1. Create the Google Sheet

1. Go to [sheets.new](https://sheets.new) while signed in to the Google account
   you want to own this.
2. Rename the file (top left) to **ARS I-Tours Website Inquiries**.
3. At the bottom left there is one tab called `Sheet1`. Right-click it, choose
   **Rename**, and call it exactly:

   ```
   General Inquiries
   ```

4. Click the **+** at the bottom left to add a second tab, and rename that one
   exactly:

   ```
   Umrah Inquiries
   ```

> The names must match exactly, including the capital letters and the space.
> The script looks them up by name.

You do **not** need to add any column headings. The script writes them for you
the first time a form is submitted.

---

## Step 2. Open the Apps Script editor

With the Sheet still open:

1. In the menu, click **Extensions → Apps Script**.
2. A new tab opens with a file called `Code.gs` containing a few lines of
   sample code.
3. Select everything in that file and delete it.

---

## Step 3. Paste in the script

Copy everything in the box below and paste it into the empty `Code.gs`.

```javascript
/**
 * ARS I-Tours, website inquiry handler.
 *
 * Receives a submission from the website, writes it to the correct sheet tab,
 * emails the office, and sends the visitor a thank-you.
 */

// ── SETTINGS ────────────────────────────────────────────────────────────────
// 1. Invent a secret word and put it here. It must match the GOOGLE_SCRIPT_TOKEN
//    you add to the website in Step 6. Treat it like a password.
const SHARED_TOKEN = "CHANGE-ME-TO-A-LONG-RANDOM-WORD";

// 2. Where you want to receive the notification emails.
const NOTIFY_EMAIL = "info@arsitours.com";

// 3. The name visitors see in the "from" field of the thank-you email.
const SENDER_NAME = "ARS I-Tours";

// 4. Leave as "" for now. See Step 7 of the guide before changing it.
const SEND_AS_ALIAS = "";
// ────────────────────────────────────────────────────────────────────────────

const TABS = {
  general: "General Inquiries",
  umrah: "Umrah Inquiries",
};

const HEADERS = [
  "Received",
  "Form",
  "Name",
  "Email",
  "Phone",
  "Interest",
  "Travellers",
  "Umrah details",
  "Message",
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Reject anything that does not carry the shared secret.
    if (data.token !== SHARED_TOKEN) {
      return json({ ok: false, error: "unauthorised" });
    }

    const tabName = TABS[data.formType] || TABS.general;
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tabName);

    if (!sheet) {
      return json({ ok: false, error: "Sheet tab not found: " + tabName });
    }

    // Write the column headings once, the first time anything is submitted.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      data.formType === "umrah" ? "Private Umrah" : "General",
      data.name || "",
      data.email || "",
      data.phone || "",
      data.interest || "",
      data.travellers || "",
      data.details || "",
      data.message || "",
    ]);

    notifyOffice(data);
    thankVisitor(data);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

/** Email to the office with the submission. */
function notifyOffice(data) {
  const subject =
    "Website inquiry: " +
    (data.formType === "umrah" ? "Private Umrah" : data.interest || "general") +
    " - " +
    data.name;

  const body = [
    "A new inquiry has come in from the website.",
    "",
    "Name:       " + (data.name || ""),
    "Email:      " + (data.email || ""),
    "Phone:      " + (data.phone || "not given"),
    "Interest:   " + (data.interest || "not specified"),
    "Travellers: " + (data.travellers || "not specified"),
    data.details ? "\nUmrah details:\n" + data.details : "",
    "",
    "Message:",
    data.message || "",
    "",
    "Received: " + new Date().toLocaleString(),
  ].join("\n");

  const options = {
    name: SENDER_NAME,
    replyTo: data.email, // so you can reply straight to the traveller
  };
  if (SEND_AS_ALIAS) options.from = SEND_AS_ALIAS;

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body, options);
}

/** Thank-you email to the visitor. */
function thankVisitor(data) {
  if (!data.email) return;

  const firstName = String(data.name || "").split(" ")[0];

  const body = [
    "Assalamu alaikum " + firstName + ",",
    "",
    "Thank you for contacting ARS I-Tours. We have received your inquiry and",
    "will come back to you personally, usually within one business day.",
    "",
    "If your travel dates are close, the fastest way to reach us is WhatsApp",
    "on +1 (847) 514-1744.",
    "",
    "For your records, this is what you sent us:",
    "",
    data.message || "",
    "",
    "Warm regards,",
    "Abdul Rub Syed (Shameem)",
    "ARS I-Tours",
    "+1 (847) 514-1744",
    "info@arsitours.com",
    "https://www.arsitours.com",
  ].join("\n");

  const options = {
    name: SENDER_NAME,
    replyTo: NOTIFY_EMAIL,
  };
  if (SEND_AS_ALIAS) options.from = SEND_AS_ALIAS;

  MailApp.sendEmail(data.email, "Thank you for contacting ARS I-Tours", body, options);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
```

### Now change one line

Find this line near the top:

```javascript
const SHARED_TOKEN = "CHANGE-ME-TO-A-LONG-RANDOM-WORD";
```

Replace the text inside the quotes with a long random word of your own, for
example `arsi-2026-kf83jdue92`. **Write it down**, you need the identical text
in Step 6.

Click the **save icon** (or press Ctrl+S / Cmd+S).

---

## Step 4. Deploy the script as a web app

1. Top right, click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill it in:
   - **Description:** `Website inquiry handler`
   - **Execute as:** `Me (your@email.com)`
   - **Who has access:** `Anyone`
4. Click **Deploy**.

> "Anyone" sounds alarming, but it only means the address can be reached without
> a Google login. Nothing happens without the secret word from Step 3, and the
> script only ever writes rows and sends these two emails.

---

## Step 5. Approve the permissions

The first deployment asks for permission:

1. Click **Authorize access** and pick your Google account.
2. You will probably see **"Google hasn't verified this app"**. This is normal
   for a script you wrote yourself. Click **Advanced**, then
   **Go to (your project name) (unsafe)**.
3. Review what it asks for (send email as you, and edit this spreadsheet) and
   click **Allow**.

You are then shown a **Web app URL** ending in `/exec`, like:

```
https://script.google.com/macros/s/AKfycb...................../exec
```

**Copy that URL.** You need it in the next step.

---

## Step 6. Tell the website where to send submissions

The website needs two settings. Where you put them depends on how the site is
running.

### If the site is live on Vercel

1. Open your project on [vercel.com](https://vercel.com).
2. Go to **Settings → Environment Variables**.
3. Add these two, then click **Save**:

   | Name                  | Value                             |
   | --------------------- | --------------------------------- |
   | `GOOGLE_SCRIPT_URL`   | the `/exec` URL from Step 5       |
   | `GOOGLE_SCRIPT_TOKEN` | the exact secret word from Step 3 |

4. Go to the **Deployments** tab and redeploy the latest deployment, so the new
   settings are picked up.

### If you are running the site on your own computer

Create a file called `.env.local` in the project folder, containing:

```
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/AKfycb..../exec
GOOGLE_SCRIPT_TOKEN=your-secret-word-from-step-3
```

Then stop the site (`Ctrl+C` in the terminal) and start it again with
`npm run dev`. Environment settings are only read at startup.

> `.env.local` is deliberately ignored by version control, so your secret word
> is never committed.

---

## Step 7. Sending from info@arsitours.com

By default, the emails come from whichever Google account you used in Step 3.

To make them come from `info@arsitours.com`, that address must be one Gmail is
allowed to send as. There are two ways this is normally true:

- **`info@arsitours.com` IS the Google account** you used in Step 3. Then it
  already sends from that address, and there is nothing more to do.
- **You have added it as a "Send mail as" alias** in that Gmail account, and
  verified it by clicking the confirmation link Google emails to it.

To add it as an alias:

1. In Gmail, click the gear icon → **See all settings**.
2. Open the **Accounts and Import** tab.
3. Next to **Send mail as**, click **Add another email address**.
4. Enter `info@arsitours.com`, follow the prompts, and click the verification
   link Google sends to that mailbox.

Once it is verified, go back to the Apps Script and change:

```javascript
const SEND_AS_ALIAS = "";
```

to:

```javascript
const SEND_AS_ALIAS = "info@arsitours.com";
```

Save, then **Deploy → Manage deployments → edit (pencil) → Version: New version
→ Deploy**.

> **If you cannot verify the alias** (for example you do not control that
> mailbox), leave `SEND_AS_ALIAS` as `""`. Everything still works. The emails
> come from your Google account instead, and because `replyTo` is set, replies
> still go to the right place. **Do not** put an address in `SEND_AS_ALIAS` that
> you have not verified, because Gmail will simply ignore it, and it can make
> your messages more likely to land in spam.

---

## Step 8. Test it

1. Open the website's **Contact** page and submit the form with your own email
   address in it.
2. Check, in order:
   - a new row appeared in the **General Inquiries** tab,
   - `info@arsitours.com` received the notification,
   - the address you typed received the thank-you.
3. Do the same on the **Private Umrah** page and confirm the row lands in the
   **Umrah Inquiries** tab instead.

### If nothing happens

| What you see                                 | Usually means                                                                                                          |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| No row, no emails                            | `GOOGLE_SCRIPT_URL` is missing or wrong, or the site was not restarted after adding it                                 |
| Row appears, no emails                       | Gmail's daily sending limit is reached (100/day on a free account), or `SEND_AS_ALIAS` is set to an unverified address |
| "We could not send your inquiry" on the site | The script URL is unreachable. Re-copy the `/exec` URL from **Deploy → Manage deployments**                            |
| Rows land in the wrong tab                   | A tab name does not match exactly. Check for a stray space or capital letter                                           |

To see what the script itself thought, open the Apps Script editor and click
**Executions** in the left sidebar. Each submission is listed with any error.

---

## Everyday use

- **Reading submissions:** just open the Sheet. Newest rows are at the bottom.
- **Changing the thank-you wording:** edit the `thankVisitor` function in the
  script, save, then redeploy as a **New version** (Step 7 shows how). Editing
  without redeploying changes nothing on the live site.
- **Changing where notifications go:** change `NOTIFY_EMAIL`, save, redeploy.
- **Adding a column:** add the value to both `HEADERS` and the `sheet.appendRow([...])`
  list, keeping them in the same order.

## A note on limits

A free Gmail account can send about **100 emails a day** through Apps Script,
and each submission sends two. That is roughly 50 inquiries a day, far above
normal volume. A Google Workspace account raises this to 1,500.
