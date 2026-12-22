// Text for each /services/<slug> page. Edit freely; no code knowledge needed.
// summary  = the direct answer AI tools and Google can quote
// includes = [title, text]   steps = [title, text]   faqs = [question, answer]
export const SERVICE_CONTENT = {
  "web-development": {
    group: "Build",
    headline: "Websites that win customers",
    summary:
      "OddLambda is a website design and development studio in Delhi. We design and build custom business websites and landing pages for companies in Delhi NCR and across India, at fixed prices starting from ₹7,999 for a landing page and ₹22,999 for a 5–10 page website.",
    problem:
      "Most business websites fail quietly. They load slowly on a phone, bury the phone number, and look like every competitor's template. We start from the one action you want a visitor to take, then design and build every section to lead there.",
    includes: [
      ["Custom design", "A layout drawn for your brand and your customer, not a purchased theme with your logo added."],
      ["Mobile-first build", "Designed for the phone first, then scaled up to desktop."],
      ["Enquiry capture", "Forms, WhatsApp and click-to-call placed where people decide, and sent to your inbox or CRM."],
      ["On-page SEO", "Page titles, descriptions, headings, schema and a sitemap set up before launch."],
      ["Editable content", "A CMS on multi-page sites, so your team can update text and images."],
      ["Launch and support", "Deployment, search engine setup, and 6 months to 1 year of support depending on the package."],
    ],
    steps: [
      ["Discover", "A call about your business, customers and competitors. You get a written scope and a fixed price."],
      ["Design", "You see the real layout and give feedback in 2 to 5 revision rounds, depending on the package."],
      ["Build", "Development, content, forms and testing on phones and desktops."],
      ["Launch", "We go live, submit the site to Google and stay on for support."],
    ],
    pricing:
      "Speed Launch (one landing page) is ₹7,999 and takes 2–3 weeks. Brand Ecosystem (5–10 pages with a CMS) is ₹22,999 and takes 4–6 weeks. Hosting is separate, and Speed Launch includes a domain of up to ₹1,000. Payment is 50% to start and 50% on completion.",
    faqs: [
      ["How much does a website cost in India?", "At OddLambda, a landing page costs ₹7,999, a 5–10 page business website ₹22,999 and an e-commerce store ₹29,999. Prices elsewhere vary widely with the number of pages, custom features and who writes the content."],
      ["How long does it take to build a website?", "A landing page takes 2–3 weeks and a multi-page website 4–6 weeks. The most common cause of delay is waiting for content, so we send a checklist on day one."],
      ["Do you work with businesses outside Delhi?", "Yes. We work with clients across India and abroad over video calls, WhatsApp and email. In Delhi NCR we can also meet in person."],
      ["Can you redesign my existing website?", "Yes. We keep the pages and links that already bring visitors, redirect anything that moves, and rebuild the rest."],
    ],
    related: ["seo", "google-ads", "ecommerce-development"],
  },

  "ecommerce-development": {
    group: "Build",
    headline: "Online stores built to sell",
    summary:
      "OddLambda builds e-commerce websites for Indian brands, on Shopify or as a custom store, with Razorpay, cash on delivery, inventory and product SEO. The Commerce Scale package starts at ₹29,999 and takes 6–8 weeks.",
    problem:
      "Selling on marketplaces means commissions and no direct relationship with your customer. Your own store fixes that, but only if the product pages answer questions, checkout is short and orders reach you reliably.",
    includes: [
      ["Complete storefront", "Home, collections, product, cart, checkout and policy pages."],
      ["Indian payments", "Razorpay or Stripe for UPI, cards and net banking, plus cash on delivery."],
      ["Catalogue setup", "Categories, variants, filters and stock, loaded from your product sheet."],
      ["Product SEO", "Search-friendly category and product pages with product schema."],
      ["Order alerts", "Email and WhatsApp messages when an order comes in."],
      ["1 year of support", "Fixes and small updates after launch."],
    ],
    steps: [
      ["Plan", "We choose Shopify or custom based on your catalogue, budget and who will run the store."],
      ["Design", "Home, collection and product pages first, because that is where buying decisions happen."],
      ["Build", "Payments, shipping rules, product upload and test orders."],
      ["Launch", "Go live, then connect Meta and Google so you can advertise your products."],
    ],
    pricing:
      "Commerce Scale is ₹29,999, with 5 revision rounds and 1 year of support. Domain, hosting or the Shopify plan, and payment gateway fees are paid separately to those providers.",
    faqs: [
      ["Should I choose Shopify or a custom store?", "Shopify is quicker to run yourself and has a monthly fee. A custom store has no platform fee and more design freedom, but bigger changes need a developer. We recommend one after seeing your catalogue."],
      ["Which payment methods can customers use?", "UPI, credit and debit cards, net banking and wallets through Razorpay, plus cash on delivery if you want it."],
      ["What do I need to provide?", "Your logo, product photos, a product sheet with names, prices and stock, business details, and your shipping and return policies."],
      ["Can you also run ads for the store?", "Yes. We manage Meta Ads and Google Shopping campaigns, and set up purchase tracking so you can see sales per campaign."],
    ],
    related: ["meta-ads", "google-ads", "web-development"],
  },

  "custom-software-development": {
    group: "Build",
    headline: "Software shaped around your work",
    summary:
      "OddLambda develops custom software for Indian businesses, including web applications, SaaS platforms, CRMs, booking systems and internal admin panels. Each project is scoped in writing, quoted at a fixed price per milestone and delivered in stages you can use and test.",
    problem:
      "When a business runs on spreadsheets, WhatsApp groups and memory, work gets lost. Off-the-shelf software often fixes half the problem and adds a monthly fee per user. Custom software makes sense when your process is what sets you apart.",
    includes: [
      ["Web applications", "Customer portals, dashboards, booking and ordering systems."],
      ["SaaS platforms", "Multi-user products with accounts, roles, billing and admin control."],
      ["CRM and internal tools", "Leads, tasks, documents and approvals in one place."],
      ["Integrations", "Payment gateways, WhatsApp, email, accounting tools and third-party APIs."],
      ["Data migration", "Your existing spreadsheets and records cleaned up and imported."],
      ["Documentation and handover", "You own the custom code we write for you once it is paid for."],
    ],
    steps: [
      ["Map", "We follow one real job through your business and write down each step."],
      ["Prototype", "Clickable screens, so your team can object before anything is built."],
      ["Build in milestones", "The most valuable part ships first. You pay as each milestone is delivered."],
      ["Run", "Training, fixes and improvements once real users are in."],
    ],
    pricing:
      "Custom software is quoted after a scoping call, because cost depends on users, screens and integrations. You receive a written scope with a price for each milestone before you commit.",
    faqs: [
      ["How much does custom software cost?", "It depends on the number of user roles, screens and integrations. A small internal tool costs far less than a multi-company SaaS product. We give a fixed quote per milestone after a scoping call."],
      ["Is custom software better than buying a ready-made tool?", "Not always. If a ready-made tool fits most of your process, buy it. Custom is worth it when you are paying for several tools that don't connect, or when your process is unusual."],
      ["Who owns the source code?", "You own the custom code written for your project after full payment. Open-source libraries keep their own licences."],
      ["Do you maintain the software after launch?", "Yes, through a separate support plan that covers fixes, updates and new features."],
    ],
    related: ["ai-automation", "web-development", "real-estate-websites"],
  },

  "ai-automation": {
    group: "Build",
    headline: "Let software do the repeat work",
    summary:
      "OddLambda sets up AI and business automation for Indian companies. We connect the tools you already use so that lead follow-ups, reports, data entry and routine customer replies happen automatically, with a person approving anything that matters.",
    problem:
      "Every business has work that is simple, frequent and easy to forget: replying to an enquiry, sending a reminder, copying data between two systems. That work is where automation pays back first.",
    includes: [
      ["Lead follow-up", "New enquiries acknowledged, assigned and chased without anyone remembering to."],
      ["WhatsApp and email flows", "Reminders, confirmations and updates sent at the right moment."],
      ["AI assistants", "Answers drawn from your own documents, prices and policies."],
      ["Document handling", "Details pulled out of invoices, forms and PDFs into your system."],
      ["Reports", "Daily or weekly numbers prepared and sent for you."],
      ["Human checks", "Approval steps for payments, legal text and anything sent in your name."],
    ],
    steps: [
      ["List", "We write down repeated tasks and how long each one takes."],
      ["Pick one", "The task with the clearest saving goes first."],
      ["Pilot", "It runs beside your current process until you trust it."],
      ["Extend", "We add the next task once the first one is stable."],
    ],
    pricing:
      "Automation is quoted per workflow after a short audit. AI usage, WhatsApp messaging and third-party tool charges are billed by those providers.",
    faqs: [
      ["What can a small business automate first?", "Enquiry replies, payment or appointment reminders, and moving form data into a sheet or CRM. They are frequent, simple and easy to check."],
      ["Will AI give my customers wrong answers?", "It can, so we limit the assistant to your approved information, hand over to a person when it is unsure, and keep a record of conversations."],
      ["Do I have to change the software I use?", "Usually not. Most common tools can be connected. We tell you early if one cannot."],
      ["Is my business data safe?", "We give each automation access only to what it needs, and tell you which providers will process your data before you approve the setup."],
    ],
    related: ["custom-software-development", "digital-marketing", "web-development"],
  },

  "digital-marketing": {
    group: "Grow",
    headline: "Marketing you can measure",
    summary:
      "OddLambda offers digital marketing in Delhi for businesses across India: Google Ads, Meta Ads on Facebook and Instagram, SEO, and the landing pages those visitors arrive on. One team handles the advert, the page and the tracking.",
    problem:
      "Ads are often blamed when the page is the problem. If one agency runs the campaign and another owns the website, nobody fixes the gap between a click and an enquiry. We work on both sides of that click.",
    includes: [
      ["Google Ads", "Reach people who are already searching for what you sell."],
      ["Meta Ads", "Create demand on Facebook and Instagram with strong creatives."],
      ["SEO", "Build traffic that does not stop when the ad budget does."],
      ["Landing pages", "Pages written for one offer and one audience."],
      ["Tracking", "Calls, forms, WhatsApp clicks and sales tied back to the campaign."],
      ["Reporting", "What was spent, what came back and what changes next."],
    ],
    steps: [
      ["Audit", "We review your website, past ads, competitors and margins."],
      ["Set up tracking", "No campaign starts until enquiries can be counted."],
      ["Launch small", "A test budget shows which offer and audience respond."],
      ["Scale what works", "Budget moves to the campaigns bringing real enquiries."],
    ],
    pricing:
      "We quote a monthly management fee after the audit, based on the channels and number of campaigns. Your ad budget is separate and is paid directly to Google or Meta from your own account.",
    faqs: [
      ["Should I start with Google Ads or Meta Ads?", "Start with Google Ads if people already search for your service, such as repairs, legal help or software. Start with Meta Ads if people need to see the product first, such as fashion, food, interiors or events."],
      ["How much should I spend on ads?", "Work backwards from what a customer is worth to you. We suggest a test budget after checking expected click costs in your category, then increase it only if the cost per enquiry works."],
      ["How soon will I see results?", "Ads can bring enquiries within days of launch, although the first weeks are for testing. SEO usually takes several months."],
      ["Do paid ads improve my Google ranking?", "No. Google keeps ads and organic results separate. Ads bring visitors straight away while SEO builds in the background."],
    ],
    related: ["google-ads", "meta-ads", "seo"],
  },

  "google-ads": {
    group: "Grow",
    headline: "Be there when they search",
    summary:
      "OddLambda manages Google Ads for businesses in Delhi NCR and across India. We plan the keywords, write the ads, build the landing pages and track every call, form and sale, so you know what each enquiry cost.",
    problem:
      "Google Ads reaches people with intent, but it is easy to waste money. Broad keywords, no negative list and clicks sent to a homepage are the usual causes. We fix those before spending more.",
    includes: [
      ["Keyword plan", "Searches that show buying intent, grouped by service and location."],
      ["Search campaigns", "Ads matched closely to what the person typed."],
      ["Shopping and Performance Max", "Product ads for e-commerce stores with a clean product feed."],
      ["Negative keywords", "Job seekers, free-tool hunters and irrelevant searches filtered out."],
      ["Conversion tracking", "Calls, forms, WhatsApp clicks and purchases measured."],
      ["Landing pages", "A focused page per service instead of a general homepage."],
    ],
    steps: [
      ["Research", "Keywords, click costs and competitor ads in your area."],
      ["Build", "Account structure, ads, landing pages and tracking."],
      ["Launch", "A controlled budget with search terms reviewed closely."],
      ["Improve", "Pause what wastes money, raise bids on what converts."],
    ],
    pricing:
      "The management fee is quoted after we see your category and number of campaigns. Ad spend goes directly from you to Google, and the account stays in your name.",
    faqs: [
      ["How much do Google Ads cost in India?", "You pay per click, and the price depends on competition for that keyword and location. We check current estimates for your exact services before suggesting a budget."],
      ["Who owns the Google Ads account?", "You do. We work through manager access, so your data and history stay with you if we stop working together."],
      ["Why am I getting clicks but no enquiries?", "Usually the search terms are too broad, the landing page does not match the ad, or tracking is missing. We check those three first."],
      ["Can you target only my city or area?", "Yes. Campaigns can be limited to a city, pin codes or a radius around your location."],
    ],
    related: ["meta-ads", "seo", "web-development"],
  },

  "meta-ads": {
    group: "Grow",
    headline: "Ads people stop scrolling for",
    summary:
      "OddLambda runs Meta Ads on Facebook and Instagram for Indian businesses. We handle the offer, creatives, targeting, Pixel setup and landing page, with campaigns built for leads, WhatsApp enquiries or online sales.",
    problem:
      "Nobody opens Instagram to look for an advert. The creative has to earn attention in the first second, and the next step has to be easy. Boosting a post does neither particularly well.",
    includes: [
      ["Offer and angle", "What you are promising, to whom, and why they should act now."],
      ["Creatives", "Static, carousel and reel-style ads designed for the feed."],
      ["Lead and WhatsApp campaigns", "Enquiries sent straight to your phone, form or CRM."],
      ["Sales campaigns", "Catalogue and purchase campaigns for online stores."],
      ["Pixel and Conversions API", "Tracking that tells Meta which visitors became customers."],
      ["Retargeting", "Reminders for people who visited but did not enquire."],
    ],
    steps: [
      ["Prepare", "Business account, Pixel, page and offer checked."],
      ["Create", "Several creatives, each testing a different message."],
      ["Test", "A small budget finds the message and audience that respond."],
      ["Scale", "Winning ads get more budget and tired ones are replaced."],
    ],
    pricing:
      "The management fee is quoted by number of campaigns and creatives per month. Ad spend is paid directly to Meta from your own ad account.",
    faqs: [
      ["Are Meta Ads better than boosting a post?", "For enquiries and sales, usually yes. Ads Manager lets you choose the objective, test creatives and track results, while a boost mainly buys reach and engagement."],
      ["What budget should I start with on Meta Ads?", "Enough to gather meaningful results for each ad you test. We suggest a figure after looking at your price, margin and target cities, and start with few ads instead of spreading a small budget thin."],
      ["Do I need a website to run Meta Ads?", "No. Lead forms and WhatsApp campaigns work without one. A good landing page often brings better-qualified enquiries because people know more before they contact you."],
      ["Why are my Meta leads low quality?", "The form is often too easy or the ad is too vague. Showing the price range and adding one qualifying question usually helps."],
    ],
    related: ["google-ads", "ecommerce-development", "digital-marketing"],
  },

  seo: {
    group: "Grow",
    headline: "Get found without paying per click",
    summary:
      "OddLambda provides SEO services in Delhi covering technical SEO, local SEO, content and readiness for AI search tools such as ChatGPT and Google AI Overviews. We do not guarantee rankings, because no agency controls Google.",
    problem:
      "Many websites cannot rank for a service because they have no page about it, or because search engines cannot read the page properly. We fix what blocks you first, then build the pages your customers are searching for.",
    includes: [
      ["Technical SEO", "Indexing, speed, mobile layout, canonicals, schema and sitemaps."],
      ["Keyword mapping", "One clear page for each service and customer need."],
      ["Local SEO", "Google Business Profile, service areas, reviews and consistent listings."],
      ["Content", "Service pages, case studies and answers to real buying questions."],
      ["AI search readiness", "Content served as readable HTML with clear facts that AI tools can quote."],
      ["Authority", "Genuine mentions and links from clients, directories and publications."],
    ],
    steps: [
      ["Audit", "What Google has indexed, what it ignores and why."],
      ["Fix", "Technical problems that hold back every page."],
      ["Build", "New pages in order of business value."],
      ["Report", "Search Console clicks, positions and enquiries every month."],
    ],
    pricing:
      "On-page SEO is included in our website packages. Ongoing monthly SEO is quoted after an audit, based on your competition and how much content is needed.",
    faqs: [
      ["How long does SEO take?", "Specific and local searches can move within a few months. Competitive terms often take six months to a year or longer, especially for a new domain."],
      ["Can you guarantee the first position on Google?", "No, and be careful with anyone who does. We commit to the work, the reporting and honest advice."],
      ["How do I appear in ChatGPT and AI answers?", "Make sure AI crawlers can read your pages without JavaScript, state clearly what you do and where, and earn reviews and mentions on sites those tools rely on."],
      ["Is SEO or paid advertising better?", "They do different jobs. Ads bring enquiries now and stop when you stop paying. SEO is slower and keeps working. Many businesses run ads while SEO builds."],
    ],
    related: ["digital-marketing", "google-ads", "web-development"],
  },

  "real-estate-websites": {
    group: "Industries",
    headline: "Real estate websites that bring enquiries",
    summary:
      "OddLambda designs and develops real estate websites for developers, brokers and property consultants in India. Our live real estate work includes Lords & Co, Elitairs and Concorde Eleve.",
    problem:
      "A property buyer compares several projects in one sitting, usually on a phone. The site that shows price range, location and floor plans clearly, and replies quickly, is the one that gets the site visit.",
    includes: [
      ["Project and property pages", "Gallery, floor plans, amenities, location and price range in a clear order."],
      ["Search and filters", "Browse by location, type, budget and status."],
      ["Enquiry capture", "Callback, brochure download, WhatsApp and site-visit booking."],
      ["CRM connection", "Each lead saved with the project it came from."],
      ["Admin control", "Listings your own team can add and update, on platform builds."],
      ["Launch campaigns", "Single-project landing pages for Google and Meta Ads."],
    ],
    steps: [
      ["Understand", "Your inventory, buyers and how leads are handled today."],
      ["Structure", "How projects, locations and listings are organised."],
      ["Design and build", "Pages that feel as considered as the property."],
      ["Launch", "Go live with tracking ready for campaigns."],
    ],
    pricing:
      "A single-project landing page starts at ₹7,999 and a multi-page company website at ₹22,999. Listing platforms with search, admin and CRM are quoted after a scoping call.",
    faqs: [
      ["What should a real estate website include?", "Clear project pages with price range, floor plans, location and amenities, quick enquiry options, RERA registration details where they apply, and proof of completed work."],
      ["Can my team add new properties without a developer?", "Yes, when the site is built with an admin panel or CMS. We train your team at handover."],
      ["Can leads go straight to my CRM or WhatsApp?", "Yes. Enquiries can be sent to WhatsApp, email and most common CRMs, along with the project the person was viewing."],
      ["Do you run ads for real estate projects?", "Yes. We build the project landing page, then manage Google and Meta campaigns with enquiries tracked by project."],
    ],
    related: ["meta-ads", "google-ads", "custom-software-development"],
    work: [
      ["Lords & Co", "https://lords.company"],
      ["Elitairs", "https://elitairs.com"],
      ["Concorde Eleve", "https://concordegroup-eleve.com/"],
    ],
  },
};
