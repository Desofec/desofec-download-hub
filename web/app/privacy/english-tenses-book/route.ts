// Standalone HTML outside the site layout so this app policy loads no analytics, sign-in or other scripts.
const supportEmail = 'desofeclimited@gmail.com';

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Privacy Policy - English Tenses Book (Android app)</title>
<meta name="description" content="Privacy policy for the English Tenses Book Android app (com.appstamami.english.tenses) by Desofec Trillion International Ltd.">
<meta name="referrer" content="no-referrer">
<style>
body{margin:0;background:#fff;color:#1f2328;font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
main{max-width:760px;margin:0 auto;padding:32px 20px 56px}
h1{font-size:1.75rem;line-height:1.25;margin:0 0 8px}
h2{font-size:1.2rem;margin:32px 0 8px}
p{margin:0 0 12px}
.meta{color:#59636e;margin-bottom:24px}
a{color:#0969da}
@media (prefers-color-scheme:dark){body{background:#0d1117;color:#e6edf3}.meta{color:#9198a1}a{color:#4493f8}}
</style>
</head>
<body>
<main>
<h1>Privacy Policy &ndash; English Tenses Book</h1>
<p class="meta">Android app: English Tenses Book (<code>com.appstamami.english.tenses</code>), version 2.0.0<br>Developer: Desofec Trillion International Ltd<br>Effective date: December 8, 2026</p>

<p>English Tenses Book is an offline English grammar reference and practice app. This policy describes how the app handles information. It applies to version 2.0.0 of the app and later versions unless this policy is revised. It does not cover earlier versions of the app, the Desofec website that hosts this page, or Google Play.</p>

<h2>No personal data collected or shared by the app</h2>
<p>The app does not collect, transmit or share personal data. It has no account registration, advertising, in-app purchases, analytics, tracking, crash-reporting service or remote server. It requests no Android permissions, including no internet permission. All lessons, examples and quiz explanations are bundled inside the app, and the app contains no links to external websites or online content.</p>

<h2>Information stored only on your device</h2>
<p>If you save a lesson as a favorite or change appearance settings, the app stores those choices locally on your device. They are not sent to us or shared with anyone. The app disables Android cloud backup and device-to-device transfer for its data.</p>
<p>Quiz answers and results are used only during the current quiz attempt. The app does not keep a quiz history. Android may temporarily keep an open screen, including an in-progress quiz, so it can be restored as part of normal Android behavior.</p>

<h2>Deleting your data</h2>
<p>Open <strong>About &gt; Reset favorites and settings</strong> in the app to remove its stored favorites and settings. Clearing the app&rsquo;s storage in Android settings or uninstalling the app also removes them.</p>

<h2>Third parties</h2>
<p>The app contains no advertising or third-party data-collection SDKs. Installation and updates through Google Play are handled separately by Google under Google&rsquo;s own policies.</p>

<h2>Contacting support</h2>
<p>The app does not contact us. If you choose to email us, we receive your email address and whatever you include in your message, which pass through email providers. We use them only to reply to your request. Please do not send passwords or other sensitive information.</p>

<h2>This web page</h2>
<p>This policy is hosted on the Desofec website. The page uses no cookies, analytics or scripts. As with any website, the hosting provider (Vercel) may process technical request data, such as your IP address and browser details, to deliver the page. The website&rsquo;s own <a href="/privacy">privacy policy</a> covers the website; it does not apply to the app.</p>

<h2>Children</h2>
<p>The educational content is suitable for a general audience. The app does not collect personal data from anyone, including children.</p>

<h2>Changes to this policy</h2>
<p>If a future version of the app changes these practices, we will update this policy and its effective date before that version is released.</p>

<h2>Contact</h2>
<p>Desofec Trillion International Ltd<br>Email: <a href="mailto:${supportEmail}">${supportEmail}</a></p>
</main>
</body>
</html>
`;

export function GET() {
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}
