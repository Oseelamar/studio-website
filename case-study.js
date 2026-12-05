/*
 * Case study overlay.
 *
 * Any link to "#work/<slug>" opens the overlay: the homepage blurs behind a
 * tinted backdrop, the close button drops in and the case study sheet slides
 * up from the bottom. Closing (button, Esc, backdrop click or browser Back)
 * reverses it. The URL hash makes each case study linkable.
 *
 * Each project's page is built from its `sections` list, top to bottom.
 * An optional `hero: { src, alt }` fills the large image under the header.
 * Section types:
 *   { type: "chapter", label?, title, body: [paragraphs], list?: [items], after?: [paragraphs] }
 *   { type: "text", body: [paragraphs] }     — continues a chapter's right column
 *   { type: "palette", swatches: [{ name, hex, label, bottom?, text?, outline? }, ...] }  — colour swatches
 *                                          (`text` colours the name on light swatches, `outline` adds a
 *                                            hairline edge to a swatch close to the sheet colour)
 *   { type: "cards", items: [{ src, alt }, ...] }  — 2-column grid of 652 x 400 cards
 *   { type: "shop", label, products: [[file, name, price, [h%, left%, top%, w%]], ...] }
 *                                          — scrolling product strip; images in assets/work/monazeni-shop/
 *   { type: "press", label, rows: [[[file, name, width, height], ...], ...] }
 *                                          — logo rows; files in assets/press/
 *   { type: "media", variant: "full" | "pair" | "bleed" (edge to edge; set `ratio`, e.g. "1440 / 1134"), caption?, image?: { src, alt }, images?: [{ src, alt }, { src, alt }] }
 *                                          — add `video: true` to an image to play an .mp4 silently on loop,
 *                                            `position: "50% 40%"` to choose which part shows, `fit: "contain"` +
 *                                            `background` to show all of it, and `poster` for a video's first frame
 *   { type: "gallery", count }
 *   { type: "statement", text }            — large standalone line
 *   { type: "quote", text, by }            — client testimonial
 *   { type: "stats", items: [[value, label], ...] }
 *   { type: "credits", items: [[role, names], ...] }
 * Chapters are numbered automatically. Media blocks are grey placeholders
 * until images are added.
 */
(function () {
  "use strict";

  var PROJECTS = {
    "claremont-amani": {
      name: "Claremont-Amani",
      hero: {
        src: "assets/video/claremont-amani-site.mp4",
        poster: "assets/video/claremont-amani-site-poster.jpg",
        alt: "Scrolling through the Claremont Amany website",
        video: true,
        // Show the whole recording; the spare space matches its background
        fit: "contain",
        background: "#CBD5E0",
      },
      title: "A quiet digital presence for serious research.",
      tags: ["Website design", "Visual system", "Interaction design"],
      intro: [
        "Claremont-Amani is a nonprofit research organisation working across cancer genomics, precision oncology, and research infrastructure in Africa.",
        "The brief was straightforward: create a website that felt credible, mature, and important without becoming overly designed.",
        "The challenge was finding the balance between institutional credibility and visual restraint.",
      ],
      meta: {
        Client: "Claremont-Amani",
        Year: "2026",
        Sector: "Nonprofit research",
        Scope: "Website design, Visual system, Interaction design",
      },
      sections: [
        {
          type: "chapter",
          title: "The Brief",
          body: [
            "Claremont-Amani needed a digital presence that could communicate the weight of its work without relying on visual excess.",
            "They didn’t want a website filled with flashy interactions, oversized graphics, or unnecessary decoration. They wanted something simple and modest — but still sophisticated enough to represent an organisation doing serious research.",
            "So we treated restraint as a design principle rather than a limitation.",
            "The goal was to make the website feel established, considered, and quietly confident.",
          ],
        },
        { type: "media", variant: "full", image: { src: "assets/work/claremont-phone-hand.webp", alt: "A hand holding a phone showing the Claremont-Amani “Our three pillars” page, opening on Biobanking" } },
        {
          type: "chapter",
          title: "Designing With Restraint",
          body: [
            "Research-driven organisations often have a lot of information to communicate.",
            "Our approach was to avoid competing with that information.",
            "We focused on creating a clear visual hierarchy, generous spacing, considered typography, and a restrained visual system that allowed the content to carry the experience.",
          ],
        },
        { type: "statement", text: "Every element had a job.<br>Nothing needed to shout." },
        { type: "media", variant: "pair", images: [
            { dna: true, alt: "A glowing DNA double helix drifting across a navy grid" },
            { video: true, src: "assets/video/claremont-rings.mp4", poster: "assets/work/claremont-rings.jpg", alt: "Four rings of fine grey lines turning slowly, each in the opposite direction to the next" },
          ] },
        {
          type: "chapter",
          title: "Typography",
          body: [
            "Typography became one of the primary tools for establishing the site’s character.",
            "The direction called for a serif typeface, so we explored options that could bring an editorial and institutional quality to the experience without making it feel dated.",
            "The final typographic direction was intentionally refined — giving the site a sense of authority while maintaining readability and accessibility.",
            "The type needed to feel like it belonged to an organisation dealing with serious research, not a generic technology company.",
          ],
        },
        { type: "media", variant: "full" },
        {
          type: "chapter",
          title: "Making Assets Feel Present — Without Being Overpowering",
          body: [
            "One of the visual challenges was figuring out how to use supporting assets without allowing them to dominate the interface.",
            "We wanted the assets to be visible, but not constantly visible.",
            "Instead of using conventional filled illustrations or highly detailed graphics, we reduced the assets into stroked forms.",
            "This gave them a quieter presence within the layouts. They could sit alongside the content without competing with it.",
            "But we didn’t want them to feel completely static either.",
          ],
        },
        { type: "media", variant: "bleed", ratio: "1440 / 810", mobile: { height: "min(100vw, 480px)", position: "50% 50%" }, image: { pillars: true, alt: "The three pillar illustrations sliding past one by one; the one in the centre fills with the blue-to-gold gradient while the others stay as outlines" } },
        {
          type: "chapter",
          title: "A Small Moment of Discovery",
          body: [
            "The stroked assets became interactive.",
            "When a visitor hovers over one, a subtle gradient glint moves through the form.",
            "It is deliberately understated.",
            "The asset doesn’t suddenly transform or demand attention. It simply reveals another layer of the visual system for a moment.",
            "This became a small but important part of the experience:",
          ],
        },
        { type: "statement", text: "The visuals are there when you look for them." },
        { type: "media", variant: "full", image: { src: "assets/work/claremont-phone-desk.webp", alt: "The Claremont-Amani site on a phone standing on a wooden shelf in soft sunlight, showing an article and a pull quote" } },
        {
          type: "chapter",
          title: "The Experience",
          body: [
            "Beyond the visual direction, we approached the website through the fundamentals of a strong digital experience.",
          ],
          list: [
            "Clear information architecture.",
            "Straightforward navigation.",
            "Strong content hierarchy.",
            "Responsive layouts.",
            "Careful spacing.",
            "Accessible typography.",
            "And interactions that support the experience rather than distract from it.",
          ],
          after: [
            "The result is a website designed to feel confident without needing to announce its confidence.",
          ],
        },
        { type: "media", variant: "pair", ratio: "704 / 720", images: [
            { src: "assets/work/claremont-studio-display.webp", alt: "The Claremont-Amani homepage, “Advancing cancer genomics and precision oncology in Africa”, on a desktop monitor beside a Mac Studio" },
            { src: "assets/work/claremont-phone-card.webp", alt: "Hands holding a phone showing the Claremont-Amani mobile menu, next to a bank card, at a desk" },
          ] },
        {
          type: "chapter",
          title: "The Outcome",
          body: [
            "The final experience gives Claremont-Amani a digital presence that reflects the nature of its work — serious, considered, and forward-looking.",
            "Rather than trying to make the organisation feel bigger through visual spectacle, the design creates authority through clarity, restraint, and attention to detail.",
          ],
        },
        { type: "statement", text: "The website doesn’t need to tell visitors that the work is important.<br>It behaves like it is." },
      ],
    },

    monazeni: {
      name: "Monazeni",
      hero: {
        src: "assets/work/monazeni-hero.webp",
        alt: "The redesigned Monazeni website on a laptop, showing the Latest Arrivals collection",
      },
      title: "The bags were already famous. The website just hadn’t caught up.",
      tags: ["Website design", "E-commerce", "Visual direction"],
      intro: [
        "Monazeni didn’t need an introduction.",
        "Its bags had already found their way into the places fashion brands want to be seen — featured in Vogue, Elle, BET, and Cosmopolitan, and spotted on Access Hollywood and Love Island.",
        "The brand had the recognition, the customers, and the product. What it didn’t have was a digital experience that felt like it belonged to that world.",
        "We were brought in to close that gap.",
      ],
      meta: {
        Client: "Monazeni",
        Year: "2026",
        Sector: "Fashion e-commerce",
        Scope: "Visual language, Typography, Tone, Shopping experience",
      },
      sections: [
        {
          type: "chapter",
          title: "The Challenge",
          body: [
            "Monazeni was already generating sales, but the existing website wasn’t giving customers the experience expected from a contemporary fashion brand.",
            "Users found the experience unintuitive, while the visual direction felt dated and lacked the energy and confidence of the products themselves.",
            "For a fashion brand, that gap matters.",
            "A website isn’t simply where someone buys a bag. It’s part of how they perceive the brand before they decide to buy.",
          ],
        },
        { type: "statement", text: "The challenge wasn’t to make Monazeni look successful.<br>The challenge was to make the digital experience communicate that." },
        { type: "media", variant: "full", image: { src: "assets/work/monazeni-bags.webp", alt: "Monazeni bags in tan, olive, pink and black, styled on a picnic blanket" } },
        {
          type: "chapter",
          title: "Closing the Gap",
          body: [
            "We started with a simple question:",
            "What should the Monazeni website feel like if its digital presence actually matched its reputation?",
            "The answer wasn’t to add more. It was to make the right things matter more.",
          ],
          list: [
            "Typography became more expressive.",
            "Imagery became more intentional.",
            "Layouts became cleaner.",
            "Content hierarchy became clearer.",
            "And the overall tone became more confident.",
          ],
        },
        { type: "statement", text: "The goal wasn’t to reinvent Monazeni.<br>It was to make the website feel more like Monazeni." },
        { type: "media", variant: "pair", images: [{ src: "assets/video/type-cards.mp4", alt: "Typeface studies: Source Serif 4, Satoshi and 42 dot sans", video: true }, { src: "assets/work/monazeni-campaign.webp", alt: "Monazeni campaign visual: a model holding a burgundy bag beneath a large serif headline" }] },
        {
          type: "chapter",
          title: "Designing for Fashion, Not Just Commerce",
          body: [
            "Fashion ecommerce has a particular challenge.",
            "The website has to sell a product while still preserving the feeling and desire surrounding the product.",
            "We didn’t want the bags to feel like items sitting inside a catalogue. We wanted them to feel like fashion pieces.",
            "The visual system gives the products room to become the focal point, while typography, spacing, imagery, and composition work together to create a more editorial experience.",
            "The result is a balance between brand expression and usability — a shopping experience that feels considered without getting in the way of the purchase.",
          ],
        },
        { type: "media", variant: "bleed", ratio: "1440 / 1385", image: { src: "assets/work/monazeni-billboard.webp", alt: "A Monazeni billboard on a city rooftop: a woman holding a gold Clarita Monae bag, “For the Unforgettable.”" } },
        { type: "media", variant: "pair", bleed: true, ratio: "711 / 648", images: [
            { src: "assets/work/monazeni-pocket.webp", alt: "A phone showing the Monazeni FAQs page tucked into a striped shirt pocket" },
            { src: "assets/work/monazeni-phones.webp", alt: "Four phones showing Monazeni pages: the homepage, The Society Letters, New Arrivals and a campaign story" },
          ] },
        {
          type: "chapter",
          title: "A More Intuitive Way to Shop",
          body: [
            "A stronger visual identity wasn’t enough.",
            "The experience also needed to make it easier for customers to understand the brand, discover products, and move through the shopping journey.",
            "We reworked the hierarchy and structure across the site, making important information easier to find and creating clearer paths through the experience.",
            "The redesign was considered across both desktop and mobile, ensuring that the experience maintained the same clarity and character regardless of how customers accessed it.",
            "The result is a site that feels less like something customers have to figure out and more like something they can simply move through.",
          ],
        },
        {
          // Product strip from Figma "Frame 296" (node 44:7271)
          type: "shop",
          label: "Product listing from the redesigned Monazeni website",
          products: [
            ["bag-1", "Anya Block Bag", "$239.99", [73.82, -2.88, 19.71, 105.76]],
            ["bag-2", "Anya Radio Bag", "$239.99", [71.18, -0.98, 22.65, 101.97]],
            ["bag-3", "Clarita Monae", "$239.99", [81.96, -8.71, 15.1, 117.42]],
            ["bag-4", "Elan Blue", "$239.99", [82.84, -9.34, 8.04, 118.68]],
            ["bag-5", "Bijou", "$239.99", [92.94, 5.62, 2.35, 88.76]],
            ["bag-6", "Bijou", "$239.99", [84.93, -10.79, 8.01, 121.57]],
          ],
        },
        { type: "media", variant: "pair", images: [{ src: "assets/work/monazeni-mobile.webp", alt: "The Monazeni mobile site on two phones: New Arrivals and the cart" }, { src: "assets/work/monazeni-product-page.webp", alt: "A Monazeni product page on a phone resting on a leather sofa" }] },
        {
          type: "chapter",
          title: "Recognition Was Already Part of the Story",
          body: [
            "Monazeni didn’t need us to manufacture credibility.",
            "It already had it.",
          ],
        },
        {
          // Logos from the Figma section "Section 1" (node 17:222)
          type: "press",
          label: "As seen on Access Hollywood and Love Island, and featured in Vogue, Elle and Cosmopolitan",
          rows: [
            [
              ["access-hollywood", "Access Hollywood", 177, 54],
              ["love-island", "Love Island", 161, 42],
            ],
            [
              ["vogue", "Vogue", 127, 32],
              ["elle", "Elle", 90, 32],
              ["cosmopolitan", "Cosmopolitan", 166.747, 29.7779],
            ],
          ],
        },
        {
          type: "text",
          body: [
            "We saw that recognition as more than a list of achievements. It was evidence of the cultural relevance the brand had already built.",
            "So rather than treating these features as footnotes, we made them part of the story the website tells.",
            "The message becomes simple:",
          ],
        },
        { type: "statement", text: "You’ve probably already seen Monazeni." },
        { type: "media", variant: "full", image: { src: "assets/work/monazeni-beach.webp", alt: "Two people in bold printed outfits relaxing on beach chairs by the sea", position: "50% 43%" } },
        {
          type: "chapter",
          title: "The Digital Experience Catches Up",
          body: [
            "The redesign brings the digital experience closer to the level of recognition the brand had already earned.",
          ],
          list: [
            "A more expressive visual language.",
            "A clearer shopping experience.",
            "A stronger sense of fashion.",
            "A more confident tone.",
            "And an experience that works across both desktop and mobile.",
          ],
        },
        { type: "statement", text: "The work wasn’t about making Monazeni look successful.<br>It was about making the website feel as established as the brand already was." },
      ],
    },

    glint: {
      name: "Glint",
      hero: {
        src: "assets/work/glint-cover.webp",
        alt: "Glint title illustration: the Glint logo surrounded by crypto icons and characters",
      },
      title: "Meet Glint — Web3, with a smile.",
      tags: ["App design", "Brand identity", "Design system"],
      intro: [
        "Glint is a crypto app built to make powerful blockchain actions feel easy, human, and joyful.",
        "We bridge the gap between complex Web3 technology and everyday user experiences — all wrapped in a fun, modern brand that feels nothing like “finance.”",
      ],
      meta: {
        Client: "Glint",
        Sector: "Crypto / Web3",
        Platform: "Mobile app",
        Scope: "Brand, Design system, Product design",
      },
      sections: [
        {
          type: "chapter",
          label: "The Problem",
          title: "The gap we noticed",
          body: [
            "Existing crypto apps are built for people fluent in tokens, wallets, and Twitter threads.",
          ],
        },
        { type: "statement", text: "Everyone else? Left out." },
        {
          type: "text",
          body: [
            "Glint was built to remove the friction, hide the tech, and speak human.",
            "Most apps still speak in chains, tokens, and tech jargon. They’re built for Twitter-native crypto heads, not real people.",
            "Glint strips away the noise. It abstracts the chain, simplifies the swap, and lets users do what they came to do — without needing to understand what’s under the hood.",
          ],
        },
        {
          // Stat cards from Figma (19:690, 19:698, 19:694, 19:738), 652 x 400 each, as in the Figma 2 x 2 grid
          type: "cards",
          items: [
            { src: "assets/work/glint-stats/1-in-3.webp", alt: "1 in 3 crypto users abandon transactions due to chain confusion." },
            { src: "assets/work/glint-stats/60-percent.webp", alt: "60% of new wallet users report fear of sending to the wrong address." },
            { src: "assets/work/glint-stats/70-percent.webp", alt: "70% of beginners say swapping tokens is the hardest part of using DeFi." },
            { src: "assets/work/glint-stats/only-6-percent.webp", alt: "Only 6% of global crypto users have access to direct fiat off-ramps." },
          ],
        },
        {
          type: "chapter",
          label: "The Design Direction",
          title: "A style that actually vibes with you",
          body: [
            "Glint’s design system was built to feel warm, clear, and full of life. From the bold color palette to our playful illustrations and soft custom icons, everything works together to make complex crypto actions feel simple and human.",
            "Our typeface, Open Runde, adds just the right balance of friendliness and clarity — keeping the brand approachable at every touchpoint.",
            "Glint’s color palette is designed to feel bold, modern, and trustworthy. We combine energetic orange with a calming green and grounded neutrals to create a visual experience that’s both playful and clear.",
            "The balance of warmth and structure helps guide users through actions confidently — without overwhelming them.",
          ],
        },
        {
          // Figma cards 19:882 and 19:912 (692 x 704): shown whole. The type card's frame
          // matches its peach so it blends; the city card sits on the sheet colour.
          type: "media",
          variant: "pair",
          images: [
            { src: "assets/work/glint-type.webp", alt: "Open Runde type specimen: a large orange “Aa” with Regular, Medium and Semibold tags", fit: "contain", background: "#FFE8D5" },
            { src: "assets/work/glint-city.webp", alt: "Glint illustrated characters playing across a city street photo", fit: "contain", background: "#130F0E" },
          ],
        },
        {
          // Colour palette from Figma (19:864): live swatches, 1320 x 400 at design size
          type: "palette",
          swatches: [
            { name: "Pumpkin Orange", hex: "#F75814", label: "#F6F6F6" },
            { name: "Mint Green", hex: "#00CA98", label: "#ECFFF7", bottom: true },
            { name: "Raising Black", hex: "#171717", label: "#E7E7E7" },
            { name: "Charcoal Grey", hex: "#6D6D6D", label: "#E7E7E7" },
          ],
        },
        {
          type: "chapter",
          label: "The Product",
          title: "A home screen that doesn’t ask questions",
          body: [
            "The Glint home screen was designed to feel as effortless as a conversation.",
            "Behind the scenes, the app handles complex logic — from chain abstraction to cross-network swaps — but what the user sees is calm, intuitive, and welcoming.",
          ],
        },
        { type: "media", variant: "bleed", ratio: "1440 / 1134", mobile: { height: "clamp(420px, 72svh, 640px)", position: "58% 50%" }, image: { src: "assets/work/glint-home-screen.webp", alt: "“A home screen that doesn’t ask questions”: the Glint home screen on a phone over a green background" } },
        {
          type: "chapter",
          label: "Send Crypto",
          title: "Just pick a name, not a chain",
          body: [
            "Sending crypto on Glint feels more like sending a DM than wiring tokens across fragmented ecosystems.",
            "You select a token, type in a name — like bobuzy.crypto — and that’s it.",
            "No need to ask what network they’re on, no triple-checking contract addresses, no switching chains manually.",
            "Under the hood, Glint quietly verifies what networks the recipient supports, finds the most compatible path, and delivers the token exactly where it needs to go.",
            "If you’re sending USDC and they receive on Solana? Handled.",
            "If they prefer ETH on Base? Still handled.",
            "There’s no friction, no fear — just a flow that feels obvious.",
          ],
        },
        { type: "statement", text: "No chains. No stress. Just send." },
        { type: "media", variant: "bleed", ratio: "1440 / 1096", mobile: { height: "clamp(380px, 60svh, 540px)", position: "50% 50%", pan: true }, image: { src: "assets/work/glint-send-flow.webp", alt: "The Glint send flow on three phones: Select Tokens, Enter Amount and Preview" } },
        { type: "media", variant: "bleed", ratio: "1440 / 1047", mobile: { height: "max(72.7vw, min(112vw, 460px))", position: "47% 50%" }, image: { src: "assets/work/glint-swap-buy.webp", alt: "Two tilted phones showing Glint’s Swap Tokens and Buy BTC screens on a peach background" } },
        {
          type: "chapter",
          label: "The Experience",
          title: "One tap to rule them all",
          body: [
            "Glint abstracts away the complexity that usually comes with interacting across multiple blockchain networks.",
            "Instead of making users understand chains, networks, bridges, and technical infrastructure, the experience puts the action first.",
          ],
        },
        { type: "media", variant: "bleed", ratio: "1400 / 800", image: { src: "assets/work/glint-billboard.webp", alt: "A Glint billboard on a city building: “Bridge? What Bridge???”" } },
        { type: "media", variant: "bleed", ratio: "1440 / 859", image: { src: "assets/work/glint-deposit-qr.jpg", alt: "The Glint Deposit Crypto screen with a QR code, on a phone lying flat" } },
        { type: "media", variant: "bleed", ratio: "1440 / 900", image: { src: "assets/work/glint-poster.webp", alt: "A Glint street poster on a wooden wall: “One tap to rule them all”" } },
        { type: "statement", text: "The technology stays in the background.<br>The user gets a simple, familiar experience." },
      ],
    },

    "sporting-lagos": {
      name: "Sporting Lagos",
      title: "A club app that rewards you for showing up.",
      tags: ["App design", "UI & UX design", "Gamification"],
      intro: [
        "Sporting Lagos is a football club built on community — the pride, the noise, and the sense of belonging that comes with it.",
        "The club wanted an app that captured that energy. It had to feel exciting, gamified, and unmistakably like a sports app — bold and colourful without tipping into chaos — while making the practical things effortless: buying tickets and jerseys, and catching highlights from every match.",
        "The goal was to turn being a fan into something you do every day, not just on match day.",
      ],
      meta: {
        Client: "Sporting Lagos",
        Sector: "Sport / Football",
        Platform: "Mobile app",
        Scope: "App design, UI/UX, Gamification",
      },
      sections: [
        {
          type: "chapter",
          label: "The Brief",
          title: "Something that gets people going",
          body: [
            "Most club apps are noticeboards: fixtures, results, news. Fans check them and leave.",
            "Sporting Lagos wanted more. The app had to make supporters feel closer to the club, reward them for their loyalty, and give them a reason to come back between matches.",
            "It also had to work hard — tickets, jerseys, season passes, live streams, and highlights, all in one place and all effortless.",
          ],
        },
        { type: "media", variant: "full" },
        {
          type: "chapter",
          label: "The Identity",
          title: "Bold, but never loud for the sake of it",
          body: [
            "The visual language takes its cue from the club itself. A deep navy base and Sporting blue carry the brand, while a geometric pattern drawn from the crest runs through headers and cards. Tall, condensed, all-caps headlines give everything the feel of a matchday programme.",
            "Colour is used with intent. Green means action. Orange belongs to rewards. Yellow, pink, and blue mark the moments worth noticing.",
            "The result is vibrant without feeling noisy.",
          ],
        },
        { type: "media", variant: "pair" },
        {
          type: "chapter",
          label: "Speaking Like a Fan",
          title: "Copy with a little Lagos in it",
          body: [
            "The app talks like the people who use it. Signing up is “Join the squad.” Logging back in is “Get back in the game.” Forgot your password? “Lost the ball? Let’s recover it.”",
            "Some screens slip into Pidgin — “No wahala,” “Confirm sey na you,” “We don send you 6-digit code. Enter am sharp sharp to lock in.” Try to log out and the app asks, “You wan log out?”",
            "They’re small details, but they’re where the app’s personality lives.",
          ],
        },
        { type: "statement", text: "Small details. Big personality." },
        { type: "media", variant: "full" },
        {
          type: "chapter",
          label: "The Points Hub",
          title: "Support that pays off",
          body: [
            "At the heart of the app is a rewards system. Fans earn points simply for being fans:",
          ],
          list: [
            "Win the daily quiz.",
            "Take part in trivia and polls.",
            "Buy a ticket in the app.",
            "Refer a friend.",
            "Check in at a match.",
          ],
          after: [
            "Points build into a running total, alongside a daily streak and a full history of everything earned and spent. And they aren’t just a score — fans can spend them on real tickets and jerseys.",
          ],
        },
        { type: "statement", text: "Your support has value.<br>Now you can spend it." },
        { type: "gallery", count: 4 },
        {
          type: "chapter",
          label: "Badges & Bragging Rights",
          title: "Collect the season",
          body: [
            "Badges reward the kind of fan behaviour clubs love: First Game, Three in a Row, Five Alive, Trivia Champ, Season Starter, Season Ticket Holder, Tactico — and Sporting OG, for attending every home game of the season.",
            "Locked badges stay visible in grey, so there’s always something to chase.",
            "Refer-a-friend turns fans into recruiters, with points for every successful sign-up.",
          ],
        },
        { type: "media", variant: "pair" },
        {
          type: "chapter",
          label: "Match Day, Every Day",
          title: "Before, during, and after the whistle",
          body: [
            "Before kick-off, a live countdown to the next match sits on the home screen, with tickets one tap away. Fixtures are colour-coded and easy to scan.",
            "When a match goes live, the app changes with it. The header becomes “Follow the full action here,” with the live score, scorers, lineups, and a stream.",
            "After full time, the same screen shows match statistics, the confirmed lineup, post-match news, and highlights. Top moments sit right on the home screen, so fans who missed the game can catch up in seconds.",
          ],
        },
        { type: "media", variant: "full" },
        {
          type: "chapter",
          label: "Tickets & Jerseys",
          title: "A checkout that feels like a win",
          body: [
            "Buying a ticket is quick: pick a match, choose standard, premium, group, or box tickets, set the quantity, and pay.",
            "Fans with enough points can flip a single toggle to pay with them instead — all the way to a 100% discount.",
            "Tickets arrive as QR passes with stand, row, and seat details, ready to save or share. Season tickets get their own moment: “You are a premium season ticket holder.” And jerseys can be personalised with a custom name and number before checkout.",
          ],
        },
        { type: "statement", text: "Pick it. Pay for it.<br>Or earn it." },
        { type: "media", variant: "pair" },
        {
          type: "chapter",
          label: "The Result",
          title: "Every fan action counts",
          body: [
            "The finished app treats every fan action as part of the game. Reading, watching, predicting, attending, and buying all count towards something.",
            "The practical side — tickets, jerseys, season passes, highlights — is fast and familiar. The fun side keeps fans coming back.",
          ],
        },
        { type: "statement", text: "For all of Lagos." },
      ],
    },

    nookly: {
      name: "Nookly",
      hero: {
        src: "assets/work/nookly-hero.webp",
        alt: "The Nookly website on a laptop on a wooden desk, showing “Get Personalized Learning Support 10x Faster with AI”",
        position: "50% 30%",
      },
      title: "Every child deserves to see themselves in learning.",
      tags: ["Web design", "UI/UX", "Illustration"],
      intro: [
        "Nookly is an AI platform that helps parents, teachers, and therapists create personalised learning content for children — stories, songs, and visuals built around the child.",
        "The challenge wasn’t just to present a powerful AI product. It was to make it feel warm, human, and effortless from the very first interaction.",
      ],
      meta: {
        Client: "Nookly",
        Year: "2026",
        Sector: "EdTech / AI",
        Scope: "Website design, Illustration, Visual system",
      },
      sections: [
        {
          type: "chapter",
          label: "The Need",
          title: "Why personal matters",
          body: [
            "Children learn best when they recognise themselves in what they’re learning. But creating personalised material takes time most parents, teachers, and therapists simply don’t have.",
          ],
        },
        {
          type: "stats",
          items: [
            ["4m+", "Children rely on visual learning as a pathway"],
            ["90–94%", "Of teachers spend their own money on classroom materials"],
            ["7.9m", "Children in the U.S. qualify for special education services"],
          ],
        },
        {
          type: "banner",
          title: "Every Child Deserves to See Themselves<br>in Learning",
          // Figma frames: desktop 1440 × 825, mobile 375 × 481 (used at 480px wide and below).
          // Sticker x, y = centre and w × h = unrotated size, in that frame's pixels;
          // iw/ih = how far the artwork (with its drop shadow) overhangs that box.
          // "back" stickers sit behind the heading, the rest on top of it, as in Figma.
          mobileTitle: { top: 86, width: 321, size: 52 },
          stickers: [
            { src: "assets/work/nookly-banner/swirl.svg", msrc: "assets/work/nookly-banner/swirl-mobile.svg", back: true,
              d: { x: 1271.3, y: 216, w: 559.3, h: 323.7, t: "rotate(14deg)" },
              m: { x: 413.4, y: 84.9, w: 340.6, h: 123.7, t: "rotate(8.27deg) skewX(-14.88deg)" } },
            { src: "assets/work/nookly-banner/book.svg", iw: 102.97, ih: 103.53,
              d: { x: 285, y: 205, w: 134.5, h: 113.2, t: "rotate(-34deg)" },
              m: { x: 71.6, y: 66.9, w: 82.5, h: 69.4, t: "rotate(-34deg)" } },
            { src: "assets/work/nookly-banner/mug.svg",
              d: { x: 365.1, y: 617.5, w: 141.3, h: 112.7, t: "rotate(-21deg)" },
              m: { x: 50.1, y: 388.7, w: 93.6, h: 74.7, t: "rotate(-21deg)" } },
            { src: "assets/work/nookly-banner/note.svg", iw: 102.93, ih: 102.76,
              d: { x: 1098.6, y: 528.6, w: 121.4, h: 135.7, t: "rotate(17deg)" },
              m: { x: 337.5, y: 375.5, w: 77.1, h: 86.2, t: "rotate(17deg)" } },
          ],
        },
        {
          type: "chapter",
          label: "The Characters",
          title: "Kids at the centre",
          body: [
            "Every child on the site is a character — illustrated in 3D from real children, each with a name, an age, and a personality of their own.",
            "It shows exactly what Nookly does: turn a real child into the hero of their own learning.",
          ],
        },
        { type: "statement", text: "Learning feels different when you’re the hero of the story." },
        { type: "media", variant: "pair", ratio: "674 / 820", images: [
            { src: "assets/work/nookly-toys.jpg", alt: "Wooden toys, coloured balls and a “leaf” flash card on a beige sofa in soft sunlight" },
            { src: "assets/work/nookly-tablet.jpg", alt: "The Nookly website on a tablet on a playroom rug, surrounded by toys, flash cards and crayon drawings" },
          ] },
        {
          type: "chapter",
          label: "The Visual System",
          title: "Soft, bright, and friendly",
          body: [
            "A warm off-white base, six playful pastels — orange, purple, green, yellow, blue, and pink — hand-drawn loops, and sticker-style icons give the brand its sense of play.",
            "Baloo 2, a rounded typeface, keeps every headline friendly without losing clarity.",
          ],
        },
        { type: "gallery", count: 4 },
        {
          type: "chapter",
          label: "The Website",
          title: "Powerful, but never complicated",
          body: [
            "The site speaks to parents, professionals, and schools without overwhelming any of them.",
            "Benefits are written in plain language — “Spend less time prepping,” “Learning that feels like play.” A tabbed tour walks through the ecosystem: Design Studio, Creative Assistant, AI Imagineer, and Community Library. Pricing is simple and transparent, with a free trial to get started.",
          ],
        },
        { type: "media", variant: "bleed", ratio: "1440 / 860", image: { src: "assets/work/nookly-pricing-stand.jpg", alt: "The Nookly pricing page, “Learning starts with a plan”, on a phone in a marble stand on a desk" } },
        { type: "media", variant: "pair", bleed: true, ratio: "704 / 720", images: [
            { src: "assets/work/nookly-community-chair.jpg", alt: "The Nookly community page, “A place where every child feels seen”, on a phone leaning on a blue chair" },
            { src: "assets/work/nookly-bike.jpg", alt: "A 3D-illustrated Nookly character: a laughing girl in a unicorn helmet riding a bike down a sunny street" },
          ] },
        { type: "statement", text: "Make every child feel seen." },
      ],
    },

    objects: {
      name: "Objects",
      hero: {
        src: "assets/work/objects-campaign.webp",
        alt: "Objects campaign still life: a glossy red lounge chair, a silver hobo bag, a yellow pitcher on a stack of books, a striped blanket, a green cap and an orange smiley ball",
        position: "50% 70%",
      },
      title: "Ordinary things deserve an uncommon home.",
      tags: ["E-commerce", "Art direction", "Web"],
      intro: [
        "Objects is a concept for an independent lifestyle shop: sculptural lamps, glossy ceramics, glass, bags and small furniture, each chosen for a bit of character.",
        "Shops like this are built on taste. Online, most of them end up on the same template as everyone else. We wanted to design a store that feels as considered as the things it sells, without losing the basics of shopping.",
      ],
      meta: {
        Client: "Objects (concept)",
        Year: "2026",
        Sector: "Lifestyle e-commerce",
        Scope: "Brand direction, Art direction, Website design, Development",
      },
      sections: [
        {
          type: "chapter",
          label: "The Problem",
          title: "Great objects, generic shops",
          body: [
            "Independent shops sell things with real personality: a lamp shaped like a mushroom, a kettle with a bird on the spout. On most templates, every one of them becomes a grey thumbnail in an identical grid.",
            "The shop’s point of view, the reason to buy from them instead of a marketplace, gets lost. And shoppers get no sense of what an object is like to live with, which makes a premium price hard to justify.",
          ],
        },
        { type: "statement", text: "A $185 lamp shouldn’t<br>look like a $15 phone case." },
        { type: "media", variant: "full", ratio: "16 / 10", image: { video: true, src: "assets/video/objects-categories.mp4", poster: "assets/video/objects-categories-poster.webp", alt: "The Objects category menu: hovering Lamps, Ceramics, Glass, Bags and Furniture brings up a product for each, like a blue glass vase over Glass" } },
        {
          type: "chapter",
          label: "The Idea",
          title: "Playful objects, disciplined layouts",
          body: [
            "The line became the brief: “Ordinary things. Uncommon character.” The products are everyday — cups, bags, lamps — but each one has a quirk.",
            "So the site does two jobs at once. It lets the objects be loud, and keeps everything around them calm: a strict grid, quiet type for shopping, and generous space.",
          ],
        },
        { type: "statement", text: "The objects get to be loud because everything around them stays calm." },
        {
          type: "chapter",
          label: "The Visual System",
          title: "The colour comes from the stock",
          body: [
            "A warm off-white base instead of clinical white, so the objects glow against it like they would on a gallery wall. The interface itself is black, off-white and one vermilion accent. The vermilion lamp, the cobalt vase and the yellow pitcher bring the rest.",
            "Archivo, set condensed and heavy, gives the headlines a magazine-cover voice and lets products sit on the type. Instrument Sans keeps names, prices and details easy to scan, and IBM Plex Mono labels add a catalogue feel. A few small shapes — a flower, a smiley, an asterisk — add a wink without tipping into childish.",
          ],
        },
        {
          type: "palette",
          swatches: [
            { name: "Warm White", hex: "#FAF9F6", label: "#8C877F", text: "#121110" },
            { name: "Ink", hex: "#121110", label: "#8C877F", outline: true },
            { name: "Vermilion", hex: "#FF5A1F", label: "#121110" },
            { name: "Cobalt", hex: "#1F47D6", label: "#FAF9F6", bottom: true },
          ],
        },
        { type: "media", variant: "full", ratio: "16 / 9", image: { video: true, src: "assets/video/objects-display-type.mp4", poster: "assets/video/objects-display-type-poster.webp", alt: "Archivo Condensed Extrabold specimen: “ABC 1234” with a different Objects product between the letters and numbers in each frame" } },
        {
          type: "chapter",
          label: "Photography",
          title: "The photography is the product",
          body: [
            "Anything you shop from is a studio cutout: the same light, angle and contact shadow on every object, so a lamp and a vase can be compared honestly and placed freely in layouts — like the lamp resting on the “t” of the hero headline.",
            "Storytelling sections use real-life scenes instead, answering the question every shopper actually has: what will this look like at my place?",
          ],
        },
        { type: "media", variant: "bleed", ratio: "1536 / 1024", image: { src: "assets/work/objects-edit-mornings.webp", alt: "The “Things for Slow Mornings” still life: a chrome kettle, a stem cup, a yellow pitcher, blood oranges and a cobalt glass vase on an oak table" } },
        {
          type: "text",
          body: [
            "The first round of lifestyle photography looked too polished — soft golden light, blurry backgrounds, the same warm grade on everything. It read as staged. We reshot the direction in hard daylight, with everything in focus and honest colour, closer to real interiors photography. On a page about real people, trust matters more than prettiness.",
          ],
        },
        { type: "media", variant: "pair", ratio: "704 / 880", images: [
            { src: "assets/work/objects-about-dog.webp", alt: "Biscuit the shop dog asleep on the red Pebble Chair in hard morning sunlight", position: "50% 55%" },
            { src: "assets/work/objects-about-team.webp", alt: "The Objects team in their shop with the shop dog, in front of shelves of ceramics on a mint-green wall", position: "45% 50%" },
          ] },
        {
          type: "chapter",
          label: "The Shopping Experience",
          title: "A store that tells stories, and still sells",
          body: [
            "Every editorial moment is also a way to shop, so the story and the store are never separate places.",
          ],
          list: [
            "Hover a product to see it in a real room — two jobs from one card.",
            "Colour swatches change the actual product image.",
            "Quick add, and a bag that slides in without leaving the page.",
            "A shoppable “Slow Mornings” edit with numbered hotspots.",
            "Search, category tiles and a full shop page with filters for people who already know what they want.",
          ],
        },
        // Day / night: hover on desktop, drag on mobile
        { type: "media", variant: "pair", ratio: "704 / 880", images: [
            { src: "assets/work/objects-story.webp", alt: "The brand-story still life by day: a vermilion dome lamp on a stack of books in soft daylight", position: "50% 70%" },
            { src: "assets/work/objects-story-night.webp", alt: "The same still life at night, lit only by the dome lamp", position: "50% 70%" },
          ] },
        {
          type: "text",
          body: [
            "One small moment shows a product’s real purpose. Hover the brand-story photo on desktop and the room falls into night with the lamp switched on; on a phone, a handle at the edge of the frame drags the night in.",
          ],
        },
        // Placeholder: mobile screens
        { type: "media", variant: "pair" },
        { type: "gallery", count: 4 },
        {
          type: "chapter",
          label: "Trade-offs",
          title: "What we chose, and what it cost",
          body: [
            "Every decision that made the shop memorable had a price.",
          ],
          list: [
            "Personality over weight: big type and large photography make it heavier than a template, so motion stays subtle and switches off for people who prefer less.",
            "An art-directed hero over a swappable banner: the lamp on the headline only works for that line, so each new campaign needs recomposing.",
            "Simulated colourways: one photo is recoloured for each option. Fast and consistent, but a real shop would eventually reshoot every colour.",
            "Stories over density: the homepage pushes some products further down, balanced by the shop page, categories and search.",
            "Mobile layouts designed separately, not shrunk: a stacked still life in the hero, a seamless campaign image, a drag slider instead of hover.",
          ],
        },
        {
          type: "chapter",
          label: "The Outcome",
          title: "A shop with a point of view",
          body: [
            "A complete, responsive store concept with a homepage, a shop of 24 products, an About page, search, product details, quick add and a working bag.",
            "The system scales without redesign: when we added twelve new products, they dropped into the existing sections and nothing needed rethinking.",
          ],
        },
        {
          type: "stats",
          items: [
            ["24", "Products across four categories"],
            ["3", "Pages: home, shop and about"],
            ["0", "Layouts changed to add twelve new products"],
          ],
        },
        { type: "statement", text: "Ordinary things.<br>Uncommon character." },
      ],
    },
  };

  // "Next project" follows the order of the cards on the page, so a project whose card is
  // switched off (e.g. Sporting Lagos) is skipped too
  var ORDER = [];
  document.querySelectorAll('.work-card[href^="#work/"]').forEach(function (card) {
    var slug = card.getAttribute("href").slice(6);
    if (PROJECTS[slug] && ORDER.indexOf(slug) === -1) ORDER.push(slug);
  });
  if (!ORDER.length) ORDER = Object.keys(PROJECTS);
  var CLOSE_MS = 600;

  var overlay = document.getElementById("case-study");
  if (!overlay) return;
  var sheet = overlay.querySelector(".case-sheet");
  var closeBtn = overlay.querySelector(".case-close");
  var lastTrigger = null;
  var openedFromPage = false;
  var closeTimer = null;

  function paras(list) {
    return (list || []).map(function (t) { return "<p>" + t + "</p>"; }).join("");
  }

  // Optional per-image framing: position (which part shows), fit ("contain" to
  // show it all) and background (fills the space around a contained image).
  function mediaStyle(image) {
    var css = "";
    if (image.position) css += "object-position:" + image.position + ";";
    if (image.fit) css += "object-fit:" + image.fit + ";";
    if (image.background) css += "background:" + image.background + ";";
    return css ? ' style="' + css + '"' : "";
  }

  function figure(modifier, caption, image) {
    return (
      '<figure class="case-figure ' + (modifier || "") + '">' +
      '<div class="case-media">' +
      (image && image.dna
        ? // Claremont-Amani DNA frame (Figma 84:11062): navy grid with a slowly drifting helix
          '<div class="case-dna" role="img" aria-label="' + image.alt + '">' +
          '<img class="case-dna__helix" src="assets/work/claremont-dna/dna.jpg" alt="" loading="lazy" decoding="async">' +
          '<img class="case-dna__grid" src="assets/work/claremont-dna/grid.svg" alt="" loading="lazy">' +
          "</div>"
        : image && image.pillars
        ? // Claremont-Amani "Our three pillars": the illustrations slide past on a loop (startPillars)
          '<div class="case-pillars" role="img" aria-label="' + image.alt + '"></div>'
        : image && image.video
        ? '<video src="' + image.src + '"' + (image.poster ? ' poster="' + image.poster + '"' : "") +
          ' aria-label="' + image.alt + '"' + mediaStyle(image) + " autoplay muted loop playsinline></video>"
        : image ? '<img src="' + image.src + '" alt="' + image.alt + '"' + mediaStyle(image) +
          // Only the hero loads straight away; the rest load as they're scrolled near
          (modifier === "case-figure--hero" ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"') + ">" : "") +
      "</div>" +
      (caption ? '<figcaption class="case-caption">' + caption + "</figcaption>" : "") +
      "</figure>"
    );
  }

  // Pillars carousel: an endless row of the three illustrations. The one in the centre is large and
  // filled with the gradient; the neighbours are small outlines. Every few seconds the row moves one
  // step left: the centre one shrinks to the left as an outline, the right one grows into the centre
  // and fills, and the next one slides in from the right. It starts with nothing on the left.
  var PILLARS = [1, 2, 3].map(function (n) {
    return { stroke: "assets/work/claremont-pillars/pillar-" + n + "-stroke.webp", fill: "assets/work/claremont-pillars/pillar-" + n + "-fill.webp" };
  });

  function startPillars() {
    var stage = sheet.querySelector(".case-pillars");
    if (!stage) return;
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var items = {}; // keyed by position in the endless row
    var step = 0;
    var timer = null;

    function add(n) {
      var p = PILLARS[n % 3];
      var el = document.createElement("div");
      el.className = "case-pillars__item";
      el.innerHTML = '<img src="' + p.stroke + '" alt="" decoding="async"><img class="case-pillars__fill" src="' + p.fill + '" alt="" decoding="async">';
      el.style.setProperty("--o", n - step);
      stage.appendChild(el);
      items[n] = el;
    }

    function place() {
      Object.keys(items).forEach(function (n) {
        var o = n - step;
        if (o < -2) { items[n].remove(); delete items[n]; return; }
        items[n].style.setProperty("--o", o);
        items[n].classList.toggle("is-centre", o === 0);
        items[n].classList.toggle("is-away", Math.abs(o) > 1);
      });
    }

    add(0);
    add(1);
    place();
    if (still) return;

    function next() {
      // The newcomer starts out of view on the right; force a layout so it slides in from there
      add(step + 2);
      items[step + 2].classList.add("is-away");
      void stage.offsetWidth;
      step++;
      place();
    }

    // Only run while the frame is on screen
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        if (!timer) timer = setInterval(next, 3400);
      } else {
        clearInterval(timer);
        timer = null;
      }
    }, { root: sheet });
    io.observe(stage);
  }

  function gallery(count) {
    var total = String(count).padStart(2, "0");
    var slides = "";
    for (var i = 1; i <= count; i++) {
      slides += '<li class="case-carousel__slide" aria-label="' + i + " of " + count + '"><div class="case-media"></div></li>';
    }
    return (
      '<section class="case-carousel" aria-label="Project gallery">' +
      '<div class="case-carousel__bar">' +
      '<p class="case-kicker">Gallery</p>' +
      '<div class="case-carousel__controls">' +
      '<span class="case-carousel__count"><span data-current>01</span>/' + total + "</span>" +
      '<button class="case-carousel__btn" type="button" data-dir="-1" aria-label="Previous image">←</button>' +
      '<button class="case-carousel__btn" type="button" data-dir="1" aria-label="Next image">→</button>' +
      "</div></div>" +
      '<ul class="case-carousel__track">' + slides + "</ul>" +
      "</section>"
    );
  }

  function section(s, num) {
    switch (s.type) {
      case "chapter":
        return (
          '<section class="case-chapter">' +
          '<div class="case-chapter__head">' +
          '<p class="case-kicker">' + String(num).padStart(2, "0") + (s.label ? " — " + s.label : "") + "</p>" +
          '<h3 class="case-chapter__title">' + s.title + "</h3>" +
          "</div>" +
          '<div class="case-chapter__body">' +
          paras(s.body) +
          (s.list ? '<ul class="case-list case-list--bullets">' + s.list.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" : "") +
          paras(s.after) +
          "</div>" +
          "</section>"
        );
      case "text":
        return (
          '<section class="case-chapter case-chapter--continued">' +
          '<div class="case-chapter__head" aria-hidden="true"></div>' +
          '<div class="case-chapter__body">' + paras(s.body) + "</div>" +
          "</section>"
        );
      case "banner": {
        // A title card drawn on a fixed Figma canvas that scales with the page
        // (separate desktop and mobile layouts)
        var sticker = function (k) {
          var img = '<img src="' + k.src + '" alt="">';
          if (k.msrc) img = '<picture><source media="(max-width: 480px)" srcset="' + k.msrc + '">' + img + "</picture>";
          return (
            '<span class="case-banner__sticker' + (k.back ? " is-back" : "") + '" style="' +
            "--x:" + k.d.x + ";--y:" + k.d.y + ";--w:" + k.d.w + ";--h:" + k.d.h + ";--t:" + k.d.t +
            ";--mx:" + k.m.x + ";--my:" + k.m.y + ";--mw:" + k.m.w + ";--mh:" + k.m.h + ";--mt:" + k.m.t +
            ";--iw:" + (k.iw || 100) + "%;--ih:" + (k.ih || 100) + '%">' + img + "</span>"
          );
        };
        var mt = s.mobileTitle;
        return (
          '<figure class="case-figure case-figure--full case-banner"><div class="case-banner__frame" style="' +
          "--m-top:" + mt.top + ";--m-width:" + mt.width + ";--m-size:" + mt.size + '">' +
          s.stickers.filter(function (k) { return k.back; }).map(sticker).join("") +
          '<h3 class="case-banner__title">' + s.title + "</h3>" +
          s.stickers.filter(function (k) { return !k.back; }).map(sticker).join("") +
          "</div></figure>"
        );
      }
      case "palette": {
        var sw = s.swatches.map(function (c) {
          return (
            '<div class="swatch' + (c.bottom ? " swatch--bottom" : "") + '" style="background:' + c.hex +
            (c.outline ? ";box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)" : "") + '">' +
            '<p class="swatch__name"' + (c.text ? ' style="color:' + c.text + '"' : "") + ">" + c.name + "</p>" +
            '<p class="swatch__hex" style="color:' + c.label + '">' + c.hex + "</p>" +
            "</div>"
          );
        });
        // Layout: wide swatch, tall swatch, then the last two stacked
        return (
          '<div class="case-palette" role="group" aria-label="Colour palette">' +
          sw[0] + sw[1] + '<div class="case-palette__stack">' + sw.slice(2).join("") + "</div>" +
          "</div>"
        );
      }
      case "cards":
        return (
          '<div class="case-cards">' +
          s.items.map(function (it) {
            return '<figure class="case-figure"><div class="case-media case-media--card"><img src="' + it.src + '" alt="' + it.alt + '" loading="lazy"></div></figure>';
          }).join("") +
          "</div>"
        );
      case "shop": {
        // Two copies of the strip so it can scroll in a seamless loop.
        var cards = s.products.map(function (p) {
          var b = p[3];
          return (
            '<div class="shop-card">' +
            '<div class="shop-card__media">' +
            '<div class="shop-card__frame"><div class="shop-card__box">' +
            '<img src="assets/work/monazeni-shop/' + p[0] + '.webp" alt="" loading="lazy" style="height:' + b[0] + '%;left:' + b[1] + '%;top:' + b[2] + '%;width:' + b[3] + '%">' +
            "</div></div>" +
            '<span class="shop-card__cta">Add to cart</span>' +
            "</div>" +
            '<p class="shop-card__name">' + p[1] + "</p>" +
            '<p class="shop-card__price">' + p[2] + "</p>" +
            "</div>"
          );
        }).join("");
        return (
          '<figure class="case-figure case-figure--full">' +
          '<div class="case-media case-shop" role="img" aria-label="' + s.label + '">' +
          '<div class="case-shop__track">' + cards + cards + "</div>" +
          "</div></figure>"
        );
      }
      case "press":
        return (
          '<section class="case-press" aria-label="' + s.label + '">' +
          s.rows.map(function (row) {
            return (
              '<ul class="case-press__row">' +
              row.map(function (logo) {
                return (
                  '<li style="--logo-w:' + logo[2] + "px;--logo-h:" + logo[3] + 'px">' +
                  '<img src="assets/press/' + logo[0] + '.svg" width="' + logo[2] + '" height="' + logo[3] + '" alt="' + logo[1] + '">' +
                  "</li>"
                );
              }).join("") +
              "</ul>"
            );
          }).join("") +
          "</section>"
        );
      case "media":
        if (s.variant === "pair") {
          return '<div class="case-pair' + (s.bleed ? " case-pair--bleed" : "") + '"' + (s.ratio ? ' style="--pair-ratio:' + s.ratio + '"' : "") + ">" + figure("", null, (s.images || [])[0]) + figure("", null, (s.images || [])[1]) + "</div>";
        }
        if (s.variant === "bleed") {
          // Edge to edge across the sheet, at the design's own proportions
          // Optional `mobile: { height, position, pan }` makes it taller on phones, cropped around
          // `position`; `pan: true` slowly pans across the whole width instead
          var m = s.mobile;
          return figure("case-figure--full case-figure--bleed", s.caption, s.image)
            .replace('<div class="case-media">',
              '<div class="case-media' + (m ? " case-media--mobile-crop" : "") + (m && m.pan ? " case-media--pan" : "") + '" style="aspect-ratio:' + (s.ratio || "1440 / 900") +
              (m ? ";--m-height:" + m.height + ";--m-position:" + m.position : "") + '">');
        }
        // Optional `ratio` keeps a full-width image or video at its own shape on every screen
        return s.ratio
          ? figure("case-figure--full", s.caption, s.image).replace('<div class="case-media">', '<div class="case-media" style="aspect-ratio:' + s.ratio + '">')
          : figure("case-figure--full", s.caption, s.image);
      case "gallery":
        return gallery(s.count || 4);
      case "statement":
        return '<p class="case-statement"' + (s.maxWidth ? ' style="max-width:' + s.maxWidth + 'px"' : "") + ">" + s.text + "</p>";
      case "quote":
        return '<blockquote class="case-quote"><p>' + s.text + "</p><footer>" + s.by + "</footer></blockquote>";
      case "stats":
        return '<ul class="case-stats">' + s.items.map(function (i) {
          return "<li><strong>" + i[0] + "</strong><span>" + i[1] + "</span></li>";
        }).join("") + "</ul>";
      case "credits":
        return (
          '<section class="case-credits"><p class="case-kicker">Credits</p><dl class="case-credits__list">' +
          s.items.map(function (i) { return "<div><dt>" + i[0] + "</dt><dd>" + i[1] + "</dd></div>"; }).join("") +
          "</dl></section>"
        );
      default:
        return "";
    }
  }

  function render(slug) {
    var p = PROJECTS[slug];
    var nextSlug = ORDER[(ORDER.indexOf(slug) + 1) % ORDER.length];
    var next = PROJECTS[nextSlug];

    var tags = p.tags.map(function (t) { return '<li class="tag">' + t + "</li>"; }).join("");
    var meta = Object.keys(p.meta).map(function (k) {
      return '<div class="case-meta__item"><dt>' + k + "</dt><dd>" + p.meta[k] + "</dd></div>";
    }).join("");
    var chapterNum = 0;
    var body = p.sections.map(function (s) {
      if (s.type === "chapter") chapterNum++;
      return section(s, chapterNum);
    }).join("");

    sheet.innerHTML =
      // Header — from the Figma frame
      '<header class="case-header">' +
      '<div class="case-header__main">' +
      '<ul class="tags">' + tags + "</ul>" +
      '<h2 class="case-title" id="case-title">' + p.title + "</h2>" +
      "</div>" +
      '<div class="case-intro">' + paras(p.intro) + "</div>" +
      "</header>" +
      figure("case-figure--hero", null, p.hero) +
      '<dl class="case-meta">' + meta + "</dl>" +
      body +
      '<a class="case-next" href="#work/' + nextSlug + '">' +
      '<span class="case-kicker">Next project</span>' +
      '<span class="case-next__title">' + next.name +
      '<img src="assets/arrow-top-right-orange.svg" width="20" height="20" alt=""></span>' +
      "</a>";

    setupCarousel();
    startPillars();
    preloadAhead();
    if (window.siteMotion) window.siteMotion.scan(sheet);
  }

  // Native lazy loading inside the scrolling sheet only starts an image when it is
  // almost on screen, so each one visibly pops in. Start them about two screens early.
  var lookahead = null;
  function preloadAhead() {
    if (lookahead) lookahead.disconnect();
    if (!("IntersectionObserver" in window)) return;
    lookahead = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.loading = "eager";
        lookahead.unobserve(e.target);
      });
    }, { root: sheet, rootMargin: "200% 0px" });
    sheet.querySelectorAll('img[loading="lazy"]').forEach(function (img) { lookahead.observe(img); });
  }

  function setupCarousel() {
    var track = sheet.querySelector(".case-carousel__track");
    var current = sheet.querySelector("[data-current]");
    if (!track) return;
    var slides = track.children;

    function index() {
      return Math.round(track.scrollLeft / (slides[0].offsetWidth + 12));
    }
    track.addEventListener("scroll", function () {
      current.textContent = String(Math.min(index() + 1, slides.length)).padStart(2, "0");
    }, { passive: true });
    sheet.querySelectorAll(".case-carousel__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = Math.max(0, Math.min(slides.length - 1, index() + Number(btn.dataset.dir)));
        track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: "smooth" });
      });
    });
  }

  function slugFromHash() {
    var m = location.hash.match(/^#work\/([\w-]+)$/);
    return m && PROJECTS[m[1]] ? m[1] : null;
  }

  function lockScroll(lock) {
    var gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = lock ? "hidden" : "";
    document.body.style.paddingRight = lock && gap ? gap + "px" : "";
  }

  function open(slug) {
    clearTimeout(closeTimer);
    var alreadyOpen = !overlay.hidden && overlay.classList.contains("is-open");
    render(slug);
    if (alreadyOpen) {
      sheet.scrollTo({ top: 0 });
      return;
    }
    overlay.hidden = false;
    sheet.scrollTop = 0;
    lockScroll(true);
    // Next frame so the closed state is painted before transitioning in.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        overlay.classList.add("is-open");
        closeBtn.focus({ preventScroll: true });
      });
    });
  }

  function hide() {
    if (overlay.hidden) return;
    overlay.classList.remove("is-open");
    closeTimer = setTimeout(function () {
      overlay.hidden = true;
      sheet.innerHTML = "";
      lockScroll(false);
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    }, CLOSE_MS);
  }

  function requestClose() {
    if (openedFromPage) {
      openedFromPage = false;
      history.back(); // hashchange handles the rest
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      hide();
    }
  }

  function sync() {
    var slug = slugFromHash();
    if (slug) open(slug);
    else hide();
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href^="#work/"]');
    if (!link) return;
    if (overlay.contains(link)) {
      // "Next project": swap content in place without adding history entries,
      // so Close/Back still returns straight to the homepage.
      e.preventDefault();
      history.replaceState(null, "", link.getAttribute("href"));
      sync();
      return;
    }
    lastTrigger = link;
    openedFromPage = true;
  });

  closeBtn.addEventListener("click", requestClose);

  // Clicking the blurred backdrop (anywhere outside the sheet) closes.
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) requestClose();
  });

  // Remember whether the visitor is using a mouse/touch or the keyboard, so
  // focus rings only show for keyboard users (see .case-close in styles.css).
  var root = document.documentElement;
  root.dataset.input = "pointer";
  document.addEventListener("pointerdown", function () { root.dataset.input = "pointer"; }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Tab" || e.key === "Enter" || e.key === " " || e.key.indexOf("Arrow") === 0) root.dataset.input = "keyboard";
  }, true);

  document.addEventListener("keydown", function (e) {
    if (overlay.hidden) return;
    if (e.key === "Escape") {
      requestClose();
      return;
    }
    if (e.key === "Tab") {
      var f = overlay.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        last.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  });

  window.addEventListener("hashchange", sync);
  sync();
})();
