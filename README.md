# CEE EMMY IYKE VENTURES website

A plain website: HTML, CSS and JavaScript in separate files. No build step is needed.

## Open it

- Easiest: right-click `index.html` in VS Code and choose **Open with Live Server**.
- Or double-click `index.html`. Picture background colours only work through Live Server or once the site is online; opened as a file, cards use a soft grey instead.

## Put it online

Drag this whole folder onto https://app.netlify.com/drop, or upload it to any web host.
After you have your web address, replace `https://www.example.com/` in `index.html` (the `og:url` and `og:image` lines) so link previews show the picture.

## Folders

```
index.html          All the page content
fonts/              Switzer font files and their licence
css/
  fonts.css         Loads Switzer from the fonts folder
  variables.css     Colours, fonts, spacing (change the brand here)
  base.css          Reset and text styles
  layout.css        Header, hero, menus, page grid, sections, footer
  components.css    Cards, services, quote form, FAQ, contact, map
  dialogs.css       Service pop-up with the card stack, and the "All work" panel
  type.css          Text sizes: H1 to H5, Body 1 to 3, Caption
  buttons.css       One button style for every button (shape, size, font, colours)
  animations.css    Animations and the reduced-motion setting
  cursor.css        White dot cursor
js/
  data.js           Projects, services and contact details
  utils.js          Shared helpers
  scroll.js         Calm scrolling and smooth links to sections
  navigation.js     Phone menu, Copy number, highlighting the current section
  belief.js         "What we believe" words darkening as you scroll
  reveal.js         Fade-in as blocks scroll into view
  services.js       Service pop-up and swiping between projects
  work.js           "All work" panel and its filters
  quote.js          Quote form and the hero box (both open WhatsApp)
  cursor.js         White dot cursor (computers with a mouse only)
  main.js           Starts everything
images/             All pictures
```

## Common changes

- **Add a project:** add a line to `WORKS` in `js/data.js` and put the picture in `images/`.
- **Change the phone number:** `js/data.js` (`CONTACT`) and the `tel:` / `wa.me` links in `index.html`.
- **Add Instagram or TikTok:** replace the "Coming soon" cards in the Contact section of `index.html` with links.
- **Scrolling speed:** `WHEEL_SPEED` and `TOUCH_SPEED` at the top of `js/scroll.js` (1 = normal).

## Screen sizes

The layout adapts from small phones (320px) up to large monitors:
phones under 600px, tablets 600–899px, laptops 900–1199px, desktops from 1200px (side menu appears).
