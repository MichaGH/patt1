## TECHNOLOGY

We are making Nextjs tailwind typescript project. Preferably use Tailwind inline classes where possible. We are making just homepage - homepage is separated into sections (or groups of section) which are imported as individual components from @/components/homepage/..., like HeroSection.tsx. They ale have Section in name.

Navbar, footer and others are in @/components/layout/..

If this website has contact form, dont make it work. We are making a design, not a fully working website.

Feel free to use gsap @gsap/react for animations if needed (be careful, keep them in useGSAP() hook for automatic context dismount, and remember, if you are adding event listeners, useGSAP doesnt dismount them, you have to do it manually)

If you can think of good enough idea, we can use ThreeJS for 3D



# Design Constraints

This file defines what the website must **not** look like.

Do not derive the page structure, section order, content hierarchy, or component selection from this file. Analyze the supplied company content and create an original structure appropriate for the specific business.

The final result must not look like a generic AI-generated landing page, a reused template, a SaaS website, or a design-system demo.

---

## General visual direction — prohibited patterns

Do not create a generic, safe, predictable landing page.

Do not use a visual concept that could be reused unchanged for:

* a software startup,
* an AI company,
* a marketing agency,
* a consulting company,
* a cryptocurrency project,
* a mobile application,
* a generic creative studio.

The design must not feel as though the company name and text were simply inserted into an existing template.

Do not prioritize current AI design trends over the actual identity, services, industry, and atmosphere of the company.

Do not make every visual decision symmetrical, perfectly centered, overly polished, or mechanically consistent.

Do not make the website feel sterile, empty, corporate, or anonymous.

Do not imitate an award-gallery website at the expense of usability and clarity.

Do not create visual complexity without a meaningful relationship to the company.

---

## AI-generated design patterns

Do not use AI glow.

Do not use:

* blurred glowing circles,
* glowing gradients behind headings,
* neon purple or blue light effects,
* luminous blobs,
* blurred radial gradients,
* aurora backgrounds,
* mesh gradients,
* glowing borders,
* glowing cards,
* animated light streaks,
* artificial lens-flare effects,
* colorful haze behind UI elements.

Do not use the stereotypical purple, blue, pink, and cyan AI color palette.

Do not place abstract gradient spheres, floating glass objects, metallic blobs, ribbons, or meaningless 3D shapes into the design.

Do not use abstract decorations whose only purpose is to make the page appear “modern.”

Do not generate random decorative lines, dots, grids, stars, crosses, or particles without a clear connection to the business.

Do not add an AI-style noise texture over every background.

Do not use fake futuristic interfaces, holograms, or sci-fi dashboards unless they are directly justified by the company.

---

## Editorial design

Do not use an editorial, magazine, fashion, or luxury-publication aesthetic.

Do not use:

* oversized elegant serif headlines,
* thin italic serif typography,
* magazine-style columns,
* fashion-editorial compositions,
* giant quotations as decorative elements,
* excessive lowercase typography,
* tiny uppercase labels everywhere,
* large empty pages with one sentence,
* fragmented poetic text used instead of clear communication,
* overlapping text that harms readability.

Do not make the website look like an architecture magazine, perfume brand, fashion portfolio, art gallery, or luxury hotel.

Do not combine a dramatic serif display font with a neutral sans-serif purely because it looks “premium.”

Do not use typography as decoration at the expense of comprehension.

---

## Beige and muted luxury aesthetics

Do not use beige, cream, sand, tan, taupe, warm brown, or desaturated earthy palettes as the dominant visual language.

Do not use:

* cream-colored page backgrounds,
* light brown cards,
* warm off-white backgrounds,
* muted terracotta accents,
* sepia photography,
* brown monochrome sections,
* the generic beige “premium studio” aesthetic.

Do not make the website feel rustic, organic, handcrafted, wellness-oriented, or lifestyle-focused unless that is explicitly supported by the company content.

A light-mode website does not mean that every surface must be warm white or beige.

---

## Generic startup layouts

Do not create a standard SaaS landing page.

Avoid the predictable sequence of:

1. centered hero,
2. logo strip,
3. three feature cards,
4. statistics,
5. testimonial cards,
6. pricing cards,
7. FAQ,
8. final CTA.

Do not default to:

* a centered headline,
* one paragraph,
* two pill-shaped buttons,
* a product mockup below,
* three cards in a row,
* alternating image-and-text sections,
* a large rounded CTA block,
* a four-column footer.

Do not use a layout that feels generated from a generic landing-page checklist.

Do not turn every piece of content into a card.

Do not put every section inside a large rounded container.

Do not use the same card component repeatedly with only different text.

Do not create a page made from independent rectangular blocks that do not visually relate to one another.

Do not treat every service, benefit, value, or fact as an icon card.

---

## Bento grids

Do not use a generic bento grid as the primary design concept.

Do not create a collection of differently sized rounded cards simply to make the layout look modern.

Do not place unrelated content inside a bento grid.

Do not use bento cards containing:

* one generic icon,
* a short heading,
* two lines of text,
* a decorative gradient,
* a meaningless chart.

A grid is acceptable only when it is genuinely the most appropriate structure for the content. It must not be the automatic default.

---

## Cards and containers

Do not overuse cards.

Do not apply rounded corners to every element.

Do not place text inside a card when it can exist naturally in the page layout.

Do not use excessively large border radii.

Do not use pill-shaped containers for ordinary content.

Do not create nested cards inside other cards.

Do not use translucent glass cards.

Do not use glassmorphism.

Do not use identical white cards with subtle gray borders and shadows across the entire website.

Do not separate every item using a bordered rectangle.

Do not rely on shadows to create hierarchy.

Do not use floating panels that make the page resemble an application dashboard.

---

## Icons

Do not use generic Lucide-style icons as the main visual identity.

Do not place icons inside colored circles above every heading.

Do not use the same visual treatment for every icon.

Do not use icons simply because a section contains multiple items.

Do not use generic symbols such as:

* sparkles,
* rockets,
* lightning bolts,
* shields,
* globes,
* magic wands,
* arrows pointing upward,
* generic checkmarks,
* abstract stars.

Do not use icons that are only vaguely related to the accompanying text.

Do not mix multiple unrelated icon styles.

Do not use emojis as design elements.

---

## Typography

Do not automatically use Inter, Geist, Space Grotesk, Poppins, or another overused startup font without considering whether it fits the company.

Do not use Space Grotesk purely to make the site appear modern.

Do not use extremely wide letter spacing in ordinary text.

Do not write every small label in uppercase.

Do not make body text unnecessarily small.

Do not use excessively light font weights on light backgrounds.

Do not make every heading extremely large.

Do not use giant typography that forces normal content below the fold.

Do not center-align all text.

Do not center long paragraphs.

Do not create artificial hierarchy by changing font size dramatically without a structural reason.

Do not use five or more different type styles for visual variety.

Do not animate every letter independently.

Do not use distorted, stretched, outlined, or warped text when it harms readability.

Do not use monospace fonts for ordinary body copy.

---

## Colors

Do not invent a new brand palette that conflicts with the supplied logo or company identity.

Do not use colors only because they are currently fashionable.

Do not use too many accent colors.

Do not assign a different bright color to every card or service.

Do not use weak low-contrast gray text across the website.

Do not use pure black and pure white everywhere without considering visual comfort.

Do not use excessive gradients.

Do not use gradient text.

Do not use multicolor gradient buttons.

Do not use saturated neon colors across large surfaces.

Do not make the website dark mode if the brief requires light mode.

Do not make the website visually dark by placing nearly every major section on a black background.

A limited dark area may be used only when it has a meaningful role in the composition.

---

## Images and media

Do not use generic stock photographs that could represent any company.

Do not use:

* people smiling at laptops,
* staged corporate meetings,
* handshakes,
* generic office teams,
* people pointing at screens,
* artificial business portraits,
* generic headphones beside a laptop,
* neon-lit DJs,
* gaming setups,
* fake home podcast studios,
* obviously AI-generated people,
* synthetic-looking equipment,
* unrealistic recording studios.

Do not use irrelevant imagery merely to fill empty space.

Do not place a generic rectangular image beside every text block.

Do not use the same image treatment repeatedly.

Do not use random rounded image masks.

Do not apply dark overlays to every image.

Do not apply the same duotone filter to all photography without a strong reason.

Do not use AI-generated imagery unless explicitly requested.

Do not present placeholder images as genuine company facilities, employees, clients, or completed projects.

Do not invent photographs of the company.

When temporary media is used, do not imply that it belongs to the company.

---

## Content integrity

Do not invent:

* awards,
* certifications,
* client counts,
* years of experience,
* project counts,
* ratings,
* testimonials,
* case studies,
* partner logos,
* team members,
* equipment,
* services,
* locations,
* statistics,
* claims of market leadership.

Do not add claims such as “industry-leading,” “award-winning,” “best-in-class,” or “trusted by hundreds” unless supported by the provided content.

Do not create empty marketing language that says nothing specific.

Avoid phrases such as:

* redefining excellence,
* where innovation meets passion,
* transforming ideas into reality,
* crafting unforgettable experiences,
* pushing boundaries,
* solutions tailored to your needs,
* your vision, our mission,
* quality without compromise,
* bringing ideas to life.

Do not write generic copy that could be used by any business.

---

## Buttons and calls to action

Do not use pill-shaped buttons everywhere.

Do not add two buttons to every major content block.

Do not use vague labels such as:

* Learn more,
* Get started,
* Explore,
* Discover,
* Join us.

Do not place arrows inside every button.

Do not create animated gradient borders around buttons.

Do not make every clickable element visually dominant.

Do not use oversized CTA blocks that feel disconnected from the rest of the page.

Do not repeat the same CTA after every section.

---

## Navigation

Do not create an oversized navigation bar.

Do not put every navigation item inside a pill.

Do not use a floating rounded navigation capsule merely because it is trendy.

Do not make the navigation resemble a SaaS dashboard.

Do not hide essential navigation unnecessarily on desktop.

Do not use a complicated experimental navigation that makes basic pages difficult to find.

Do not add meaningless status indicators, badges, or technical labels to the navigation.

---

## Animation and interaction

Do not animate every element.

Do not use motion as decoration without purpose.

Do not add:

* excessive parallax,
* constant floating movement,
* cursor-following blobs,
* magnetic effects on every button,
* unnecessary horizontal scrolling,
* scroll hijacking,
* slow page transitions,
* forced loading animations,
* fake loading percentages,
* rotating decorative text,
* continuous marquee text,
* endless logo marquees,
* automatic carousels,
* bouncing arrows,
* spinning icons,
* random element rotation.

Do not make content appear so slowly that the user waits for it while scrolling.

Do not hide essential text behind hover interactions.

Do not make desktop hover effects necessary for understanding the content.

Do not animate layout dimensions in a way that causes content shifting.

Do not sacrifice performance for visual effects.

Do not use motion that resembles a technology demo rather than a professional website.

Do not add WebGL or 3D merely to prove that it can be done.

---

## Spacing and composition

Do not create excessive empty space purely to make the site feel premium.

Do not use huge vertical gaps between every block.

Do not make every section fill the entire viewport.

Do not place one short sentence alone inside a full-screen section.

Do not make the homepage unnecessarily long through repeated oversized spacing.

Do not center every composition.

Do not force every section into the same maximum-width container.

Do not use identical spacing patterns everywhere.

Do not create a rigid rhythm where every section has the same height and internal structure.

Do not let decorative elements interfere with text readability.

Do not overlap important text and imagery without a clear readable fallback.

---

## Responsiveness

Do not treat mobile as a scaled-down desktop.

Do not preserve complex desktop compositions when they become unreadable on small screens.

Do not use horizontal overflow.

Do not allow decorative elements to cover content.

Do not create tiny buttons or interaction targets.

Do not depend on hover interactions on touch devices.

Do not keep oversized desktop typography on mobile.

Do not hide important content on mobile merely because the desktop design is difficult to adapt.

Do not make animation mandatory for understanding the page.

Do not use heavy visual effects that significantly degrade mobile performance.

---

## Accessibility and usability

Do not use low-contrast text.

Do not place body text over busy images without sufficient separation.

Do not use color as the only indicator of state.

Do not remove visible focus states.

Do not disable scrolling.

Do not use custom cursors that reduce usability.

Do not make links indistinguishable from normal text.

Do not make clickable areas too small.

Do not create unconventional controls without clear affordances.

Do not prioritize visual novelty over readability, navigation, or comprehension.

Do not add background audio that starts automatically.

Do not autoplay videos with sound.

---

## Implementation quality

Do not produce a static mockup that only looks acceptable at one viewport width.

Do not hardcode arbitrary positions that break when text changes.

Do not build the layout using excessive absolute positioning.

Do not duplicate markup unnecessarily.

Do not create one-off components for every small piece of text.

Do not create an unnecessarily complicated component architecture.

Do not install large dependencies for trivial visual effects.

Do not use JavaScript for layout that can be handled reliably with CSS.

Do not compromise semantic HTML for visual styling.

Do not use placeholder content such as Lorem ipsum.

Do not leave broken links, empty controls, non-functional buttons, or fake interactive elements without a clear placeholder state.

Do not use remote assets from unstable or untrusted sources.

Do not expose API keys, private tokens, or sensitive configuration in frontend code.

---

## Final quality check

Before considering the design complete, verify that it does not resemble:

* a generic Framer template,
* a generic Webflow template,
* a shadcn landing page,
* a SaaS homepage,
* an AI startup,
* an editorial portfolio,
* a luxury fashion website,
* a beige creative agency,
* a collection of bento cards,
* a design exercise made only for screenshots.

Remove any element that exists only because it is trendy.

Remove any component that could be copied unchanged into an unrelated website.

Remove unnecessary cards, gradients, glows, badges, icons, shadows, pills, and decorative objects.

The final website must feel intentionally designed for the supplied company and its real content, not assembled from common AI design patterns.
