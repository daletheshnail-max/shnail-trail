# Design direction

Shnail Trail should feel like a rider’s own site that happens to sell a serious service. Loud where the bike is. Quiet, specific and a bit dry everywhere else. A visitor should believe a person made this, then want to hire him.

This is a staging preview. It does not go live until Dale says so.

## References

Studied before the layout was built. We took patterns, not code, typefaces or footage.

1. **[Lando Norris](https://landonorris.com/)** — [Awwwards Site of the Year 2025](https://www.awwwards.com/sites/lando-norris) (OFF+BRAND; also [FWA](https://legacy.thefwa.com/cases/lando-norris)). A personal object (the helmet) threads racing and life. Palette documented in a close read: off-white `#F8F8F3`, dark olive `#282C20`, near-black `#111112`, neon `#D2FF00`. Headlines mix a thin serif (Brier) with Mona Sans, a variable sans whose width is tightened for the loud lines. Socials sit at the end, after the person is established. We take the two-speed page, the neon-on-dark, and the variable-width display face. We do not take the WebGL helmet, the sponsor wall, or a multi-megabyte 3D runtime.

2. **[Nick Ho](https://nickho-motorsports.nl/)** — Porsche Carrera Cup personal site by BORING and Dion Ploeg, [Awwwards](https://www.awwwards.com/sites/nick-ho). [Animorio’s October 2026 teardown](https://animorio.com/en/journal/nickho-how-its-made/) records Anton for headings, Helvetica for text, yellow `#FED60A`, and racing footage as the pace of the page. A quote sits between the loud parts. The same teardown measured a 17.4 MB first load. We take “footage sets the pace” and the quote-as-hinge. We leave Anton (a default sports face), Lenis, GSAP and Three.js.

3. **[Charles Leclerc](https://charlesleclerc.com/)** — [Awwwards Site of the Day, April 2025](https://www.awwwards.com/sites/charles-leclerc) (APART, Uprising, Yazo). The Driver half is fast. [The Man](https://charlesleclerc.com/en/the-man/) slows down into a private, editorial voice. Palette on the award page: `#E4032E` and `#95C4EB`. We take the idea that the stunt sections and the business sections should not feel like the same template repeated. We do not borrow the Ferrari red.

4. **[Gil Huybrecht](https://gilhuybrecht.com/)** — [Awwwards Site of the Day, 2026](https://www.awwwards.com/sites/gil-huybrecht) ([FWA](https://legacy.thefwa.com/cases/gil-huybrecht)). An editorial portfolio: availability and services are on the first screen, projects are a wall, and one typeface does a lot of work by changing size and position rather than adding decoration. Profile paragraphs are set tight and large. We take the editorial rhythm and the “what I do / I am available” honesty up front. We do not take a single-size type system, because this page has to be read by a business owner on a phone.

## Type

Two self-hosted variable faces. No Google Fonts request at runtime. Both are SIL Open Font License.

- **Anybody** (weight 500–800, width 75–150%) for headlines, navigation, buttons, captions and the moving line. Width is set in CSS (`font-stretch`), condensed on small screens so the headline fits, wider on a desktop. This is the hard voice.
- **Fraunces** (weight 500–700, optical size) for paragraphs. Soft terminals, so the business copy sounds spoken. This is the lounge voice.

Fallbacks are `Noto Sans Display` and `Noto Serif`, already common on the systems we tested. `font-display: swap` so text is never invisible.

We did not use Inter, Geist, Satoshi, Anton or Bebas Neue. Those are the faces that make a page look generated.

## Palette

Kept the mark’s existing neon and trail colours. Added chrome and a warm paper so the page is not one dark gradient.

| Role | Value | Use |
| --- | --- | --- |
| Ink | `#11090c` | Stunt sections, header, contact |
| Paper | `#f3efe6` | AgentOS, the practice, pricing, FAQ |
| Ink text | `#f4f1ea` | Text on ink |
| Paper text | `#1c1914` | Text on paper |
| Muted, on ink | `#b7b1a6` | Secondary sentences |
| Muted, on paper | `#5c564c` | Secondary sentences |
| Neon | `#ff4b9a` | The eye on the badge, the buttons, the loud headline |
| Plate | `#a11d34` | The crimson field behind the gear |
| Trail | `#38d9a9` | The existing trail stroke in the logo only |
| Chrome | `#ffffff` → `#aeb8c6` | One metallic line in the hero, and the logo’s inner stroke |
| Notice | `#ffb020` | The staging bar and TODO marks only |

No purple-blue glow, no floating gradient blobs, no stock 3D shapes.

## Motion

- A type line between the hero and the edits moves on a CSS transform. It is decorative and hidden from assistive tech. `prefers-reduced-motion` shows one static line.
- Section heads use a CSS scroll-driven `translate` (`animation-timeline: view()`) where the browser supports it. Opacity stays at 1, so a failed animation cannot hide the words.
- Same-document links use the View Transitions API when it exists and motion is allowed. Otherwise they are normal jumps. Smooth scrolling is turned off for reduced motion.
- Looping videos are `muted`. On a fine pointer, the edit tiles stay on their poster until hover, then play. On a coarse pointer they play only while mostly on screen. Reduced motion leaves them paused on the poster, with a visible Play control.
- Primary buttons shift a few pixels toward the pointer. The shift is small on purpose. Reduced motion keeps them still.
- There is no smooth-scroll library, no GSAP, no WebGL.

## Layout

- The hero is asymmetric: the sentence on the left, the latest stunt short on the right, the video dropped slightly lower than the headline on a wide screen. On a phone the sentence comes first.
- Edits are 9:16. On a phone they are a sideways row with the next tile peeking, so three full-height videos are not stacked into a tunnel. From 1000px they sit in three columns, the middle one lower, the third one between them.
- Section numbers are large outlined figures, not icon circles.
- A light grain tile sits in the ink background only. The paper sections stay flat so the type stays easy to read. The grain does not cover the video, and it is not a haze.
- The logo is the badge from today’s stunt films: a chrome gear for the shell, a snail neck, a neon eye, three stars, on a crimson plate. It is `assets/logo.svg`, used top-left, again in the hero, and as the favicon. The page accent follows that neon eye. There is no leaf.

## Page flow

1. Hero, with the supermoto stunt short beside the offer.
2. Work / Edits, all three films.
3. AgentOS, on paper: what the build is, founding clients, no results yet, a demo placeholder, “Book a build call”.
4. Follow the sends, one link to Instagram. No live feed.
5. The practice, then how approval works, then the existing prices, then proof and FAQ.
6. Contact: “Want edits like this for your brand?” Book, edits and build buttons open WhatsApp chat with Dale at +27 71 427 0658. Email, the privacy notice and the terms stay marked TODO.

## What this page refuses

- Invented stats, logos, testimonials or case studies. The prices and the Joint note were already on the page; results stay blank.
- A voice assistant. The old dashboard still showed one. That picture is not on this page.
- Cannabis leaf, smoke or haze as decoration. Dust in the riding footage is the footage.
- Emoji as bullets, “unlock the power of AI”, and three identical glowing cards as the whole idea.
- A live Instagram embed. That needs Meta’s script and, for a feed, tokens. The embed markup is a comment, empty until a real Reel exists.

## Speed

Static files. No build. The old page inlined about 440KB of JPEG into `index.html`. Those stills are files again, and the new films are muted H.264 at 720×1280, each under 4MB, with a poster. The script is one small file: pause, hover, in-view play, and the button shift. Fonts are latin subsets.
