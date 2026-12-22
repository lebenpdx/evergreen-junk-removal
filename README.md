# Evergreen Junk Removal LLC

A complete, responsive website mockup for a local junk removal company. The site uses **plain HTML, CSS, and JavaScript** with local assets. No framework, package installation, build step, external fonts, or CDN is required.

The business name, ten services, and service areas come from the business details supplied for this project. The tree wordmark and generated hero photograph are temporary until the real logo and pictures arrive. See `docs/business-details.md` for the supplied information and remaining contact details.

## Open the website

For the quickest look, open **`dist/index.html`** in your browser.

For local development, install Node.js 18 or newer, then run:

```sh
cd evergreen-junk-removal
npm run dev
```

Open **http://localhost:5173**. Refresh the browser after editing a file. Press `Ctrl+C` to stop the server. You do not need to run `npm install`.

Use another port if needed:

```sh
PORT=8080 npm run dev
```

## Project structure

```text
evergreen-junk-removal/
├── dist/                       # The entire deployable website
│   ├── index.html              # Content, sections, form, and inline SVG icons
│   ├── styles.css              # Brand colors, layout, and responsive styles
│   ├── script.js               # Menu, service selection, and demo form
│   ├── site-config.js          # Public business phone setting
│   └── assets/
│       ├── evergreen-truck.jpg # Locally stored hero photo
│       └── favicon.svg         # Editable browser icon
├── scripts/
│   └── serve.mjs               # Optional dependency-free development server
├── docs/
│   ├── image-source.md         # Generated image provenance and prompt
│   └── business-details.md     # Supplied business information and pending assets
├── .openai/
│   └── hosting.json            # Sites preview deployment configuration
├── .gitignore
├── package.json               # Development shortcuts; no dependencies
└── README.md
```

`dist/` is the source website itself, rather than generated output. Edit its files directly.

## Make it yours

| Change                              | Where to edit                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Business name and logo text         | `dist/index.html`: the header and footer `.brand` links                                                             |
| Page title and search description   | `dist/index.html`: `<title>` and `<meta name="description">`                                                        |
| Headlines, copy, FAQs, and services | The commented sections in `dist/index.html`                                                                         |
| Service area                        | `dist/index.html`: `.local-note`                                                                                    |
| Colors                              | `dist/styles.css`: the `:root` variables at the top                                                                 |
| Type and maximum page width         | `dist/styles.css`: `--font-body`, `--font-display`, and `--content-width`                                           |
| Layout and spacing                  | The numbered sections in `dist/styles.css`                                                                          |
| Mobile layouts                      | The media queries at the bottom of `dist/styles.css`                                                                |
| Hero photograph                     | Replace `dist/assets/evergreen-truck.jpg`; update its `alt`, `width`, and `height` in `index.html` when appropriate |
| Browser icon                        | `dist/assets/favicon.svg`                                                                                           |
| Button and form behavior            | The commented handlers in `dist/script.js`                                                                          |
| Call and text number                | `dist/site-config.js`: `window.EVERGREEN_CONTACT.phone`                                                             |
| Service cities                      | `dist/index.html`: the `#service-areas` section                                                                     |
| Before-and-after photos             | `dist/index.html`: the `#gallery` section                                                                           |

For example, update these variables to change the main palette everywhere:

```css
:root {
  --forest: #183f2c;
  --forest-dark: #113321;
  --lime: #d6ed87;
  --sage: #eef2e9;
}
```

To add a service, copy a `.service-card` in `index.html`, edit its content, and add a matching `<option>` to the service dropdown. The card button’s `data-service` value must exactly match the option text. The JavaScript picks it up automatically.

## Included interactions

- Responsive navigation with an accessible toggle, Escape to close, and automatic closing after selection.
- Service buttons that preselect the quote form’s matching service.
- Native, keyboard-accessible FAQ accordions.
- Browser validation for required fields, email format, and US ZIP codes.
- A sample request preview that uses text rather than inserting user input as HTML.
- Reduced-motion support, visible keyboard focus, and a skip-to-content link.
- Desktop call/text shortcuts and a fixed mobile bar for free quotes, calls, and texts.
- Paired before/after gallery slots, labeled as coming soon until real photos are supplied.

## Add the phone number, logo, and project photos

Set `phone` in `dist/site-config.js` to the real business number including country code. The JavaScript creates `tel:` and `sms:` links for every contact shortcut. Until a valid number is entered, the call/text links stay disabled and the page says the phone details are coming soon. No placeholder number is dialed.

Replace the temporary tree wordmark in both `.brand` links with the supplied logo when available. Give the image meaningful alternative text such as `Evergreen Junk Removal LLC`.

For each real before/after pair, replace the two `.photo-placeholder` elements in `#gallery` with local images, keeping each `figure` and its `figcaption`. For example:

```html
<figure>
  <img
    src="assets/garage-before.jpg"
    alt="Garage before the cleanout"
    width="1200"
    height="900"
    loading="lazy"
  />
  <figcaption>Before</figcaption>
</figure>
```

Use the matching after photo in the adjacent figure. Update each project heading and the “Project photos coming soon” text after the photos have been added. Copy a `.gallery-project` article to add more pairs. The gallery contains no fabricated job photographs.

## Connect real quote requests

**The form is a demo. It does not send, store, or book anything.** Its preview uses only the current browser page; refreshing clears it. The demo notice is visible before submission and in the result.

To receive real leads:

1. Choose a hosted form provider or your own server endpoint.
2. Replace the submit handler in `dist/script.js` with a request to that endpoint, or use the provider’s recommended native form setup.
3. Implement server-side validation, appropriate spam protection, and genuine success/error handling.
4. Update the form’s button and demo messages only after the real integration works.
5. Add the business’s quote delivery destination and appropriate privacy information.

Keep credentials on the server or in the provider’s configuration. Any code or key shipped in this static website is visible to visitors.

## Check and deploy

Run JavaScript syntax checks with:

```sh
npm run check
```

Upload the **contents of `dist/`** to any static host. No build command is required. For hosts that ask for a publish/output directory, use `dist`. All browser asset paths are relative, so the site also works under a subdirectory.

The `.openai/hosting.json` file associates this mockup with its Sites preview. It is not required by other static hosts.
