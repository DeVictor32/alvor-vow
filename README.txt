VOW — Wedding Photography Website Template by ALVOR
Designed in Brussels. Merci.

Welcome, and thank you for choosing VOW.
This guide assumes no technical experience. Follow it slowly, one step at a time.

WHAT YOU RECEIVED
- index.html  -> your page: name, texts, photos, packages and form
- style.css   -> colours, fonts, spacing and layout
- script.js   -> animations, gallery filters, lightbox, FAQ and form validation
- README.txt  -> this guide

STEP 1 — SEE YOUR SITE
1. Unzip the folder.
2. Double-click index.html.
3. Your site opens in your browser with the demo photographer, Sofia Almeida.
Nothing is online yet. This is only on your computer.

STEP 2 — OPEN THE FILES TO EDIT
You need a free code editor. We recommend Visual Studio Code:
1. Download it at code.visualstudio.com and install it.
2. Open VS Code, choose File > Open Folder, and select your VOW folder.
3. Click index.html on the left. This is where most changes happen.
Tip: after every change, save with Ctrl+S (Windows) or Cmd+S (Mac), then refresh the browser.

STEP 3 — PUT YOUR NAME EVERYWHERE
1. In index.html, press Ctrl+H (Windows) or Cmd+Option+F (Mac).
2. Search for: Sofia Almeida
3. Replace with your name and choose Replace All.
4. Also search for Sofia<br>Almeida and replace with YourFirst<br>YourLast.
5. Search for the signature >Sofia< and replace Sofia with your first name.

STEP 4 — REPLACE THE PHOTOS
The demo photos are placeholders from Pexels. Replace them with your own work.
1. In index.html, find a photo link. It looks like:
   https://images.pexels.com/photos/10792714/pexels-photo-10792714.jpeg?...
2. Replace the whole link with the link to your photo, or put your photo file
   in the same folder and write only its name, for example: hero.jpg
3. Vertical photos work best in the arch and gallery.
4. Change the alt text too: it describes the photo for Google and accessibility.
Photo tip: if a face is cut off, open style.css, find object-position,
and try center 20%, center 30% or center 10% until it looks right.

STEP 5 — CHANGE TEXTS, PACKAGES AND PRICES
Everything written on the page lives in index.html.
Search for the words you see on screen, for example Essential, Signature,
From €1,450, or the FAQ questions, and type your own text over them.
Do not delete the symbols around the text, such as <p> and </p>.

STEP 6 — CHANGE COLOURS (OPTIONAL)
1. Open style.css.
2. At the very top you will find:
   --ivory: #FAF7F0;  (background)
   --ink: #2B2620;    (main text)
   --gold: #B08D57;   (gold details)
   --sand: #E7DFD2;   (fine lines)
3. Replace a colour code with your own and save. The whole site updates.

STEP 7 — CONNECT THE BOOKING FORM
Important: a static website cannot send email by itself.
The form is ready and validated, but it needs a free form service to deliver enquiries to your inbox.
We recommend Formspree:
1. Go to formspree.io and create a free account.
2. Create a new form and copy your form endpoint. It looks like:
   https://formspree.io/f/xxxxxxxx
3. In index.html, find: <form id="bookingForm" novalidate>
   Change it to: <form id="bookingForm" action="https://formspree.io/f/xxxxxxxx" method="POST">
   using your own endpoint.
4. In script.js, find the block starting with const form= and delete that whole block,
   so submissions go directly to Formspree.
5. Publish the site (Step 8), send yourself a test enquiry, and confirm it arrives by email.
Never share your site before testing the form once.

STEP 8 — PUBLISH YOUR SITE
Easiest way, free, with Netlify:
1. Go to netlify.com and create a free account.
2. Drag your whole VOW folder onto the Netlify deploy area.
3. Wait a few seconds. Netlify gives you a public link.
4. You can later connect your own domain in Netlify settings.
Vercel and GitHub Pages also work if you prefer them.

STEP 9 — FINAL CHECK BEFORE SHARING
- Your name appears in the menu, intro, About and footer.
- All demo photos were replaced with yours.
- Packages and prices are yours.
- The form test arrived in your email.
- You opened the site on your phone and everything fits.

LICENSE
You may use VOW for one website, personal or commercial, and customise it freely for that site.
You may not resell, share, redistribute or offer the template files as a template.
Demo photos are Pexels placeholders and should be replaced with your own work.

Designed in Brussels. Merci, and congratulations on your new site.
