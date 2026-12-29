# Navii's website

One page, three files, no build tools. Open it, read it, change it.

It was designed and built with AI as a pair, and every file is here for you to change.

---

## Open it

Double-click `index.html`. That's it. Everything works from your own folder, including the fonts.

To edit, open the files in any text editor (VS Code, Notepad, whatever you use). Save, then refresh the browser.

---

## What's in here

```
index.html                    the page: all the words and structure
styles.css                    how it looks: colours, type, spacing
script.js                     the small bits of movement
README.md                     this file
fonts.css                     the two fonts, embedded (don't edit)
favicon.svg                   the little face in the browser tab
navii-portrait.jpg            your photo in the About card (680x850, 92 KB)
project-this-site.jpg         card 01's image: a crop of this site's hero (1200x750)
project-sphinx.jpg            card 02's image: a before/after panel made for that patch (1200x750)
portrait-placeholder.svg      the grey figure that used to stand in for your photo (now unused)
project-placeholder.svg       grey stand-in for a card image (unused right now; a real photo or screenshot is better)
```

Everything sits in one folder, so any photo or image you add later just goes next to `index.html` and you point at it by name.

---

## Fill in your stuff

Every spot that used to need you read like this:

> `[ One line about what you do ]`

They showed up grey with a dotted orange underline, and each one had a comment above it starting with `👉`.

Nothing on the page is a placeholder any more. Here is what went where, so you can find and edit any of it:

| Where | What goes there | Status |
|---|---|---|
| `<title>` | the browser tab title | filled |
| `description` meta tag | one line for when someone shares the link | filled |
| hero eyebrow | your city | filled (Shivamogga) |
| hero lede | one line about what you do | filled |
| about paragraphs | your About copy, in your own words | filled |
| toolbox chips | tools and skills you actually use | filled (edit freely) |
| footer | your name | filled |
| portrait image + alt | your photo, and a description of it | filled (navii-portrait.jpg) |
| work section lede | one line about the work in the grid | filled (edit freely) |
| project cards 01 and 02 | title, one line, what you learned, real link, image | filled |
| a third project card | add one when you have it - see "Add a project" | empty for now |
| contact line | what you want to be contacted about | filled (edit the sentence to your taste) |
| email link | your real email, in both the `href` and the text | filled (naveenkumarhngugal@gmail.com) |
| three social links | Instagram, GitHub, LinkedIn | filled |

When a slot is filled, delete the `class="ph"` on that element so the grey dotted style goes away. For example:

```html
<p class="hero-lede ph">[ One line about what you do ]</p>
```
becomes
```html
<p class="hero-lede">I edit video and I'm learning to build things.</p>
```

---

## Add a project

There are two cards now, and the grid sits them side by side. A third goes after card 02, same place in the file.

1. Open `index.html` and find `<!-- 👉 TO ADD A PROJECT` (around the middle).
2. Copy one whole block, from `<article class="card reveal">` down to its `</article>`.
3. Paste it after the last card, still inside `<div class="grid">`.
4. Change the copy inside: the tags, the title, the one line, the "What I learned" line, and the link.
5. Change the number badge (`<span class="card-num">02</span>`) to the next number.
6. Point `src` at a real image in the same folder (1200x750 crops sit best in the grid) and rewrite its `alt`.

Two cards fill the row. A third drops onto a second row and leaves one empty column at desktop width, which looks fine - the grid is not built for exactly two.

The link is the important one:

```html
<a class="card-link" href="https://example.com/your-project">View project <span aria-hidden="true">→</span></a>
```

Cards 01 and 02 have real links, so they no longer carry `data-placeholder-link` and clicking them opens the real thing. While that attribute is on a card, clicking the link shows a small note instead of going anywhere, which is what you want while the site is still being filled in. Once every card has a real link, you can delete block 6 in `script.js`.

The dashed "Your next project goes here" tile is gone, so the section shows only real work.

---

## Add your photo

1. Put your photo in the same folder as `index.html`, for example `me.jpg`.
2. In `index.html`, find the portrait block in the about section.
3. Change `src` to your file name, and rewrite `alt` so it describes the photo:

```html
<img src="me.jpg" alt="Navii at a laptop, mid edit" width="640" height="800" loading="lazy">
```

Keep `width` and `height` roughly right (a 4:5 photo works best). They stop the page from jumping while the image loads.

The same goes for project images: drop the file in the same folder, change the `src` and the `alt` on the card you're filling in. Around 1200 × 750 looks best there.

---

## Change the colours

Open `styles.css`. Section 2 near the top is the whole palette:

```css
--paper:        #FBF6EE;   /* page background            */
--ink:          #191512;   /* main text, near-black      */
--accent:       #F15A3C;   /* coral, the main pop        */
--accent-2:     #2E9C7D;   /* mint                       */
--accent-3:     #F5C452;   /* butter                     */
```

Change a hex code and save. Everything that uses that colour follows: buttons, the characters, the highlight behind your name, the contact card.

Two things to know:

- Each colour has a `-deep` and an `-ink` partner. Those are the darker versions used for faces and for text. If you change `--accent`, change `--accent-deep` and `--accent-ink` to a darker shade of the same hue, or the faces and links will look washed out.
- `--ink` is also the contact card's background. If you make it light, the text on that card will disappear. Change `--paper` and `--ink` together if you want a light card.

Want to check a colour is readable? Put the text colour and the background colour into any contrast checker and aim for 4.5 or higher for body text.

---

## Change the fonts

The two fonts are Bricolage Grotesque (headings) and Inter (body). They're embedded inside `fonts.css` so the site still looks right when you open it from your own folder, which browsers otherwise block.

To swap them, the simplest way is Google Fonts:

1. Go to fonts.google.com, pick a font, copy the `<link>` it gives you.
2. Paste that link into `index.html` where it says `<!-- fonts -->` near the top, above the `styles.css` line.
3. In `styles.css`, section 3, change `--font-display` or `--font-body` to the new font's name.

```css
--font-display: "Your New Font", ui-sans-serif, system-ui, sans-serif;
```

The fallback list after the comma matters. If the new font doesn't load, those are what shows instead, so leave them in.

---

## The characters

Three of them, all drawn as inline SVG inside `index.html`:

- **the blob** in the hero, who waves when you hover
- **the one-eyed one** floating above it
- **the cat**, in two places: sitting on the corner of your photo in About, and peeking over the top of the contact card

Their colours come from the palette (`--accent`, `--accent-2`, `--accent-3`), so they change with your colours.

Each one also reacts when the cursor lands on it. The moods are listed in the `data-moods` attribute on each `<svg>` in `index.html`:

- the blob: `happy,think,grumpy`
- the one-eyed one: `happy,surprised,think`
- the cat, both copies: `happy,shy,think`

It moves to the next mood on each hover, so hovering a few times shows them all. Happy gives it closed happy eyes, a grin, a little bounce and a sparkle. Thinking rolls the eyes up, flattens the mouth, tilts the head and floats a question mark. Grumpy drops the eyelids into a heavy brow and turns the corners of the mouth down. Surprised pops the eye wide open, and shy hides the eyes behind happy lids and turns the cheeks up.

To give a character different moods, change that attribute to any of `happy`, `think`, `grumpy`, `surprised`, `shy`. To change what a mood looks like, edit section 7b of `styles.css`. None of it fires on a phone or tablet, because there is no cursor there to hover with.

Their movement lives in `styles.css` section 7:

- `@keyframes float` is the gentle up and down
- `@keyframes blink` squashes the eyes shut
- `@keyframes wave` swings the arm

If you want them to stop moving, delete the `animation` lines on `.char-blob`, `.char-pip` and `.eye`. To remove a character entirely, delete its whole `<svg>` block in `index.html`.

The eyes follow your cursor on desktop, and the characters drift slightly as you scroll. Both are in `script.js` (blocks 4 and 5) and both switch off for anyone who has reduced motion turned on.

---

## Publishing it later

It is already published: GitHub Pages, from the `main` branch of `naveenkumarhngugal-eng/naveenkumarhngugal-eng.github.io`. Edit a file in the repo (or upload a changed one), commit, and the site rebuilds on its own in about a minute at the same URL.

To publish somewhere else instead, **Netlify Drop** (netlify.com/drop) takes the whole folder and gives you a link in seconds.

The email, Instagram, GitHub and LinkedIn links are live, and each social link opens in a new tab (`target="_blank"` with `rel="noopener noreferrer"`). The email address is public on the page now, so expect the occasional piece of spam.

---

## The small pieces that make it feel alive

- **Reading line.** The thin gradient bar across the very top fills as you scroll the page. `script.js` block 7, styled in `styles.css` section 3b.
- **Nav highlight.** The section you're currently looking at gets underlined in the header. Same block of `script.js`.
- **Project numbers.** Each card has a small `01`, `02`, `03` badge in the corner of its image. Change or delete the `<span class="card-num">` inside a card.
- **Signature.** The `Navii · PESITM, Shivamogga · 2026` line under the skill chips closes the About section. Edit it in `index.html` next to the chips.
- **Chips.** The skill chips tilt a little on hover, on desktop only.

---

## What's already handled

- Works on a phone, a tablet and a desktop.
- Real text, not images of text, so it can be read, searched and translated.
- Every link and button is reachable with the Tab key, with a visible outline.
- The characters are marked as decoration, so screen readers skip them and never read a shape out loud.
- Every image has `alt` text. When you add your own, describe what's in the photo in a few words.
- The animations switch off for anyone whose device asks for reduced motion.
- The page is about 40 KB of HTML, CSS and JS, plus about 170 KB of embedded font data. Nothing loads from anywhere else, so it works offline and has no third-party trackers.
