/* ==================================================================
   CONTENT CONFIGURATION — the single source of truth for the site.
   ------------------------------------------------------------------
   Everything editorial lives here: identity, contact details,
   experience, the five competency pillars, all three case studies,
   the four technology projects, the simulation overview and the
   screenshot map. app.js only renders what it finds here.

   Upgrade path for the owner:
     • identity.email / linkedin / location  → contact + footer activate
     • links.simulation                      → launch button appears
     • assets.screenshots["<project-slug>"]  → real imagery replaces
                                               the conceptual diagram slot
   ================================================================== */

window.SITE = {

  /* ---------------------------------------------------------------- */
  identity: {
    name: "T.N.",
    mark: "T",
    markAccent: "N",
    role: "Business Strategy & Operations Leader",
    tagline: "Building better businesses",
    shortRole: "Strategy & Operations",
    subBrand: "Strategy &amp; Operations<br>Executive Portfolio",
    metaDescription: "Executive portfolio of T.N. — a business strategy and operations leader connecting strategy, operational execution, commercial growth and technology-enabled transformation.",
    email: "",               /* no public address: the contact form is the only channel */
    linkedin: "",            /* add the profile URL to activate LinkedIn actions */
    location: "",            /* add city, country */
    availability: "Open to senior strategy &amp; operations leadership, fractional COO and advisory engagements.",
    heroLede: "I build the strategies, systems and operating infrastructure that help businesses improve performance, execute effectively and grow sustainably.",
    heroMeta: ["8+ years' experience", "Enterprise · Startup · Consulting", "Cross-functional by design"],
    footerBlurb: "Business strategy and operations leader. Turning strategic opportunity into measurable business outcomes through people, process, technology and cross-functional execution."
  },

  /* ---------------------------------------------------------------- */
  /* deployment — the single source of truth for public URLs           */
  /* ---------------------------------------------------------------- */
  deployment: {
    /* Public URL of this portfolio, no trailing slash. Used for the
       canonical link and social preview. Empty = local preview. */
    portfolio: "https://spicealchemy.github.io/portfolio",
    /* Public URL of the simulation, served from this same deployment.
       While empty, launch actions fall back to the overview page. */
    simulation: "https://spicealchemy.github.io/portfolio/simulation/"
  },

  /* ---------------------------------------------------------------- */
  /* contact — the form is the only inquiry channel. The endpoint is an   */
  /* opaque form ID, so no address appears in the published source.      */
  /* ---------------------------------------------------------------- */
  contact: {
    endpoint: "https://formspree.io/f/xqpqrdja"
  },

  /* ---------------------------------------------------------------- */
  nav: [
    { key: "profile",      label: "Profile",      href: "#/profile" },
    { key: "competencies", label: "Competencies", href: "#/competencies" },
    { key: "experience",   label: "Experience",   href: "#/experience" },
    { key: "work",         label: "Case Studies", href: "#/work", drop: true },
    { key: "projects",     label: "Technology",   href: "#/projects" },
    { key: "simulation",   label: "Simulation",   href: "#/simulation" }
  ],

  /* ---------------------------------------------------------------- */
  outcomes: [
    { count: 56,  prefix: "",  suffix: "%", value: "56%", label: "Year-over-year core product sales growth (division)", source: "Case Study 02 · Rounded" },
    { count: 112, prefix: "",  suffix: "%",  value: "112%", label: "Sales target attainment (division)",            source: "Case Study 02 · Rounded" },
    { count: 17,  prefix: "−", suffix: "%",  value: "−17%", label: "Direct product development expenditure", source: "Case Study 02 · Estimated" },
    { count: null, value: "4→1", label: "Ordering channels unified into one commerce system", source: "Case Study 01 · Verified scope" }
  ],

  /* ---------------------------------------------------------------- */
  experience: {
    intro: "Eight years across global enterprises, founder-led businesses and independent consulting. Each environment added a layer of judgement — organizational understanding, capability building, commercial ownership, and finally the integration of all of them.",
    stages: [
      { n: "I",   kicker: "Enterprise foundations", title: "Learning how large organizations think",
        body: "Enterprise experience established organizational understanding, stakeholder management and cross-functional execution — how complex organizations decide, align and deliver.",
        built: ["Stakeholder mapping", "Cross-functional delivery", "Enterprise decision rhythms"] },
      { n: "II",  kicker: "Organizational capability", title: "The people systems behind performance",
        body: "Talent strategy work developed deep expertise in workforce infrastructure and organizational capability — how capability, clarity and culture translate into output.",
        built: ["Workforce strategy", "Role and capability design", "Hiring process infrastructure"] },
      { n: "III", kicker: "Startup leadership", title: "Building what did not exist yet",
        body: "Startup leadership expanded responsibility into business operations, function development and executive advisory — owning whole functions rather than a single lane.",
        built: ["Operating model design", "Function build-out", "Founder advisory"] },
      { n: "IV",  kicker: "Commercial depth", title: "Where strategy meets the market",
        body: "Commercial experience strengthened understanding of B2B sales, customer acquisition and revenue generation — the discipline of turning demand into results.",
        built: ["Portfolio and pricing", "Sales motion design", "Sourcing economics"] },
      { n: "V",   kicker: "Integration", title: "All of it, at once",
        body: "Independent consulting and technology projects brought these disciplines together through business transformation and strategic execution.",
        built: ["Transformation delivery", "Financial operations", "Technology-enabled systems"] }
    ],
    organizations: [
      { org: "American Express", context: "Global financial-services enterprise",
        note: "Enterprise experience — organizational understanding, stakeholder management and cross-functional execution." },
      { org: "Google", context: "Global technology enterprise",
        note: "Enterprise environment at global scale — systems thinking and execution discipline." },
      { org: "Snap", context: "Technology & consumer platform",
        note: "Fast-moving consumer technology environment." },
      { org: "Lattice", context: "People & performance technology (SaaS)",
        note: "Adjacent to talent strategy and organizational capability work." },
      { org: "Startup & founder-led environments", context: "Operational leadership & executive advisory",
        note: "Business operations, function development and advisory to founders — see Case Studies 01–02." },
      { org: "Independent consulting", context: "Business transformation & strategic execution",
        note: "Bringing strategy, operations, finance, technology and people disciplines together." }
    ],
    note: "Environment and capability detail is drawn from the professional record."
  },

  /* ---------------------------------------------------------------- */
  pillars: [
    {
      id: "p1", num: "01", label: "Strategy & Growth",
      name: "Business Strategy",
      headline: "Turning ambition into a plan the organization can execute.",
      short: "Demand analysis, commercial targets, portfolio choices and the route from strategy to revenue.",
      desc: "Translating ambition into a plan the organization can actually execute — market and demand analysis, commercial targets, portfolio and pricing choices, and the route from strategy to revenue.",
      intersections: ["× Operations — operating models that carry the strategy", "× Finance — targets grounded in commercial economics"],
      evidence: [
        { label: "Case Study 02 — Commercial growth", href: "#/work/product-innovation" },
        { label: "Case Study 01 — Business transformation", href: "#/work/financial-operations" }
      ],
      tags: ["Demand & sales analysis", "Commercial targets", "Portfolio strategy", "Sales enablement"],
      edges: ["p1-p2", "p5-p1"]
    },
    {
      id: "p2", num: "02", label: "Operations &",
      name: "Operations & Execution",
      headline: "Designing how the business runs, then making it repeatable.",
      short: "Operating models, standardized process, financial operations and the execution discipline that carries strategy.",
      desc: "Designing how the business runs day to day — operating models, standardized processes, financial operations and controls, and the cross-functional execution that turns a strategy into repeatable, teachable performance.",
      intersections: ["× Technology — automation of manual process", "× People — training and standard adoption"],
      evidence: [
        { label: "Case Study 01 — Financial operations", href: "#/work/financial-operations" },
        { label: "Case Study 03 — Process standardization", href: "#/work/talent-transformation" }
      ],
      tags: ["Operating model design", "Process standardization", "Financial operations & controls", "Transformation delivery"],
      edges: ["p1-p2", "p2-p3"]
    },
    {
      id: "p3", num: "03", label: "Commercial",
      name: "Commercial Growth",
      headline: "Where strategy meets the market and becomes revenue.",
      short: "Product positioning, tiered portfolios, sourcing economics and an integrated sales motion.",
      desc: "Building commercial motion — product positioning, tiered portfolios, sourcing and procurement economics, customer experience and the sales execution that converts demand into revenue.",
      intersections: ["× Strategy — commercial guardrails for growth", "× Operations — controls built into workflows"],
      evidence: [
        { label: "Case Study 02 — Product & growth strategy", href: "#/work/product-innovation" },
        { label: "Campaign Studio — project", href: "#/projects/campaign-studio" }
      ],
      tags: ["Product & portfolio", "Pricing & positioning", "Strategic sourcing", "Sales motion"],
      edges: ["p2-p3", "p3-p4"]
    },
    {
      id: "p4", num: "04", label: "Organizational",
      name: "Organizational & Talent Transformation",
      headline: "Capability, role clarity and hiring treated as business systems.",
      short: "Workforce strategy, organizational design and recruitment infrastructure built to scale.",
      desc: "Building the organizational capability to sustain performance — workforce strategy, role and organizational design, team leadership, training, and recruitment infrastructure designed as an operating system rather than an administrative function.",
      intersections: ["× Technology — intelligent hiring infrastructure", "× Strategy — capability planning behind ambition"],
      evidence: [
        { label: "Case Study 03 — Enterprise & talent", href: "#/work/talent-transformation" },
        { label: "Agentic AI Recruitment OS", href: "#/projects/agentic-recruitment" }
      ],
      tags: ["Workforce strategy", "Org & role design", "Team leadership & training", "Recruitment infrastructure"],
      edges: ["p3-p4", "p4-p5"]
    },
    {
      id: "p5", num: "05", label: "Technology &",
      name: "Technology & AI Enablement",
      headline: "Systems exist to remove work, not to add it.",
      short: "Business systems, workflow automation and agentic AI applied to operational problems.",
      desc: "Applying systems thinking to remove manual work — business systems, workflow automation, data structures and agentic AI, each designed backwards from an operational problem rather than a feature list.",
      intersections: ["× Operations — systems that run the model", "× People — infrastructure that scales judgement"],
      evidence: [
        { label: "Technology projects", href: "#/projects" },
        { label: "Agentic AI Recruitment OS & TalentOS", href: "#/projects/agentic-recruitment" }
      ],
      tags: ["Business systems", "Workflow automation", "Agentic AI", "Reporting infrastructure"],
      edges: ["p4-p5", "p5-p1"]
    }
  ],

  /* ---------------------------------------------------------------- */
  caseStudies: [
    {
      slug: "financial-operations",
      num: "01",
      kicker: "Case Study 01 · Events & Consumer Experiences",
      stat: { v: "~$350K", l: "estimated annual organizational sales" },
      title: "Financial operations & business transformation",
      lede: "Serving as the primary operational management layer for a seasonal events business — centralizing four fragmented ordering channels, building automated financial reporting across seven product divisions, and standardizing fulfillment, records and sales infrastructure.",
      meta: ["Engagement — Operational leadership & transformation", "Reporting — Direct to founders", "Team — Up to 8 members"],
      tags: [{ t: "Estimated figures", cls: "est" }, { t: "Reconstructed visuals", cls: "rec" }],
      print: true,
      printTitle: "Case Study Summary 01",
      printMeta: "Reconstructed visuals · Estimated figures",
      sections: [
        {
          k: "prose", idx: "01 — Executive summary", title: "The operating layer was the problem",
          lede: "A seasonal events and consumer experiences organization with international manufacturing and supplier relationships, running four events a year — and running them on fragmented records, manual reconciliation and inconsistent procedures.",
          body: [
            "The business did not lack demand. It lacked a system of record. Order data arrived through four separate channels, financial matching happened by hand after the fact, and the knowledge required to run an event lived with individuals rather than documentation.",
            "The mandate was operational: become the management layer between the founders and execution, unify the channels, make the money visible, and leave behind procedures the team could run without me."
          ]
        },
        {
          k: "stats", idx: "02 — Business context", title: "The business environment",
          lede: "Scale context for the engagement. Sales and expenditure figures are estimates of the overall organization, provided for scale — they do not imply full P&L ownership or personally managed budget authority.",
          items: [
            { v: "~$350K", sup: "EST", l: "estimated annual organizational sales" },
            { v: "~$160K", sup: "EST", l: "estimated identified annual expenditures" },
            { v: "4", l: "seasonal events per year" },
            { v: "7", l: "product divisions reconciled during a major event" },
            { v: "≤8", l: "cross-functional team members" }
          ]
        },
        {
          k: "cards", idx: "03 — Challenge", title: "What was broken",
          ghost: true,
          items: [
            { t: "Fragmented records", d: "Customer and transaction data scattered across channels and formats." },
            { t: "Disconnected ordering", d: "Online, in-person, telephone and manual orders lived in separate worlds." },
            { t: "Manual reconciliation", d: "Financial matching done by hand, late and incompletely." },
            { t: "No financial visibility", d: "Limited line of sight into expenses, outstanding payments and obligations." },
            { t: "Inconsistent fulfillment", d: "Inventory and checkout procedures varied by person and moment." },
            { t: "Ad hoc sales process", d: "No standardized customer communication or reusable sales assets." }
          ]
        },
        {
          k: "prose", idx: "04 — Strategic assessment", title: "Where the leverage actually was",
          body: [
            "The presenting problem looked like administration. The real constraint was decision quality: the founders could not see the business clearly enough to allocate capital, price an event or judge a supplier, because no two records agreed.",
            "That reframed the work. Rather than improving each channel separately, the sequence was to consolidate the system of record first, automate the financial schedules on top of it second, and standardize the physical operation third — so that process change had a single source of truth to write back to."
          ],
          list: [
            "Consolidate before optimizing — one record, then better process.",
            "Make the money legible before making it efficient.",
            "Document every procedure so the capability stays after the engagement.",
            "Keep the founders in the decision seat; supply the evidence, not the verdict."
          ]
        },
        {
          k: "checklist", idx: "05 — Mandate", title: "Leadership scope",
          items: [
            "Reported directly to the founders; served as the primary operational management layer of the business.",
            "Held delegated authority over operational purchases, discounts, order modifications and approved initiatives.",
            "Oversaw operational execution across e-commerce, financial administration, inventory, fulfillment, customer experience and commercial infrastructure.",
            "Advised founders on business performance, expenditure visibility and growth opportunities."
          ]
        },
        {
          k: "diagram", idx: "06 — Operating model", build: "compareToggle",
          title: "Operating model transformation",
          lede: "Four ordering channels and four versions of the truth — consolidated into one system of record.",
          data: {
            beforeTitle: "Before — fragmented operating model",
            beforeSub: "Each channel fed its own record-keeping; consolidation was manual",
            pairs: [
              { from: { t: "Online orders", d: "store platform records" }, to: { t: "Isolated spreadsheet", d: "exported, merged by hand" } },
              { from: { t: "In-person orders", d: "paper forms & notes" }, to: { t: "Paper records", d: "re-keyed, error-prone" } },
              { from: { t: "Telephone orders", d: "manual entry" }, to: { t: "Processor portal", d: "balances unmatched" } },
              { from: { t: "Manually recorded orders", d: "ad hoc logs" }, to: { t: "Institutional memory", d: "visibility held by individuals" } }
            ],
            beforeNote: "Net effect — limited visibility into expenses, outstanding payments and obligations; reconciliation across seven product divisions performed manually.",
            afterTitle: "After — centralized operating model",
            afterSub: "One commerce system of record; standardized outputs",
            channels: ["Online", "In-person", "Telephone", "Manual entry"],
            hub: { t: "Unified e-commerce system", d: "consistent customer & transaction records · automated financial schedules · master fulfillment & payment-verification records" },
            outputs: [
              { t: "Financial reporting", d: "fees · overhead · discounts · revenue allocation · payouts" },
              { t: "Standardized operations", d: "inventory · packaging · labeling · checkout · training" }
            ]
          }
        },
        {
          k: "diagram", idx: "07 — Financial architecture", build: "flow3",
          title: "Financial reporting architecture",
          lede: "From raw transaction sources to division-level reporting and stakeholder payouts.",
          data: {
            title: "Automated financial reporting architecture",
            sub: "Built as automated spreadsheets covering fees, overhead, discounts, expenses, revenue allocation and payouts",
            columns: [
              { h: "Sources", items: [
                { t: "Payment processor transactions" },
                { t: "Customer order & balance records" },
                { t: "Supplier invoices", d: "international suppliers" },
                { t: "Expense, fee & discount logs" }
              ] },
              { h: "Reconciliation & schedules", items: [
                { t: "Transaction matching", d: "processor ↔ customer ↔ supplier" },
                { t: "Fee & overhead schedules" },
                { t: "Discount & expense tracking" },
                { t: "Revenue allocation", d: "across 7 product divisions" }
              ] },
              { h: "Reporting & distribution", items: [
                { t: "Divisional performance view", d: "per-event, per-division" },
                { t: "Expenditure visibility", d: "obligations & outstanding payments" },
                { t: "Stakeholder payouts", d: "calculated, documented" },
                { t: "Founder reporting", d: "performance & growth advisory" }
              ] }
            ]
          }
        },
        {
          k: "diagram", idx: "08 — Workflow", build: "steps",
          title: "Order-to-fulfillment workflow",
          lede: "The standardized path every order follows once it enters the system.",
          data: {
            title: "Standardized order-to-fulfillment workflow",
            sub: "Procedures documented and taught to the team",
            items: [
              { t: "Order intake", d: "Online, in-person, telephone or manual — all entered into one system." },
              { t: "Unified record", d: "Consistent customer and transaction record created." },
              { t: "Payment verification", d: "Checked against the master payment-verification record." },
              { t: "Inventory allocation", d: "Standardized tracking confirms stock and assignment." },
              { t: "Packaging & labeling", d: "Documented procedure applied consistently." },
              { t: "Fulfillment & handoff", d: "Logged in the master fulfillment record." },
              { t: "Records closed out", d: "Balances, revenue allocation and reporting updated." }
            ]
          }
        },
        {
          k: "diagram", idx: "09 — Organization", build: "org",
          title: "Organizational leadership structure",
          lede: "Where this role sat: the operational management layer between founders and execution.",
          data: {
            title: "Leadership structure during engagement",
            sub: "Direct reporting line to founders; advisory relationship upward",
            top: { t: "Founders", d: "strategy · ownership · approvals" },
            lead: { t: "Operational leadership — this role", d: "delegated authority · primary management layer" },
            branches: [
              { t: "E-commerce", d: "orders · records" },
              { t: "Finance & reconciliation", d: "reporting · payouts" },
              { t: "Inventory & fulfillment", d: "procedures · records" },
              { t: "Customer experience", d: "communication · FAQs" },
              { t: "Commercial infrastructure", d: "sales enablement" }
            ],
            note: "Cross-functional leadership of up to eight team members, trained on standardized operational processes."
          }
        },
        {
          k: "diagram", idx: "10 — Systems", build: "hub",
          title: "Centralized business systems",
          lede: "One platform holding what used to live in seven different places.",
          data: {
            title: "Centralized business systems map",
            sub: "The unified platform and the records it consolidated",
            hub: { t: "Unified e-commerce platform", d: "ONE CUSTOMER & TRANSACTION RECORD" },
            nodes: ["Orders & checkout", "Customer records", "Transaction ledger", "Payment verification", "Supplier invoices", "Inventory & fulfillment", "Sales enablement library"]
          }
        },
        {
          k: "numbered", idx: "11 — Approach", title: "Executive summary of initiatives",
          groups: [
            { gk: "Theme A", h: "Systems unification", items: [
              "Centralized online, in-person, telephone and manually recorded orders within a unified e-commerce system.",
              "Established consistent customer and transaction records across the business."
            ] },
            { gk: "Theme B", h: "Financial infrastructure", items: [
              "Developed automated financial spreadsheets covering fees, overhead, discounts, expenses, revenue allocation and stakeholder payouts.",
              "Reconciled payment processor transactions, customer balances and supplier invoices."
            ] },
            { gk: "Theme C", h: "Operational standardization", items: [
              "Developed standardized inventory tracking, packaging, labeling and checkout procedures.",
              "Established master fulfillment and payment-verification records.",
              "Trained team members on standardized operational processes."
            ] },
            { gk: "Theme D", h: "Commercial enablement & advisory", items: [
              "Introduced email marketing, reusable sales scripts, customer FAQs and sales enablement documentation.",
              "Advocated for stronger customer experience and strategic supplier relationships; advised founders on expenditure visibility, resource optimization and business improvement."
            ] }
          ]
        },
        {
          k: "checklist", idx: "12 — Value", title: "Business value",
          items: [
            "Improved operational and financial visibility across the organization.",
            "Centralized fragmented business information into unified systems and records.",
            "Established more consistent fulfillment and checkout processes.",
            "Improved customer transaction management end to end.",
            "Created reusable operational infrastructure and sales enablement resources.",
            "Reduced dependence on fragmented manual processes."
          ],
          note: { tone: "warn", text: "Diagrams are reconstructed visualizations rather than original company records. Sales and expenditure figures are organizational estimates; absolute values and supplier pricing remain confidential." }
        },
        { k: "evidence", idx: "13 — Competencies", title: "Executive competencies demonstrated", pillars: ["p2", "p5", "p1", "p3"] }
      ]
    },

    {
      slug: "product-innovation",
      num: "02",
      kicker: "Case Study 02 · Events & Consumer Experiences",
      stat: { v: "112%", l: "of sales target attained — rounded" },
      title: "Commercial growth & product strategy",
      lede: "Leading a four-person internal seasonal product division, I turned a successful debut collection into a stronger growth opportunity: a more ambitious sales goal, customer-led product design, accessible add-ons, a coordinated marketing strategy and vendor optimization.",
      meta: ["Engagement — Product division leadership & growth strategy", "Objective — Sales, differentiation, participation, cost"],
      tags: [{ t: "Reported and estimated outcomes", cls: "est" }, { t: "Percentage-based only", cls: "rec" }],
      print: true,
      printTitle: "Case Study Summary 02",
      printMeta: "Percentage-based comparisons · Estimated outcomes",
      sections: [
        {
          k: "prose", idx: "01 — Executive summary", title: "From a successful launch to a growth strategy",
          lede: "The first seasonal collection exceeded its initial goal, with additional interest once customers saw the product. We set out to build on that demand without assuming it would repeat automatically.",
          body: [
            "I challenged my three colleagues to aim higher in the second season and built the sales and marketing plans. I focused on the parent making the purchase and the child using the product, iterating prototypes to create an offer they would both value.",
            "Two accessible add-ons made participation easier for families while retaining the existing higher-priced options. Demand for the new items accelerated so quickly that I capped their availability to encourage sell-through across the wider product mix. We were the first division to sell out our seasonal collection and had further interest we could not fulfill."
          ]
        },
        {
          k: "numbered", idx: "02 — Strategic approach", title: "Strategy as a sequence",
          groups: [
            { gk: "Insight & ambition", h: "Ground the target in demand", items: [
              "Analyzed historical sales and customer demand patterns.",
              "Set a second-season target approximately 40% above the previous season’s actual core product sales, after challenging the team to aim higher."
            ] },
            { gk: "Portfolio", h: "Design a tiered offering", items: [
              "Developed a seasonal product collection and complementary offerings aligned with buyer needs, end-user preferences and affordability.",
              "Introduced two affordable add-ons, available only with purchase of the core product, alongside existing higher-priced options.",
              "Iterated the core product prototypes and design around the purchasing parent and the child's preferences."
            ] },
            { gk: "Economics", h: "Optimize the cost base", items: [
              "Introduced a new vendor, compared competitive pricing and negotiated contracts to lower overhead.",
              "Leveraged selective in-house production and existing resources."
            ] },
            { gk: "Execution", h: "Build the sales motion", items: [
              "Developed integrated marketing, customer education and sales strategies.",
              "Led a four-person division team, aligned responsibilities and managed inventory availability as demand accelerated.",
              "Established reusable sales scripts and customer engagement processes."
            ] }
          ]
        },
        {
          k: "charts", idx: "03 — Performance", title: "Performance against plan",
          lede: "Indexed, percentage-based comparisons only — no absolute prototype expenditures or confidential supplier pricing are disclosed.",
          charts: [
            {
              kind: "bars", title: "Year-over-year core product sales volume",
              sub: "Indexed — prior season = 100 · comparable core product units; add-ons excluded",
              bars: [{ v: "index 100", h: 64 }, { v: "index 156", h: 100, cls: "blue" }],
              labels: ["Year 01 — actual", "Year 02 — actual"],
              delta: "Approximately 56% year-over-year core product sales volume growth"
            },
            {
              kind: "track", title: "Sales target vs. actual",
              sub: "Scale indexed to plan = 100 · attainment 112%",
              mark: { left: "83.3%", label: "Plan = 100" },
              fill: { w: "93.3%", label: "Actual — 112%" },
              scale: ["0", "60", "100", "120"],
              delta: "112% of sales target attained (rounded)"
            },
            {
              kind: "bars", title: "Direct product development expenditure",
              sub: "Indexed — pre-initiative = 100 · direct costs only",
              small: true,
              bars: [{ v: "index 100", h: 100 }, { v: "index ~83", h: 83, cls: "blue" }],
              labels: ["Before", "After"],
              delta: "~17% reduction in direct product development expenditure (est.)"
            },
            {
              kind: "range", title: "Selected material acquisition costs",
              sub: "Indexed range across sourced materials · wholesale & strategic sourcing",
              rows: [
                { label: "Before — index 100", left: 0, width: 100, cls: "" },
                { label: "After — index 5–49", left: 5, width: 44, cls: "hatch" }
              ],
              delta: "−51% to −95% across selected materials (est.)"
            }
          ],
          milestones: [
            { v: "+40%", d: "higher second-season sales target relative to the prior season's actual core product sales." },
            { v: "1st", d: "First internal division to sell out its collection that season; further demand was constrained by stock availability." },
            { v: "2 / 2", d: "both new entry-price add-ons sold out first; availability was capped to support the wider product mix." }
          ],
          note: { tone: "warn", text: "Growth, target uplift and attainment are rounded, user-reported division-level core product unit metrics; cost figures remain historical estimates. No revenue or margin growth is claimed. Absolute unit counts, expenditures and supplier pricing remain confidential." }
        },
        {
          k: "diagram", idx: "04 — Portfolio", build: "tier",
          title: "Product expansion strategy",
          lede: "A core seasonal collection, two new accessible add-ons and existing higher-priced options. Add-ons required the core purchase.",
          data: {
            title: "Portfolio aligned to preferences & price points",
            sub: "Illustrative positioning — not to scale",
            rows: [
              { tl: "PREMIUM<br>ADD-ONS", t: "Existing higher-priced add-ons", chip: "Existing options", cls: "core" },
              { tl: "CORE<br>TIER", t: "Core product — premium materials & design", chip: "Enhanced", cls: "core" },
              { tl: "ACCESSIBLE<br>ADD-ONS", t: "Two new entry-price add-ons", chip: "Sold out first", cls: "new" }
            ]
          }
        },
        {
          k: "diagram", idx: "05 — Framework", build: "steps",
          title: "Commercial growth framework",
          lede: "The strategy as a system — each stage feeding the next, results looping back into insight.",
          data: {
            title: "Growth strategy framework",
            sub: "From demand analysis to a repeatable commercial motion",
            items: [
              { t: "Insight", d: "Historical sales & customer demand analysis." },
              { t: "Ambition", d: "A stretch target approximately 40% above prior-season actual core product volume." },
              { t: "Offer", d: "Iterative core product design · two accessible add-ons · existing higher-priced options." },
              { t: "Economics", d: "New vendor · competitive sourcing · contract negotiation." },
              { t: "Execution", d: "Integrated marketing, education, scripts & role alignment." },
              { t: "Results", d: "Core-unit growth, target attainment, first collection to sell out and inventory-constrained demand." }
            ]
          }
        },
        {
          k: "diagram", idx: "06 — Execution", build: "steps",
          title: "Marketing & sales execution",
          lede: "How the strategy reached customers — integrated, scripted, reusable.",
          data: {
            title: "Integrated marketing & sales execution workflow",
            sub: "Responsibilities assigned by team-member strengths",
            items: [
              { t: "Customer education", d: "Product story, differentiation and tier logic made legible." },
              { t: "Email marketing", d: "Structured campaigns driving participation." },
              { t: "Sales scripts", d: "Reusable, consistent engagement across the team." },
              { t: "Engagement process", d: "Standardized customer journey from inquiry to order." },
              { t: "Conversion", d: "Orders captured in the unified commerce system." },
              { t: "Feedback loop", d: "Demand signals refine the next cycle's targets & offer." }
            ]
          }
        },
        {
          k: "checklist", idx: "07 — Value", title: "Business value",
          items: [
            "Grew sales volume against a deliberately raised internal target.",
            "Exceeded the planned sales target for the division.",
            "Widened the addressable customer base through a three-tier portfolio.",
            "Reduced direct product development expenditure while improving the core product.",
            "Created reusable commercial assets — scripts, education, engagement process — that outlasted the cycle."
          ]
        },
        { k: "evidence", idx: "08 — Competencies", title: "Executive competencies demonstrated", pillars: ["p1", "p3", "p2"] }
      ]
    },

    {
      slug: "talent-transformation",
      num: "03",
      kicker: "Case Study 03 · Enterprise & Talent",
      stat: { v: "6", l: "blocks in the transformation framework" },
      title: "Enterprise & talent transformation",
      lede: "How fragmented hiring becomes intelligent recruitment infrastructure — a professional methodology, standardized into an operating model, then expressed as an agentic system with human decision rights intact.",
      meta: ["Domain — Talent acquisition & organizational capability", "Method — Operating-model design", "Output — Recruitment infrastructure"],
      tags: [{ t: "Reconstructed framework", cls: "rec" }, { t: "Independent build", cls: "ind" }],
      print: true,
      printTitle: "Case Study Summary 03",
      printMeta: "Reconstructed framework · Conceptual architecture",
      sections: [
        {
          k: "prose", idx: "01 — Executive summary", title: "Recruitment run as an operation, not an activity",
          lede: "Hiring fails in predictable ways: vague requirements, uneven search, unstructured interviews, and decisions made on impression rather than evidence. None of these are effort problems. They are operating-model problems.",
          body: [
            "This case study documents the progression from that diagnosis to a designed system. It starts with the operational inefficiencies of fragmented hiring, moves through requirements calibration and process standardization, and ends with a scalable recruitment infrastructure — one that later informed the Agentic AI Recruitment Operating System and TalentOS.",
            "The distinction matters and is stated plainly: the professional methodology described here is historical practice. The technology described at the end was designed subsequently, as an independent build. The applications were not deployed during the engagements that produced the methodology."
          ]
        },
        {
          k: "prose", idx: "02 — Context", title: "The business context and the real constraint",
          body: [
            "Organizations rarely lack candidates. They lack a repeatable way to decide who to look for, how to find them, how to compare them, and how to move them through a process without losing momentum. The cost shows up as time-to-fill, hiring-manager rework, mis-hires and an inability to explain why a decision was made.",
            "The constraint is structural: hiring is typically managed as a series of individual conversations rather than as a pipeline with defined inputs, stages, evidence and decision rights. Every requisition restarts from zero."
          ],
          list: [
            "Requirements are verbal, ambiguous and change mid-process.",
            "Sourcing depends on individual skill and ad-hoc search rather than a defined method.",
            "Screening produces narrative impressions, not comparable evidence.",
            "Debriefs happen without a shared rubric, so decisions cannot be audited.",
            "Nothing accumulates: the next requisition inherits no assets from the last."
          ]
        },
        {
          k: "diagram", idx: "03 — Operating model", build: "compare",
          title: "Recruitment operating model",
          lede: "The same ten activities, run two different ways. The difference is not effort — it is whether the process produces reusable evidence.",
          data: {
            before: {
              title: "Fragmented recruitment workflow",
              sub: "Individual conversations, no shared record",
              items: [
                { t: "Verbal intake", d: "Requirements re-explained per requisition" },
                { t: "Ad-hoc search", d: "Different strings and channels each time" },
                { t: "Resume skim", d: "Impression-led shortlisting" },
                { t: "Unstructured screens", d: "Different questions, incomparable answers" },
                { t: "Debrief by memory", d: "No rubric, no audit trail" },
                { t: "Process restarts", d: "No assets carry forward" }
              ]
            },
            after: {
              title: "Structured, AI-enabled operating model",
              sub: "One pipeline, one record, defined decision rights",
              items: [
                { t: "Calibrated intake", d: "Requirements, scorecard and success criteria agreed" },
                { t: "Developed search", d: "Boolean strings and market maps built from the profile" },
                { t: "Evidence-based screening", d: "Structured questions scored against the scorecard" },
                { t: "AI-assisted analysis", d: "Strengths and gaps summarized against requirements" },
                { t: "Structured debrief", d: "Comparable evidence, documented recommendation" },
                { t: "Institutional memory", d: "Talent pool, assets and learnings persist" }
              ]
            }
          }
        },
        {
          k: "blocks6", idx: "04 — Framework", title: "The six-block transformation framework",
          lede: "Each block is a stage of the transformation, not a department. The output of one is the input to the next.",
          items: [
            { n: "01", t: "Operational Diagnosis", d: "Establish where hiring actually breaks: cycle time, rework, drop-off, decision quality and the absence of shared records.",
              pts: ["Process and stakeholder mapping", "Pipeline bottleneck analysis", "Evidence gaps identified"] },
            { n: "02", t: "Requirements & Process Standardization", d: "Convert verbal briefs into calibrated requirements, a scorecard and a defined sequence every requisition follows.",
              pts: ["Hiring-manager intake calibration", "Ideal candidate profile", "Standardized stage definitions"] },
            { n: "03", t: "AI-Assisted Research & Sourcing", d: "Build the market view before the search: talent pools, Boolean strategy and targeted outreach grounded in the profile.",
              pts: ["Boolean search development", "Talent market research", "Targeted outreach sequences"] },
            { n: "04", t: "Structured Candidate Evaluation", d: "Replace impression with comparable evidence — standardized screens, scored dimensions and documented gaps.",
              pts: ["Standardized screening interviews", "AI-assisted strength & gap analysis", "Evidence captured per dimension"] },
            { n: "05", t: "Intelligent Workflow Architecture", d: "Design the operating layer: stage progression, hand-offs, follow-up cadence, debrief structure and offer management.",
              pts: ["Pipeline stage model", "Follow-up & cadence rules", "Debrief and decision records"] },
            { n: "06", t: "Scalable Recruitment Infrastructure", d: "Make it survive volume and turnover: persistent records, reusable assets and a system that compounds rather than restarts.",
              pts: ["Persistent candidate records", "Reusable search & outreach assets", "Pipeline progression at scale"] }
          ]
        },
        {
          k: "diagram", idx: "05 — Methodology", build: "steps",
          title: "The professional methodology",
          lede: "Ten activities, executed in sequence. This is the practice the operating model standardizes.",
          data: {
            title: "End-to-end recruitment methodology",
            sub: "Each stage produces an artifact the next stage depends on",
            items: [
              { t: "Intake & calibration", d: "Requirements, constraints and success criteria agreed with the hiring manager." },
              { t: "Ideal candidate profile", d: "Must-have, differentiating and disqualifying dimensions defined." },
              { t: "Boolean search development", d: "Search strings derived from the profile, not from habit." },
              { t: "Talent market research", d: "Where the capability actually sits, and what it costs." },
              { t: "Pipeline evaluation", d: "Candidate pool assessed against the profile before outreach." },
              { t: "Targeted outreach", d: "Personalized approach referencing the specific opportunity." },
              { t: "Standardized screening", d: "Same dimensions, same questions, comparable answers." },
              { t: "AI-assisted analysis", d: "Strengths and gaps summarized against the scorecard." },
              { t: "Structured debrief", d: "Evidence presented, gaps named, recommendation recorded." },
              { t: "Progression & offer", d: "Interview stages, feedback loops and offer management." }
            ]
          }
        },
        {
          k: "prose", idx: "06 — Operating model", title: "The operating model this produces",
          body: [
            "Standardization is what makes the system legible. Once every requisition runs the same stages against the same scorecard, three things become possible: candidates can be compared on evidence, hiring managers can be advised rather than merely served, and the process can be measured without inventing metrics.",
            "It also creates the precondition for automation. A process cannot be delegated to software until its inputs, decision points and outputs are explicit. The methodology above is that specification."
          ],
          list: [
            "Inputs: calibrated requirements, a scorecard, a defined search strategy.",
            "Stages: intake, sourcing, screening, debrief, progression, offer.",
            "Evidence: structured answers, scored dimensions, documented gaps.",
            "Decision rights: hiring manager owns the decision; the process supplies the evidence.",
            "Outputs: a persistent candidate record and a reusable asset library."
          ]
        },
        {
          k: "diagram", idx: "07 — Technology", build: "layers",
          title: "Intelligent recruitment infrastructure",
          lede: "The same operating model, expressed as layers — with human judgement retained at every decision point.",
          data: {
            title: "Recruitment infrastructure layers",
            sub: "Designed after the methodology, as an independent build",
            layers: [
              { layer: "Decision", items: ["Hiring manager", "Human approval gates", "Offer authority"] },
              { layer: "Agentic", items: ["Intake", "Calibration", "Search", "Screening", "Debrief"] },
              { layer: "Records", items: ["Candidate record", "Scorecards", "Pipeline state", "Audit trail"] },
              { layer: "Knowledge", items: ["Role profiles", "Search assets", "Market maps", "Rubrics"] }
            ],
            note: "Agentic AI Recruitment Operating System · TalentOS — independent build, documented in the Technology section."
          },
          cta: { label: "Explore the architecture", href: "#/projects/agentic-recruitment" }
        },
        {
          k: "prose", idx: "08 — Distinction", title: "Historical practice, subsequent technology",
          body: [
            "The recruitment methodology and operating model in this case study are professional work. The Agentic AI Recruitment Operating System and TalentOS are independent technology projects built afterwards to encode that methodology.",
            "These are designed systems, documented as architectures rather than shipped products, and built outside client engagements."
          ]
        },
        {
          k: "checklist", idx: "09 — Value", title: "Business value",
          items: [
            "Requirements become explicit and comparable instead of verbal and variable.",
            "Sourcing stops depending on individual habit and becomes a defined method.",
            "Screening produces evidence against a scorecard rather than narrative impression.",
            "Debriefs become auditable: the decision and its reasoning are recorded.",
            "Assets accumulate across requisitions — the process stops restarting from zero.",
            "The operating model becomes automatable, because its inputs and decision points are explicit."
          ],
          note: { tone: "warn", text: "Reconstructed from professional talent-acquisition practice. Employer-specific records, dates, volumes and outcomes are not reproduced." }
        },
        { k: "evidence", idx: "10 — Competencies", title: "Executive competencies demonstrated", pillars: ["p4", "p2", "p5"] }
      ]
    }
  ],

  /* ---------------------------------------------------------------- */
  projects: [
    {
      slug: "agentic-recruitment",
      letter: "A",
      name: "Agentic AI Recruitment Operating System & TalentOS",
      shortName: "Agentic Recruitment OS",
      tagline: "Intelligent recruitment infrastructure — ten specialised agents operating on one shared candidate record, with human decision rights at every gate.",
      status: { label: "In development", cls: "est" },
      headline: "An operating model, encoded.",
      problem: "Recruitment is managed as a sequence of individual conversations rather than a pipeline with defined inputs, evidence and decision rights. Requirements are verbal, sourcing depends on individual habit, screening produces narrative rather than comparable evidence, and nothing accumulates between requisitions.",
      rationale: "The methodology in Case Study 03 already defines the stages, artifacts and decision points. That makes it a specification: if a process can be described as inputs, stages, evidence and outputs, it can be partly delegated to software — provided human judgement stays where it belongs.",
      overview: "Two complementary implementations of the same operating model. The Agentic AI Recruitment Operating System is the workflow layer: ten specialised agents that each own one stage, reading from and writing to a shared candidate record. TalentOS is the infrastructure layer: persistent records, candidate management and pipeline progression that survive volume, turnover and time.",
      arch: [
        { layer: "Decision", items: ["Hiring manager", "Approval gates", "Offer authority", "Audit trail"] },
        { layer: "Agents", items: ["Intake → Calibration", "Search → Pool → Ranking", "Outreach → Follow-up", "Screening → Debrief → Offer"] },
        { layer: "Knowledge", items: ["Role profiles", "Scorecards", "Search assets", "Market maps", "Rubrics"] },
        { layer: "Records", items: ["Candidate record", "Pipeline state", "Evidence log", "Stage history"] }
      ],
      diagram: "agents",
      agents: [
        { id: "a1", n: "01", name: "Intake", role: "Captures the requisition and the hiring manager's actual constraint — the problem behind the role, not only the job description.", output: "Structured brief", gate: true, reads: "Hiring manager input", writes: "Requisition record" },
        { id: "a2", n: "02", name: "Calibration", role: "Converts the brief into an ideal candidate profile: must-have, differentiating and disqualifying dimensions, plus success criteria for the first year.", output: "Ideal candidate profile", gate: true, reads: "Structured brief", writes: "Scorecard" },
        { id: "a3", n: "03", name: "Search String", role: "Derives Boolean and platform-specific search strings from the profile, rather than from habit or a previous requisition.", output: "Search strategy", gate: false, reads: "Profile & scorecard", writes: "Search asset library" },
        { id: "a4", n: "04", name: "Talent Pool", role: "Builds and maintains the market map — where the capability sits, at what seniority, and which pools are worth approaching.", output: "Talent market map", gate: false, reads: "Search strategy", writes: "Candidate pool" },
        { id: "a5", n: "05", name: "Ranking", role: "Orders the pool against the scorecard, with the reasoning exposed so a human can disagree with it.", output: "Ranked pool", gate: true, reads: "Candidate pool & scorecard", writes: "Shortlist" },
        { id: "a6", n: "06", name: "Outreach", role: "Composes targeted, role-specific approaches and tracks response state per candidate.", output: "Outreach sequences", gate: true, reads: "Shortlist", writes: "Engagement state" },
        { id: "a7", n: "07", name: "Follow-Up", role: "Runs the cadence — reminders, re-engagement, and the discipline that stops pipelines dying silently.", output: "Cadence & reminders", gate: false, reads: "Engagement state", writes: "Activity log" },
        { id: "a8", n: "08", name: "Screening", role: "Runs the standardized screen: the same dimensions and questions for every candidate, so answers are comparable.", output: "Scored screen", gate: false, reads: "Scorecard", writes: "Evidence log" },
        { id: "a9", n: "09", name: "Debrief", role: "Summarizes strengths and gaps against the scorecard and assembles the evidence pack for the hiring manager's decision.", output: "Debrief pack", gate: true, reads: "Evidence log", writes: "Decision record" },
        { id: "a10", n: "10", name: "Offer", role: "Manages progression, feedback loops and offer logistics — without owning the offer decision.", output: "Offer workflow", gate: true, reads: "Decision record", writes: "Outcome & close-out" }
      ],
      capabilities: [
        "Ten specialised agent functions, each owning one stage of the pipeline",
        "Shared candidate record — every agent reads and writes the same source of truth",
        "Human approval gates at intake, calibration, shortlist, outreach and offer",
        "Evidence captured per scorecard dimension, not as free-text impression",
        "Reusable assets: search strings, role profiles, rubrics and outreach patterns",
        "Pipeline state that persists across requisitions and time"
      ],
      workflow: [
        { t: "Requisition opens", d: "Intake captures the brief; calibration converts it into a profile and scorecard." },
        { t: "Market is mapped", d: "Search String and Talent Pool build the strategy and the pool before outreach begins." },
        { t: "Human reviews the shortlist", d: "Ranking proposes an order with exposed reasoning; the hiring manager confirms or overrides." },
        { t: "Candidates are engaged", d: "Outreach and Follow-Up run the cadence and keep pipeline state current." },
        { t: "Evidence is produced", d: "Screening scores each dimension; Debrief assembles the pack." },
        { t: "Decision and close", d: "Hiring manager decides; Offer runs progression and logistics." }
      ],
      value: [
        "Requirements become explicit and comparable instead of verbal and variable.",
        "Sourcing stops depending on individual habit and becomes a defined, reusable method.",
        "Screening produces evidence against a scorecard rather than narrative impression.",
        "Every stage leaves a record, so decisions can be reviewed and explained.",
        "Institutional memory accumulates instead of resetting with each requisition."
      ],
      implementation: "Architecture and operating model defined; implementation in progress.",
      pillars: ["p4", "p5", "p2"]
    },

    {
      slug: "careeros",
      letter: "C",
      name: "CareerOS",
      shortName: "CareerOS",
      tagline: "Career intelligence, professional calibration, opportunity discovery and application strategy — a personal operating system for career decisions.",
      status: { label: "In development", cls: "est" },
      headline: "Treat a career like a business.",
      problem: "Career decisions are usually made with scattered information: achievements live in old documents, market signals go unread, and opportunity pipelines are managed in spreadsheets — or not at all. The problem is not motivation; it is the absence of an operating system for one's own career.",
      rationale: "Every discipline in this portfolio runs on a cadence, a record and a pipeline. Careers are the one area where professionals rarely apply any of the three. The same operating-model thinking used for a business applies directly to managing professional capital.",
      overview: "A single workspace that treats a career like a business: continuous capture of professional signals, periodic calibration against the market, and a structured pipeline that runs from opportunity discovery to application strategy.",
      arch: [
        { layer: "Experience", items: ["Career dashboard", "Calibration workspace", "Opportunity pipeline", "Document library"] },
        { layer: "Logic", items: ["Signal & achievement model", "Calibration engine", "Pipeline workflows"] },
        { layer: "Data", items: ["Personal career record", "Role & market references", "Document store"] }
      ],
      capabilities: [
        "Career signal & achievement log",
        "Periodic professional calibration reviews",
        "Opportunity discovery workspace",
        "Application strategy planner",
        "Narrative & document library",
        "Milestone tracking"
      ],
      workflow: [
        { t: "Capture", d: "Achievements, scope and evidence are recorded as they happen, not reconstructed later." },
        { t: "Calibrate", d: "The record is reviewed against current market expectations and target roles." },
        { t: "Discover", d: "Opportunities are surfaced and assessed against the calibrated profile." },
        { t: "Pursue", d: "A pipeline tracks each opportunity from interest through application to outcome." },
        { t: "Reuse", d: "Narratives and materials are composed once and adapted, not rebuilt per application." }
      ],
      value: [
        "Turns career management from reactive to systematic.",
        "Reduces preparation effort per opportunity.",
        "Builds a reusable, evidence-based professional narrative.",
        "Keeps a private record of scope and outcomes that a CV cannot hold."
      ],
      implementation: "Design and build in progress.",
      pillars: ["p1", "p5", "p4"]
    },

    {
      slug: "campaign-studio",
      letter: "C",
      name: "Campaign Studio",
      shortName: "Campaign Studio",
      tagline: "Marketing intelligence, campaign production, content generation and marketing workflow automation — a production line for marketing.",
      status: { label: "In development", cls: "est" },
      headline: "A production line for marketing.",
      problem: "Marketing in small organizations runs on improvisation: briefs live in chat threads, content is rebuilt from scratch every time, and nobody can see what is in flight. The result is inconsistent output and hours lost to coordination.",
      rationale: "Marketing is a repeatable production process with a small number of inputs and a large number of outputs. Treating it as a line — intelligence, brief, production, approval, distribution — replaces reinvention with reuse.",
      overview: "Intelligence feeds briefs, briefs feed structured content generation, and generation feeds a workflow with approvals and a reusable asset library.",
      arch: [
        { layer: "Experience", items: ["Campaign workspace", "Content studio", "Approval queue"] },
        { layer: "Logic", items: ["Brief & message framework", "Content generation engine", "Workflow automation"] },
        { layer: "Data", items: ["Asset library", "Campaign records", "Channel references"] }
      ],
      capabilities: [
        "Marketing intelligence briefs",
        "Campaign production workspace",
        "Structured content generation",
        "Asset & template library",
        "Approval workflow automation",
        "Post-campaign performance review"
      ],
      workflow: [
        { t: "Intelligence", d: "Market, audience and message research is captured as a structured brief." },
        { t: "Brief", d: "The brief defines the objective, the audience, the message and the channel plan." },
        { t: "Produce", d: "Structured generation assembles channel-ready drafts from reusable components." },
        { t: "Approve", d: "A review queue keeps state visible and prevents work stalling in threads." },
        { t: "Distribute", d: "Assets move to channel with their campaign record attached." },
        { t: "Review", d: "Performance feeds back into the next brief." }
      ],
      value: [
        "Cuts production time per campaign through reuse.",
        "Creates consistency across channels and cycles.",
        "Makes marketing work visible and manageable.",
        "Separates the strategic brief from the production task."
      ],
      implementation: "Design and build in progress.",
      pillars: ["p3", "p5", "p2"]
    },

    {
      slug: "growth-os",
      letter: "G",
      name: "Growth OS",
      shortName: "Growth OS",
      tagline: "Business operations, growth management, customer relationships and operational infrastructure — the operating layer for a growing business.",
      status: { label: "In development", cls: "est" },
      headline: "The operating layer, in one place.",
      problem: "Growing businesses stitch together CRM, tasks, metrics and documents across disconnected tools. The operating layer — the thing leaders actually need to run the business — is nowhere.",
      rationale: "The operating model that a consultant builds on a whiteboard should exist in software the business runs on. Growth OS is that translation: customers, metrics, cadence and recurring work in one backbone.",
      overview: "One operational backbone: customer relationships, growth metrics and running work in a single system with a deliberate operating cadence, mirroring the operating-model approach used in client engagements.",
      arch: [
        { layer: "Experience", items: ["Operations dashboard", "Customer workspace", "Cadence & plays"] },
        { layer: "Logic", items: ["Growth management engine", "Workflow automation", "Cadence scheduler"] },
        { layer: "Data", items: ["Customer records", "Operational records", "Metrics store"] }
      ],
      capabilities: [
        "Customer relationship management",
        "Growth metrics & visibility",
        "Operating cadence management",
        "Repeatable process automation",
        "Centralized business records"
      ],
      workflow: [
        { t: "Record", d: "Customers, opportunities and commitments live in one place." },
        { t: "Measure", d: "Growth metrics are visible without a manual reporting exercise." },
        { t: "Cadence", d: "Weekly, monthly and quarterly operating rhythms are scheduled, not remembered." },
        { t: "Execute", d: "Recurring plays run as repeatable process rather than improvisation." },
        { t: "Review", d: "The operating review reads from the same records the work writes to." }
      ],
      value: [
        "Gives leadership a single operational view.",
        "Removes manual coordination overhead.",
        "Scales process without adding headcount.",
        "Makes the operating cadence a system rather than a habit."
      ],
      implementation: "Design and build in progress.",
      pillars: ["p2", "p1", "p5"]
    }
  ],

  /* ---------------------------------------------------------------- */
  simulation: {
    kicker: "Independent Strategy Simulation",
    title: "$10M executive operating strategy &amp; transformation simulation",
    lede: "An independently developed simulation: a complete operating strategy and business transformation plan for a hypothetical $10M organization — demonstrating how strategy, operating models, financial architecture and transformation roadmaps are built as one coherent system.",
    tags: [{ t: "Hypothetical scenario", cls: "sim" }],
    distinction: "A fictional $10M company, modelled end to end — strategy, financial baseline, capital allocation and a sequenced transformation plan. An independent demonstration of method, not a client engagement.",
    modules: [
      { n: "01", t: "Business Context & Executive Challenge",
        d: "The simulated organization is introduced as a business with real constraints: a defined market position, a cost structure under pressure, and a leadership team that must decide where to compete before deciding where to invest.",
        pts: ["Market and competitive position", "Operating constraints", "The executive question"] },
      { n: "02", t: "Financial Baseline & Operating Model",
        d: "A baseline is established before any decision is modelled — revenue architecture, cost drivers, margin structure and the operating model that produces them, so that every later scenario is measured against something explicit.",
        pts: ["Revenue & cost architecture", "Margin structure", "Baseline operating model"] },
      { n: "03", t: "Strategic Scenario Analysis",
        d: "Alternative strategies are modelled as competing allocations of the same limited capital, not as separate business cases. The analysis is about trade-offs: what each scenario buys, what it costs and what it forecloses.",
        pts: ["Scenario construction", "Trade-off analysis", "Risk & sensitivity"] },
      { n: "04", t: "Resource Allocation & Budget Decisions",
        d: "Capital, headcount and management attention are allocated across the chosen strategy, with the sequencing and the explicit non-investments that make an allocation decision real.",
        pts: ["Budget allocation", "Headcount & capability", "Explicit trade-offs"] },
      { n: "05", t: "Transformation Roadmap & Execution",
        d: "The strategy becomes a sequenced programme: initiatives, dependencies, owners, decision gates and the change management required to make an operating model stick.",
        pts: ["Initiative sequencing", "Dependencies & gates", "Change management"] },
      { n: "06", t: "Performance Measurement & Executive Decision-Making",
        d: "A measurement architecture closes the loop — leading and lagging indicators, review cadence and the decision rules that determine when to accelerate, adjust or stop.",
        pts: ["KPI architecture", "Review cadence", "Decision rules"] }
    ],
    note: "All financial figures, scenarios and outcomes inside the simulation are illustrative.",
    home: {
      eyebrow: "04 — Simulation",
      title: "The $10M executive operating strategy &amp; transformation simulation",
      lede: "A fictional $10M company, a constrained balance sheet and a leadership team that has to choose. The simulation works through strategy, financial analysis, resource allocation and a sequenced transformation — showing the judgement behind each decision.",
      points: ["Strategic judgement", "Financial analysis", "Resource allocation", "Operating transformation"],
      cta: "Explore the simulation",
      brief: [
        { k: "Scenario",   v: "$10M operating company" },
        { k: "Disciplines", v: "Strategy · Finance · Operations · People" },
        { k: "Structure",  v: "Six sequential executive modules" },
        { k: "Format",     v: "Interactive · independent build" }
      ]
    },
    cta: { label: "Launch the interactive simulation", note: "Opens the standalone simulation application, with a link back to this portfolio." }
  },

  /* ---------------------------------------------------------------- */
  assets: {
    screenshots: {
      /* "agentic-recruitment": [ { src: "assets/img/recruiting-01.png", alt: "Pipeline view", caption: "Candidate pipeline" } ], */
      "agentic-recruitment": [],
      "careeros": [],
      "campaign-studio": [],
      "growth-os": []
    }
  }
};
