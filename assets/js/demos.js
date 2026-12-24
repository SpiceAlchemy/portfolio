/* ==================================================================
   SOLUTION DEMONSTRATIONS MODULE
   ------------------------------------------------------------------
   Five interactive solution demonstrations reconstructing real
   workflows, frameworks and solutions from the original
   presentations, organized into four disciplines alongside the
   three real case studies of the engagement record.

   Framing policy:
   • Section I presents real case studies — actual professional work.
   • The five demonstrations are interactive experiences of real,
     designed workflows — not fiction and not client engagements.
   • Illustrative company names, sample records and figures are
     disclosed locally, only where they appear.

   Integration: extends the existing hash router (#/demos, #/demos/<slug>),
   injects a Demonstrations nav entry and a home-page band. config.js,
   app.js and styles.css are untouched. If the original PDFs are later
   added under assets/presentations/<slug>.pdf, a download action
   activates automatically (HEAD check); the deck works without them.
   ================================================================== */
(function () {
  "use strict";

  var doc = document;
  function q(sel, root) { return (root || doc).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var IC = {
    arrow: '<svg class="i" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg>',
    back: '<svg class="i" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M14 8H3M7 3.5 2.5 8 7 12.5"/></svg>',
    check: '<svg class="i" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5"/></svg>',
    info: '<svg class="i" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="8" cy="8" r="6.4"/><path d="M8 7.2v3.6M8 5.2v.1"/></svg>',
    dl: '<svg class="i" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 2v8M4.5 7 8 10.5 11.5 7M2.5 13h11"/></svg>'
  };

  /* ---------------------------------------------------------------- */
  /* slide-body builders                                               */
  /* ---------------------------------------------------------------- */
  function rows(items) {
    return '<div class="dk-rows">' + items.map(function (it, i) {
      return '<div class="dk-row"><span class="n">' + pad(i + 1) + '</span><div><b>' + it.t + '</b>' + (it.d ? '<span>' + it.d + '</span>' : '') + '</div></div>';
    }).join("") + '</div>';
  }
  function ul(items) {
    return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join("") + '</ul>';
  }
  function panel(h, html, navy) {
    return '<div class="dk-panel' + (navy ? ' navy' : '') + '">' + (h ? '<h5>' + h + '</h5>' : '') + html + '</div>';
  }
  function cols(inner, style) {
    return '<div class="dk-cols"' + (style ? ' style="' + style + '"' : '') + '>' + inner + '</div>';
  }
  function flow(phases) {
    return '<div class="dk-flow">' + phases.map(function (ph) {
      return '<div class="dk-phase"><div class="ph"><b>' + ph.label + '</b>' + (ph.note ? '<span>' + ph.note + '</span>' : '') + '</div>' +
        '<div class="steps">' + ph.steps.map(function (st) {
          return '<div class="st"><span class="n">' + st.n + '</span><b>' + st.t + '</b><span>' + st.d + '</span></div>';
        }).join("") + '</div></div>';
    }).join("") + '</div>';
  }
  function layers(ls) {
    return '<div class="dk-layers">' + ls.map(function (l) {
      return '<div class="dk-layer' + (l.dark ? ' dark' : '') + '"><span class="lh">' + l.h + '</span><div class="li">' +
        l.items.map(function (i) { return '<span>' + i + '</span>'; }).join("") + '</div></div>';
    }).join("") + '</div>';
  }
  function table(head, body) {
    return '<table class="dk-table"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join("") + '</tr></thead><tbody>' +
      body.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table>';
  }
  function cards(cs) {
    return '<div class="dk-cards">' + cs.map(function (c) {
      return '<div class="dk-card' + (c.mut ? ' mut' : '') + '"><h5>' + c.t + '</h5>' + (c.sub ? '<p>' + c.sub + '</p>' : '') + c.html + '</div>';
    }).join("") + '</div>';
  }
  function chips(cs) {
    return '<div class="dk-chips">' + cs.map(function (c) { return '<span>' + c + '</span>'; }).join("") + '</div>';
  }
  function stats(ss) {
    return '<div class="dk-statrow">' + ss.map(function (s) {
      return '<div class="dk-stat"><span class="v">' + s.v + '</span><span class="l">' + s.l + '</span></div>';
    }).join("") + '</div>';
  }
  function quote(p, a) {
    return '<div class="dk-quote"><p>' + p + '</p>' + (a ? '<small>' + a + '</small>' : '') + '</div>';
  }
  function note(t) { return '<p class="dk-note">' + t + '</p>'; }
  function wfPage(phases) {
    return '<div class="wf">' + phases.map(function (ph) {
      return '<div class="wf-phase"><div class="wf-ph"><span class="wf-pn">' + ph.n + '</span><b>' + ph.label + '</b><span>' + ph.note + '</span></div>' +
        '<div class="wf-steps">' + ph.steps.map(function (st) {
          return '<div class="wf-step"><span class="sn">' + st.n + '</span><b>' + st.t + '</b><p>' + st.d + '</p></div>';
        }).join("") + '</div></div>';
    }).join("") + '</div>';
  }
  function fit(v, cls) { return '<span class="fit ' + cls + '">' + v + '</span>'; }
  function conf(v, cls) { return '<span class="conf ' + cls + '">' + v + '</span>'; }
  function outwrap(html) { return '<div class="outwrap">' + html + '</div>'; }

  /* ---------------------------------------------------------------- */
  /* the four disciplines                                              */
  /* ---------------------------------------------------------------- */
  var TRACKS = [
    { id: "strategy", num: "I", label: "Business Strategy &amp; Organizational Operations", real: true,
      blurb: "Three real case studies representing actual professional work — financial operations rebuilt as a system, commercial growth strategy, and enterprise talent transformation. Open the full case studies below.",
      xref: [
        { label: "Case Study 01 — Financial operations", href: "#/work/financial-operations" },
        { label: "Case Study 02 — Commercial growth", href: "#/work/product-innovation" },
        { label: "Case Study 03 — Talent transformation", href: "#/work/talent-transformation" }
      ] },
    { id: "automation", num: "II", label: "AI-Powered Workflows &amp; Business Automation",
      blurb: "Coordinating requests, documents, tasks and systems — with routine work automated and exceptions escalated to people." },
    { id: "intelligence", num: "III", label: "Business Intelligence &amp; Prospecting",
      blurb: "Turning lists into evidence — owner identification for local prospecting, and account signals for B2B business development." },
    { id: "talent", num: "IV", label: "Talent &amp; Career Intelligence",
      blurb: "Intelligence on both sides of the hiring market — a career transition run as a pipeline, and a critical senior hire run on evidence." }
  ];

  var DEMO_NOTE = "Interactive demonstration of a real, designed workflow. Company names, sample records and figures used to illustrate it are disclosed where they appear. Not a client engagement record, not a deployed system, and no measured performance results are claimed.";

  /* ---------------------------------------------------------------- */
  /* demonstration 01 — career intelligence                            */
  /* ---------------------------------------------------------------- */
  function demoCareer() {
    var CH = [
      { t: "Scattered sources", d: "Opportunities spread across boards, networks and company pages, each with its own noise" },
      { t: "Lengthy, varied postings", d: "Descriptions run long, and requirements differ between similar-sounding roles" },
      { t: "Judging what\u2019s worth pursuing", d: "Determining which roles genuinely merit effort takes considerable time" },
      { t: "Researching employers", d: "Business developments and team context needed before engaging" },
      { t: "Identifying decision-makers", d: "Finding the relevant people to reach takes deliberate digging" },
      { t: "Preparing and tracking", d: "Tailored applications, outreach, follow-ups and replies managed by hand" }
    ];
    var PH = [
      { n: "A", label: "Discover &amp; Evaluate", note: "Continuous monitoring", steps: [
        { n: "1", t: "Discover opportunities", d: "Continuously monitors boards, networks and company sources" },
        { n: "2", t: "Extract requirements", d: "Parse scope, skills, seniority and expectations" },
        { n: "3", t: "Evaluate fit", d: "Against experience, direction, compensation and requirements" },
        { n: "4", t: "Classify &amp; rank", d: "Strong matches vs. competitive vs. stretch" }
      ] },
      { n: "B", label: "Research &amp; Position", note: "Context before contact", steps: [
        { n: "5", t: "Research companies", d: "Business developments, teams and decision-makers" },
        { n: "6", t: "Recommend positioning", d: "Chooses the right resume and angle per role" }
      ] },
      { n: "C", label: "Prepare &amp; Track", note: "Queued for human review", steps: [
        { n: "7", t: "Draft tailored materials", d: "Applications and relationship-oriented outreach, queued for review" },
        { n: "8", t: "Track the pipeline", d: "Applications, follow-ups and responses in one place" }
      ] }
    ];
    var challengeHtml =
      cols(panel("Where the time goes today", rows(CH)) +
        '<div style="display:flex;flex-direction:column;gap:12px">' +
        panel("The proposed solution", '<p>An AI-powered career intelligence system that continuously turns career objectives and professional experience into an organized, prioritized opportunity pipeline — so the professional\u2019s time goes to decisions and conversations, not manual research.</p>', true) +
        panel("What stays human", ul(["Career direction, priorities and compensation expectations", "Review before consequential submissions and messages", "Final judgment on fit, positioning and tone"])) +
        '</div>', 'grid-template-columns:1.15fr 1fr');
    var outputsHtml =
      cols(panel("Opportunity pipeline",
        table(["Role", "Company", "Fit", "Positioning", "Next"], [
          ['<b>Director, Talent Strategy</b>', 'Northwind Group', '94<br>' + fit("STRONG", "strong"), 'Talent-strategy r\u00e9sum\u00e9 · transformation lead', 'Outreach drafted'],
          ['<b>Head of Recruiting Operations</b>', 'Bluepine Health', '88<br>' + fit("STRONG", "strong"), 'Recruiting-ops r\u00e9sum\u00e9 · scale and process focus', 'Contact research'],
          ['<b>Director, Business Operations</b>', 'Helix Robotics', '81<br>' + fit("COMPETITIVE", "competitive"), 'BizOps r\u00e9sum\u00e9 · transformation angle', 'Requirements parsed'],
          ['<b>VP, Business Transformation</b>', 'Verity Capital', '74<br>' + fit("STRETCH", "stretch"), 'Transformation r\u00e9sum\u00e9 · stretch framing', 'New · discovered']
        ])) +
        '<div style="display:flex;flex-direction:column;gap:12px">' +
        panel("Research brief", '<p><b>Maya Chen</b> — VP of Talent, Northwind Group</p>' + ul(["Series D announced — scaling the people function", "Speaks publicly on talent-ops maturity", "Suggested angle: transformation over process"])) +
        panel("Outreach draft", '<p><b>To:</b> M. Chen — VP of Talent<br><b>Subject:</b> Director, Talent Strategy — Northwind</p><p>\u201cHi Maya — I read Northwind\u2019s Series D announcement and the plan to scale the people function. The Director, Talent Strategy role sits squarely in my lane: I\u2019ve led comparable talent-ops redesign at scale. Would a short conversation on your first-year priorities be useful?\u201d</p>' + fit("Awaiting your review — not sent", "stretch")) +
        '</div>', 'grid-template-columns:1.5fr 1fr') +
      note("Companies, people, contacts, scores and drafts shown here are illustrative sample data used to demonstrate the workflow.");
    var VAL = [
      { h: "Better career decisions", pts: ["Every opportunity evaluated against experience, direction, compensation and requirements", "Strong, competitive and stretch matches clearly separated", "Employer research and business context ready at decision time", "Shortlist reflects priorities, not platform noise"] },
      { h: "Less manual research", pts: ["Discovery, screening and evaluation consolidated into one pipeline", "Research and matching run continuously as opportunities arrive", "Applications and outreach tailored, not written from scratch", "Follow-ups and responses surfaced on one tracking board"] },
      { h: "Focused applications &amp; relationships", pts: ["Effort concentrated on roles genuinely worth pursuing", "Outreach grounded in real business context and shared interests", "A structured rhythm for building professional relationships", "Positioning chosen deliberately for each opportunity"] }
    ];
    return {
      slug: "career-intelligence", num: "01", track: "talent",
      name: "AI-Powered Career Intelligence &amp; Acquisition System",
      shortName: "Career Intelligence &amp; Acquisition",
      rowTagline: "An AI-powered system that turns career objectives and professional experience into a prioritized opportunity pipeline — from discovery and fit evaluation to employer research and tailored outreach.",
      deckTitle: 'AI-Powered <span class="hl">Career Intelligence</span> &amp; Acquisition System',
      deckSub: "A proposed system that continuously turns career objectives and professional experience into an organized, prioritized opportunity pipeline — from discovery and evaluation to employer research, tailored applications and relationship-oriented outreach.",
      coverKicker: "Proposed solution · Capability demonstration",
      coverExtra: chips(["A prioritized pipeline, not a flood of listings", "Strong, competitive and stretch — fit made explicit", "Tailored positioning for every opportunity", "Applications, follow-ups and responses in one place"]),
      coverFoot: "Proposed solution demonstration · illustrative sample data · Not a deployed system · No guaranteed employment results",
      scenarioLede: "A senior professional managing a complex career transition needs more than a job search. Opportunities are scattered across platforms, and determining which roles are worth pursuing requires extensive research, evaluation, employer intelligence, application preparation and relationship development.",
      scenarioBody: "The scenario: a senior professional managing a career transition — pursuing leadership opportunities across Talent Strategy, Recruiting Operations, Business Operations and Business Transformation. Finding openings is easy; judging them is the work.",
      challengeTitle: "Finding openings is easy — judging them is the work",
      challengeHtml: challengeHtml,
      solutionLede: "An AI-powered career intelligence system that discovers relevant opportunities, evaluates fit against professional experience and career objectives, recommends resume positioning, researches employers and decision-makers, prepares tailored application and outreach materials, and maintains an organized opportunity pipeline.",
      human: ["Career direction, priorities and compensation expectations", "Review before consequential submissions and messages", "Final judgment on fit, positioning and tone"],
      humanTitle: "What stays human",
      workflowTitle: "From scattered search to a prioritized opportunity pipeline",
      workflowSub: "Eight steps across three phases — discovery and evaluation, research and positioning, preparation and tracking.",
      phases: PH,
      flowHtml: flow(PH),
      outputsTitle: "The pipeline — and one strong match taken to outreach",
      outputsHtml: outputsHtml,
      valueTitle: "Better decisions, less manual work, more focused applications",
      valueGroups: VAL,
      valueQuote: { text: "The routine work runs itself. Judgment stays human.", note: "Routine research, matching and preparation happen automatically — consequential submissions and messages go out only after review." },
      archTitle: "Agents, tools and information flow",
      archHtml: layers([
        { h: "Sources", items: ["Job boards &amp; postings", "Company sites &amp; news", "Professional networks", "Email &amp; calendar", "Pipeline records"] },
        { h: "Agent layer", items: ["Discovery Agent", "Requirements Extractor", "Fit Evaluator", "Ranking Engine", "Company Researcher", "Contact Identifier", "Materials Drafter"] },
        { h: "Orchestration", items: ["Orchestrator — coordinates tasks, routes data between agents, and maintains shared state", "Memory &amp; stores — career profile &amp; objectives · opportunity pipeline · research notes"] },
        { h: "Human review", dark: true, items: ["Application submissions and outreach messages pause here for review — routine research, matching and preparation run automatically"] }
      ]),
      note: DEMO_NOTE
    };
  }

  /* ---------------------------------------------------------------- */
  /* demonstration 02 — recruitment intelligence                       */
  /* ---------------------------------------------------------------- */
  function demoRecruitment() {
    var CH = [
      { t: "A hire the business is waiting on", d: "A senior operations leader to run a growing multi-site network — every week open, the business feels it" },
      { t: "Volume from every channel", d: "Job boards, agencies, referrals and the internal database deliver profiles faster than they can be reviewed" },
      { t: "Manual review doesn\u2019t scale", d: "Recruiters read resume after resume, research candidates, copy details into spreadsheets and compare qualifications by hand" },
      { t: "Coordination overhead", d: "Follow-ups, notes and candidate status live in scattered places — while strong candidates wait for a reply" }
    ];
    var PH = [
      { n: "01", label: "Understand the role", note: "AI-assisted · recruiter-approved", steps: [
        { n: "01", t: "Analyze the job description", d: "Essential qualifications, experience, competencies" },
        { n: "02", t: "Establish evaluation criteria", d: "One consistent yardstick, recruiter-approved" },
        { n: "03", t: "Define the sourcing mix", d: "Boards, agencies, referrals, internal database" }
      ] },
      { n: "02", label: "Assess the field", note: "AI prepares · recruiter reviews", steps: [
        { n: "04", t: "Organize candidate profiles", d: "Every channel consolidated into one view" },
        { n: "05", t: "Extract experience &amp; skills", d: "Relevant history surfaced per profile" },
        { n: "06", t: "Evaluate vs. requirements", d: "Strengths, gaps and the evidence behind them" },
        { n: "07", t: "Prioritize for review", d: "Evidence-ranked shortlist for the recruiter" }
      ] },
      { n: "03", label: "Engage &amp; advance", note: "Recruiter-led", steps: [
        { n: "08", t: "Prepare outreach &amp; follow-ups", d: "Drafts grounded in each candidate\u2019s profile" },
        { n: "09", t: "Maintain the pipeline", d: "Stages, actions and status in one place" }
      ] }
    ];
    var challengeHtml =
      cols(panel("What the team is up against", rows(CH)) +
        panel("The real problem", ul([
          "It isn\u2019t a lack of applicants — it\u2019s the time and effort to identify who actually meets the business need",
          "The qualified few are buried inside a pile the team has already paid to collect",
          "The proposed system automates organization, extraction and comparison — people keep the judgment"
        ]), true), 'grid-template-columns:1.15fr 1fr');
    var cand = function (init, name, role, verdict, vcls, ev, con, next) {
      return '<div class="dk-card"><h5>' + name + ' ' + fit(verdict, vcls) + '</h5><p>' + role + '</p>' +
        '<span class="lab">Evidence</span><p>' + ev + '</p>' +
        '<span class="lab">Concern</span><p>' + con + '</p>' +
        '<span class="lab">Next</span><p>' + next + '</p></div>';
    };
    var outputsHtml =
      cols('<div class="dk-cards">' +
        cand("SO", "Sarah Okonkwo", "Regional Operations Director · Fernwood Retail Group (illustrative sample)", "STRONG MATCH", "strong",
          "9 yrs multi-site leadership — ran a 6-warehouse network, owned a $40M operating budget, scaled headcount 120\u2192300 through peak growth",
          "led a WMS rollout, but no full ERP migration", "advance — hiring-manager intro") +
        cand("DR", "Daniel Reyes", "Senior Operations Manager · Loopcart Fulfillment (illustrative sample)", "PARTIAL MATCH", "competitive",
          "deep 3PL operations background; P&amp;L ownership for two fulfillment sites; strong vendor and labor management record",
          "span limited to 2 sites; lighter scale-up exposure", "hold — probe multi-site span in screen") +
        cand("MT", "Mei-Ling Tran", "Operations Excellence Lead · Brightline Health (illustrative sample)", "PARTIAL MATCH", "competitive",
          "process redesign expert; led a WMS implementation across 4 sites; trained 200+ operations staff",
          "led through influence, no direct P&amp;L ownership", "keep warm — fit for adjacent ops-excellence role") +
        cand("JW", "Jonas Weber", "Plant Manager · Halvorsen Foods (illustrative sample)", "WEAKER MATCH", "stretch",
          "reliable single-site plant leadership with a strong team culture and safety record",
          "no multi-site network experience; different industry context", "decline politely — keep on file for plant roles") +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:12px">' +
        panel("The pipeline, kept organized", stats([
          { v: "214", l: "Profiles organized" }, { v: "36", l: "Assessed" }, { v: "4", l: "Shortlisted" }, { v: "2", l: "Outreach ready" }
        ]) + '<p style="margin-top:10px"><b>Shortlisted:</b> Sarah Okonkwo · Mei-Ling Tran<br><b>Outreach drafted:</b> Sarah Okonkwo<br><b>In review:</b> Daniel Reyes<br><b>On file:</b> Jonas Weber</p>') +
        panel("Recommended follow-ups", ul(["Sarah Okonkwo — hiring-manager intro to schedule", "Daniel Reyes — screen call to probe multi-site span"])) +
        '</div>', 'grid-template-columns:1.6fr 1fr') +
      note("Verdicts are the system\u2019s evidence-based assessment, prepared for recruiter review — not a hiring decision. Candidates, companies and pipeline data shown here are illustrative sample data.");
    var VAL = [
      { h: "Less repetitive review", pts: ["Profiles arrive organized, extracted and comparable — no resume-by-resume triage"] },
      { h: "Consistent evaluation", pts: ["Every candidate measured against the same approved criteria, with evidence on display"] },
      { h: "Conversations over paperwork", pts: ["Outreach and follow-ups prepared in advance, so recruiter time goes to candidates"] },
      { h: "An organized pipeline", pts: ["Shortlists, concerns and next actions visible to the whole team"] }
    ];
    return {
      slug: "recruitment-intelligence", num: "02", track: "talent",
      name: "AI-Powered Recruitment Intelligence &amp; Talent Acquisition System",
      shortName: "Recruitment Intelligence &amp; Talent Acquisition",
      rowTagline: "How a growing company moves from an urgent senior hire to an evidence-based shortlist — with recruiters and hiring managers making every consequential call.",
      deckTitle: 'AI-Powered <span class="hl">Recruitment Intelligence</span> &amp; Talent Acquisition System',
      deckSub: "How a growing company moves from an urgent job requirement to an evidence-based shortlist — with recruiters and hiring managers making every consequential call.",
      coverBrand: "TalentIQ Advisory",
      coverKicker: "Proposed solution · Capability demonstration",
      coverExtra: cols(
        panel("The Scenario", '<p>A critical senior operations hire at a fast-growing company</p>') +
        panel("The System", '<p>Requirement analysis, evidence-based qualification, prepared outreach</p>') +
        panel("The Focus", '<p>More time with qualified candidates, less time on the pile</p>')),
      coverFoot: "Proposed solution demonstration — not a deployed system. Company, role and candidate data are illustrative samples. The system organizes, extracts, compares and prepares — recruiters and hiring managers retain responsibility for hiring decisions.",
      scenarioLede: "A growing company needs to hire a critical senior operations leader. Recruiters face a large volume of candidate profiles and spend substantial time reviewing resumes, comparing qualifications, researching candidates, and organizing follow-ups.",
      scenarioBody: "Illustrative scenario: Northgate Logistics, a fast-growing company, needs a Senior Director of Operations. Applications and candidate profiles pour in from every sourcing channel — faster than the team can read them.",
      challengeTitle: "Plenty of applicants — too little time to find the right one",
      challengeHtml: challengeHtml,
      solutionLede: "An AI-powered recruitment intelligence system that analyzes role requirements, organizes candidate information, extracts relevant qualifications, evaluates candidates against evidence-based criteria, identifies strengths and gaps, prioritizes candidates for review, and prepares outreach and follow-up materials.",
      humanTitle: "Where people stay in charge",
      human: ["Approve the evaluation criteria — the yardstick every candidate is measured against", "Review the evidence &amp; shortlist — recruiters and hiring managers choose who advances", "Sign off on every outreach — nothing is sent without a person approving it", "Own the hiring decision — the system never rejects or hires; people do"],
      workflowTitle: "From job requirement to evidence-based shortlist",
      workflowSub: "Nine steps across three phases — applied to the illustrative Northgate hire: routine organization, extraction, comparison and preparation are automated; every consequential call stays with the recruiting team.",
      phases: PH,
      flowHtml: flow(PH),
      outputsTitle: "Four candidates, one role — the evidence that separates them",
      outputsHtml: outputsHtml,
      valueTitle: "Less time on the pile, more time with the right people",
      valueGroups: VAL,
      valueQuote: { text: "The system organizes, extracts, compares and prepares — recruiters decide who advances.", note: "Illustrative company, role, candidates and data; representative capabilities only. Recruiters and hiring managers retain responsibility for all consequential candidate decisions." },
      archTitle: "How a job requirement becomes an evidence-based shortlist",
      archHtml: layers([
        { h: "Ingestion", items: ["The job description and candidate profiles from every sourcing channel, imported in one place"] },
        { h: "Requirement analysis", items: ["Essential qualifications, experience thresholds and competencies — structured into consistent evaluation criteria"] },
        { h: "Profile organization", items: ["Candidates from job boards, agencies, referrals and the internal database — consolidated and deduplicated into one view"] },
        { h: "Extraction &amp; evaluation", items: ["Relevant experience, skills and qualifications extracted, then assessed against the role\u2019s actual requirements — strengths, gaps, evidence"] },
        { h: "Recruiter &amp; hiring manager", dark: true, items: ["People own the consequential calls: evaluation criteria, shortlist, outreach, interviews and the hiring decision"] }
      ]) +
        cols(panel("What gets automated", ul(["Candidate profiles organized from every available sourcing channel", "Relevant experience, skills and qualifications extracted from each profile", "Strengths, gaps and supporting evidence identified per candidate"])) +
          panel("What the recruiter receives", ul(["Candidates prioritized against the role\u2019s actual requirements", "Summaries with supporting evidence and potential concerns flagged", "Outreach and follow-up materials prepared for approval"]))),
      note: DEMO_NOTE + " Recruiters and hiring managers retain responsibility for all consequential candidate decisions."
    };
  }

  /* ---------------------------------------------------------------- */
  /* demonstration 03 — operations automation                          */
  /* ---------------------------------------------------------------- */
  function demoOperations() {
    var CH = [
      { t: "Scattered request intake", d: "Requests arrive by email, forms and documents with no single queue, so work waits in inboxes" },
      { t: "Manual document review", d: "People read, extract and re-key the same fields from invoices, contracts and forms, one file at a time" },
      { t: "Slow task assignment", d: "Routing work to the right owner relies on memory and availability rather than rules" },
      { t: "Disconnected systems", d: "CRM, ERP, ticketing and calendars are updated by hand, creating gaps and rework" },
      { t: "Reporting overhead", d: "Status updates and operational reports are assembled manually at the end of each week" }
    ];
    var SOL = [
      { t: "AI-assisted intake &amp; extraction", d: "A single intake channel where the system reads requests and documents and organizes key fields automatically" },
      { t: "Automatic classification &amp; priority", d: "Each request is typed, prioritized and routed by configurable rules" },
      { t: "Task creation &amp; assignment", d: "Routine actions become tasks with owners, due dates and follow-up monitoring" },
      { t: "System-of-record updates", d: "Connected tools are updated through defined integration points instead of manual entry" },
      { t: "Live visibility &amp; reporting", d: "Dashboards and summaries are generated from live task state, ready when leadership needs them" }
    ];
    var PH = [
      { n: "01", label: "Intake to assignment", note: "Steps 1–4 · AI-assisted", steps: [
        { n: "01", t: "Receive requests", d: "Incoming emails, forms, tickets and documents land in one monitored channel" },
        { n: "02", t: "Extract &amp; organize", d: "Relevant fields are pulled from each request and structured for processing" },
        { n: "03", t: "Classify &amp; prioritize", d: "Requests are typed and ranked by urgency, value and workload rules" },
        { n: "04", t: "Create &amp; assign tasks", d: "Work becomes owned tasks with owners, responsibilities and deadlines" }
      ] },
      { n: "02", label: "Execute &amp; monitor", note: "Steps 5–7 · AI-assisted", steps: [
        { n: "05", t: "Update business systems", d: "Connected CRM, ERP, ticketing and calendar records are updated automatically" },
        { n: "06", t: "Monitor outstanding work", d: "Open tasks and approaching deadlines are tracked continuously" },
        { n: "07", t: "Generate reports", d: "Operational summaries and status reports are produced on schedule" }
      ] },
      { n: "03", label: "Escalate", note: "Step 8 · human judgment", steps: [
        { n: "08", t: "Flag &amp; escalate exceptions", d: "Unusual cases and high-impact decisions rise to a human approval checkpoint" }
      ] }
    ];
    var challengeHtml =
      cols(panel("Operational challenges", rows(CH)) +
        panel("The proposed solution", rows(SOL), true), 'grid-template-columns:1fr 1fr');
    var outputsHtml =
      cols(panel("Operations command center", stats([
        { v: "47", l: "Requests today" }, { v: "23", l: "Open tasks" }, { v: "5", l: "Overdue" }, { v: "3", l: "Exceptions pending approval" }
      ]) + '<div style="margin-top:12px">' + table(["Request", "Type", "Priority", "Owner", "Status"], [
        ['REQ-1041', 'Invoice approval', 'High', 'J. Alvarez', 'Pending approval'],
        ['REQ-1040', 'Vendor onboarding', 'Medium', 'S. Chen', 'In progress'],
        ['REQ-1039', 'Contract review', 'High', 'M. Okafor', 'Awaiting documents'],
        ['REQ-1038', 'Purchase requisition', 'Low', 'J. Alvarez', 'Completed'],
        ['REQ-1037', 'Support escalation', 'Medium', 'L. Duarte', 'In progress']
      ]) + '</div>') +
        '<div style="display:flex;flex-direction:column;gap:12px">' +
        panel("Task status by stage", '<p>Received — 12<br>In extraction — 9<br>Assigned — 18<br>Awaiting approval — 8</p>') +
        panel("Exceptions &amp; deadlines", '<p><b>3 active</b></p>' + ul([
          "REQ-1041 invoice value exceeds approval threshold — routed to CFO",
          "REQ-1033 follow-up overdue by 2 days — reminder sent",
          "Weekly operations summary due Friday 17:00 — draft auto-prepared"
        ])) +
        '</div>', 'grid-template-columns:1.5fr 1fr') +
      note("Illustrative dashboard — sample data used to demonstrate the workflow; no live system.");
    var VAL = [
      { h: "Faster request turnaround", pts: ["Automated intake and routing removes waiting time between steps in the workflow"] },
      { h: "Reduced manual re-keying", pts: ["Extraction and system updates cut duplicated data entry across tools"] },
      { h: "Fewer missed follow-ups", pts: ["Continuous deadline monitoring surfaces risks before they become escalations"] },
      { h: "Reporting on demand", pts: ["Summaries are assembled from live task state instead of end-of-week manual effort"] }
    ];
    return {
      slug: "operations-automation", num: "03", track: "automation",
      name: "AI-Powered Business Operations &amp; Workflow Automation System",
      shortName: "Business Operations &amp; Workflow Automation",
      rowTagline: "A coordination system that interprets incoming requests, classifies and routes work, updates business systems and escalates exceptions — with human approval where it matters.",
      deckTitle: 'AI-Powered <span class="hl">Business Operations</span> &amp; Workflow Automation System',
      deckSub: "Bringing incoming business requests, routine tasks and operational follow-ups into one coordinated system, so work keeps moving and leadership knows what needs attention.",
      coverKicker: "Applied AI workflow portfolio",
      coverExtra: '<p class="dk-note" style="border:none;padding:0;margin:0 0 8px;font-family:var(--mono);text-transform:uppercase;letter-spacing:.14em">At a glance</p>' +
        chips(["Unified Intake — Requests &amp; documents", "Automated Workflows — Tasks &amp; follow-ups", "Exception Management — Issues &amp; approvals", "Operational Visibility — Status &amp; reporting"]) +
        panel("System overview", ul(["Receives requests &amp; documents", "Extracts, classifies &amp; assigns work", "Monitors, reports &amp; escalates exceptions"])),
      coverFoot: "Illustrative workflow demonstration · sample data · no live integrations",
      scenarioLede: "A growing multi-location professional services company struggles with operational requests arriving through different channels. Employees spend time forwarding requests, entering information, chasing updates, tracking deadlines, and coordinating routine work.",
      scenarioBody: "Manual coordination across requests, documents, systems and reporting slows the business down — the qualified work waits in inboxes while the team coordinates the queue around it.",
      challengeTitle: "Where operational time is lost today",
      challengeHtml: challengeHtml,
      solutionLede: "An AI-powered operations coordination system that interprets incoming requests, classifies and routes work, creates structured records, executes established routine actions, monitors deadlines, updates business systems, and escalates exceptions.",
      humanTitle: "Human approval checkpoints",
      human: ["High-value transactions — above-threshold invoices, contracts and purchases require named approvers", "Policy exceptions — anything outside configured rules is routed for a human decision", "External communications — customer-facing messages leave the system only after review"],
      workflowTitle: "The end-to-end operational workflow",
      workflowSub: "Eight steps from incoming requests to completed work, with routine actions coordinated automatically and exceptions brought forward for attention. Steps 1–7 run under AI assistance; step 8 routes decisions that require human judgment.",
      phases: PH,
      flowHtml: flow(PH),
      outputsTitle: "Operations dashboard — what leadership sees",
      outputsHtml: outputsHtml,
      valueTitle: "Business value, efficiency opportunities &amp; human oversight",
      valueGroups: VAL,
      valueQuote: { text: "AI coordinates the routine. People decide what matters. Leadership sees everything.", note: "Opportunity areas are shown qualitatively — actual results depend on each organization\u2019s processes and adoption." },
      archTitle: "System architecture",
      archHtml: layers([
        { h: "L1 · Intake channels", items: ["Email", "Web forms", "Uploaded documents", "Tickets"] },
        { h: "L2 · AI processing", dark: true, items: ["Intake agent", "Document extraction", "Classification &amp; priority", "Task orchestration", "Exception detection"] },
        { h: "L3 · Action &amp; integration", items: ["Task management", "CRM", "ERP &amp; finance", "Ticketing", "Calendar &amp; scheduling", "Document storage"] },
        { h: "L4 · Visibility", items: ["Operations dashboard", "Deadline monitoring", "Reports &amp; summaries", "Executive alerts"] },
        { h: "Human-in-the-loop", items: ["Approval queue", "Policy override", "Escalation review — people approve high-impact actions"] }
      ]),
      note: DEMO_NOTE + " This is an illustrative workflow demonstration. It does not represent live integrations, deployed systems, or measured performance results."
    };
  }

  /* ---------------------------------------------------------------- */
  /* demonstration 04 — owner identification                           */
  /* ---------------------------------------------------------------- */
  function demoOwners() {
    var challengeHtml =
      cols(panel("Existing prospect list — local prospects / 150 records",
        table(["Business", "Address", "Main phone", "Owner"], [
          ['<b>Spoke &amp; Alder Cycles</b>', '12 Alder Row, Queens, NY', '718-555-0101', conf("Unknown", "unrated")],
          ['<b>Larkspur Key Repair</b>', '38 Larkspur Lane, Brooklyn, NY', '718-555-0102', conf("Unknown", "unrated")],
          ['<b>Elm &amp; Ferry Florist</b>', '9 Ferry Court, Brooklyn, NY', '718-555-0103', conf("Unknown", "unrated")],
          ['… and 147 additional records', '', '', '']
        ])) +
        panel("Research starts over for each call", rows([
          { t: "Business websites", d: "About pages may name an owner or team" },
          { t: "Directories &amp; LinkedIn", d: "Profiles may list a manager or employee" },
          { t: "Public business records", d: "Filings may identify an entity or agent" }
        ])), 'grid-template-columns:1.3fr 1fr') +
      quote("\u201cIs the owner available? Who should I ask for?\u201d", "Illustrative caller dilemma. Repetitive research and uncertain roles make each conversation harder to prepare for.");
    var recordHtml =
      cols(panel("Before research", '<p><b>Spoke &amp; Alder Cycles</b></p><p><span class="lab">Business address</span><br>12 Alder Row, Queens, NY</p><p><span class="lab">Main number</span><br>718-555-0101</p><p><span class="lab">Ownership</span><br>' + conf("Unknown", "unrated") + '</p>') +
        panel("Research &amp; match", '<p style="text-align:center;font-size:18px">\u2192</p><p style="text-align:center">Enrich the existing list with evidence that connects a potential owner to the correct business and location.</p>') +
        panel("Proposed enriched record", '<p><b>Spoke &amp; Alder Cycles</b> ' + conf("High", "high") + '</p><p><span class="lab">Potential owners</span><br>Maya Ortiz and Ben Wu</p><p><span class="lab">Ownership role</span><br>Co-owners</p><p><span class="lab">Evidence</span><br>Shop website names both co-owners. An independent local interview agrees and matches the store address.</p><p><span class="lab">Recommended action</span><br>Review the evidence, then ask for Maya or Ben.</p>'), 'grid-template-columns:1fr .7fr 1.2fr') +
      quote("Every proposed owner name stays attached to its source evidence, confidence level and review status.");
    var outputsHtml =
      panel("Ownership research directory — illustrative records",
        table(["Business", "Location", "Potential owner", "Role", "Supporting evidence", "Confidence", "Recommended next action"], [
          ['<b>Spoke &amp; Alder Cycles</b>', 'Queens, NY', 'Maya Ortiz and Ben Wu', 'Co-owners', 'Shop website + local interview', conf("High", "high"), 'Review, then ask for Maya or Ben'],
          ['<b>Larkspur Key Repair</b>', 'Brooklyn, NY', 'Omar Ellis', 'Possible owner', 'One trade directory names Omar', conf("Medium", "med"), 'Seek a second source or ask who owns the shop'],
          ['<b>Elm &amp; Ferry Florist</b>', 'Brooklyn, NY', 'Unresolved', 'Unclear', 'Two listings name different owners', conf("Low", "low"), 'Resolve conflicting evidence first'],
          ['<b>Birchbell Laundry</b>', 'Queens, NY', 'Unknown', 'Unknown', 'Directory lists only a manager', conf("Unrated", "unrated"), 'Continue owner research']
        ])) +
      note("No ownership evidence means unrated. High confidence still requires human review before using a name. Businesses, people, addresses, numbers and source descriptions shown here are illustrative sample data.");
    var VAL = [
      { h: "Intended business value", pts: ["Less repetitive research — the ownership record is built once and reused", "Better owner visibility — evidence, role and confidence in one place", "Fewer wrong-person calls — the team knows who to ask for before dialing", "More relevant conversations — outreach prepared around the actual decision-maker"] }
    ];
    return {
      slug: "owner-identification", num: "04", track: "intelligence",
      name: "Smarter Small Business Prospecting &amp; Owner Identification",
      shortName: "Small Business Prospecting &amp; Owner Identification",
      rowTagline: "A research workflow that turns a list of local businesses into an evidence-backed owner directory — so the team knows who to ask for before the call. About identifying owners for prospecting, not acquiring businesses.",
      deckTitle: 'Smarter <span class="hl">Small Business</span> Prospecting',
      deckSub: "A business development firm wants to expand its pipeline of independent businesses. The team has names, addresses and main numbers, but often cannot identify the owners.",
      coverKicker: "Finding the decision-maker",
      coverExtra: '<div class="dk-stat" style="display:inline-block;padding:14px 18px"><span class="v">150</span><span class="l">local businesses already on the list</span></div>' +
        quote("Who should the team ask for when it calls?"),
      coverFoot: "Illustrative business solution",
      scenarioLede: "A business development team has a list of independent local businesses it wants to reach, but identifying the actual owners and decision-makers is difficult. Business directories may provide addresses and phone numbers without reliably identifying ownership.",
      scenarioBody: "Staff manually search multiple sources before making calls, sometimes reaching a manager or employee instead of the owner. The list identifies prospects; the missing field is the person.",
      challengeTitle: "A business list leaves one crucial field blank",
      challengeHtml: challengeHtml,
      solutionLede: "A business ownership research workflow that takes an existing business list, researches public sources, identifies owners and relevant leadership, collects supporting evidence, and creates structured ownership research records and an organized owner directory.",
      humanTitle: "Confidence and review rules",
      human: ["Two agreeing sources — high confidence", "One source — medium confidence", "Conflicting evidence — low confidence", "No ownership evidence means unrated; high confidence still requires human review before using a name"],
      workflowTitle: "From business records to an owner directory",
      workflowSub: "A proposed research and review process that turns basic listings into evidence-backed prospect intelligence. Clay supports the research and organizes the findings in a shared table.",
      phases: [
        { n: "01", label: "Input", note: "Existing records", steps: [
          { n: "01", t: "Existing records", d: "Name, address and main number" }
        ] },
        { n: "02", label: "Research &amp; extract", note: "Public sources", steps: [
          { n: "02", t: "Public information", d: "Websites, directories and public filings" },
          { n: "03", t: "Potential owners", d: "Names and stated ownership roles" },
          { n: "04", t: "Correct business", d: "Check entity name and location" }
        ] },
        { n: "03", label: "Document &amp; assess", note: "Evidence first", steps: [
          { n: "05", t: "Source evidence", d: "Record links, excerpts and dates" },
          { n: "06", t: "Ownership confidence", d: "2 agree: high · 1 source: medium · Conflict: low" }
        ] },
        { n: "04", label: "Output", note: "Human review", steps: [
          { n: "07", t: "Owner directory", d: "Human review and next action" }
        ] }
      ],
      recordHtml: recordHtml,
      outputsTitle: "What the enriched prospect directory would look like",
      outputsHtml: outputsHtml,
      valueTitle: "Better preparation for the first call",
      callBrief: {
        context: "Independent bike repair shop in Queens. Two illustrative sources agree on the ownership roles. Check the main number and source details before calling.",
        opening: "\u201cHi, I\u2019m Alex. I understand Maya and Ben may co-own the shop. Would either be available for a brief introduction? I\u2019d like to learn more about the business and see if our services might be relevant.\u201d",
        caution: "If the role is unclear, ask who owns the business. Confirm the role and respect the owner\u2019s response."
      },
      valueGroups: VAL,
      valueQuote: { text: "No ownership evidence means unrated. High confidence still requires human review before using a name.", note: "Proposed benefits. No actual deployment, verified contacts or measured improvements." },
      note: DEMO_NOTE + " This project is about identifying business owners for prospecting — not about acquiring or purchasing businesses."
    };
  }

  /* ---------------------------------------------------------------- */
  /* demonstration 05 — B2B account intelligence                       */
  /* ---------------------------------------------------------------- */
  function demoAccounts() {
    var challengeHtml =
      cols(panel("The prospect spreadsheet — Northstar: potential client list",
        table(["Company", "Industry", "Website", "Recent changes"], [
          ['<b>Asterline Logistics</b>', 'Logistics', 'asterline.example', 'Unknown'],
          ['<b>Emberwell Technologies</b>', 'Software', 'emberwell.example', 'Unknown'],
          ['<b>Valecrest Manufacturing</b>', 'Manufacturing', 'valecrest.example', 'Unknown'],
          ['… along with roughly 197 other prospective clients', '', '', '']
        ])) +
        panel("The manual research burden", rows([
          { t: "Company websites", d: "About pages, recent announcements, locations" },
          { t: "News articles", d: "Multiple search results and scattered reporting" },
          { t: "Job listings", d: "Open positions without an obvious business context" }
        ])), 'grid-template-columns:1.3fr 1fr') +
      quote("\u201cI can spend hours researching and still not know who to call or why.\u201d", "Daniel, business development lead (illustrative scenario)");
    var signalsHtml = cards([
      { t: "A company enters a new market", html: '<p>Expansion may create new rollout and coordination challenges.</p><p style="color:var(--blue);font-weight:600;margin-top:6px">Explore rollout coordination \u2192</p>' },
      { t: "A company hires operations leaders", html: '<p>Leadership hires may signal a changing operating model.</p><p style="color:var(--blue);font-weight:600;margin-top:6px">Explore changes in operations \u2192</p>' },
      { t: "A company receives new funding", html: '<p>Investment may support new growth and process improvements.</p><p style="color:var(--blue);font-weight:600;margin-top:6px">Explore growth priorities \u2192</p>' },
      { t: "No meaningful recent development", mut: true, html: '<p>The available evidence offers no timely reason to approach.</p><p style="font-weight:600;margin-top:6px">Monitor for relevant developments</p>' }
    ]) + quote("A development may justify a question. It does not establish a need for consulting services.");
    var outputsHtml = cards([
      { t: "Asterline Logistics", sub: "Logistics services", html: '<span class="lab">Observed development</span><p>Announced two new regional distribution sites.</p><span class="lab">Date and supporting source</span><p>Dec 2, 2026 — Company announcement: regional expansion</p><span class="lab">Possible business implication</span><p>Rollout planning or operating process design may be relevant.</p><div class="angle"><b>Conversation angle</b><br>\u201cHow are you coordinating the rollout across the new locations?\u201d</div>' + fit("Review for outreach", "strong") },
      { t: "Emberwell Technologies", sub: "B2B software", html: '<span class="lab">Observed development</span><p>New funding and two operations director openings.</p><span class="lab">Date and supporting source</span><p>Dec 3, 2026: funding announcement<br>Dec 10, 2026: company careers page</p><span class="lab">Possible business implication</span><p>Funding and hiring may signal new operating priorities as the firm scales.</p><div class="angle"><b>Conversation angle</b><br>\u201cWhere do you expect the biggest operational changes as you grow?\u201d</div>' + fit("Review for outreach", "strong") },
      { t: "Valecrest Manufacturing", sub: "Manufacturing", mut: true, html: '<span class="lab">Observed development</span><p>No meaningful developments in the recent review.</p><span class="lab">Date and supporting source</span><p>90 days ending Dec 15, 2026 — Website, news and careers review</p><span class="lab">Possible business implication</span><p>No timely reason to infer an operational need within this review window.</p><div class="angle" style="background:var(--ivory-2);color:var(--body)"><b>Conversation angle</b><br>No tailored angle yet. Revisit if a relevant development appears.</div>' + fit("Monitor", "stretch") }
    ]) + note("Illustrative reports. Names, events, dates and sources shown here are illustrative sample data.");
    var VAL = [
      { h: "Northstar\u2019s suggested priorities", pts: ["Review first — Asterline Logistics: discuss how the regional rollout is being managed", "Review next — Emberwell Technologies: explore operational changes linked to growth", "Monitor — Valecrest Manufacturing: wait for a relevant development before tailored outreach"] },
      { h: "Intended business value", pts: ["Less manual research", "Better prospect prioritization", "More relevant conversations", "More informed decisions"] }
    ];
    return {
      slug: "account-intelligence", num: "05", track: "intelligence",
      name: "B2B Account Intelligence &amp; Signal Discovery",
      shortName: "B2B Account Intelligence",
      rowTagline: "An account intelligence workflow that turns target-company developments — hiring, expansion, funding, leadership changes — into dated evidence, possible implications and suggested conversation angles.",
      deckTitle: 'Northstar Wants to Grow. <span class="hl">But Where Are the Next Clients Coming From?</span>',
      deckSub: "Most new clients come through referrals. Leadership wants a more consistent pipeline and a proactive approach to finding new clients.",
      coverBrand: "Northstar Consulting",
      coverKicker: "Illustrative case study",
      coverExtra: '<div class="dk-stat" style="display:inline-block;padding:14px 18px"><span class="v">40</span><span class="l">person professional services firm</span></div>' +
        quote("Who should we approach next, and why?"),
      coverFoot: "Illustrative case study — companies, people and data shown are illustrative sample records",
      scenarioLede: "A professional services firm has an existing list of target companies but limited insight into what is happening inside those organizations. Its business development team needs to identify relevant developments before deciding which accounts deserve attention.",
      scenarioBody: "The team has 200 prospects and very little insight. The list identifies potential clients, but research still happens one company at a time.",
      challengeTitle: "The team has 200 prospects. But very little insight",
      challengeHtml: challengeHtml,
      signalsTitle: "What if the team knew what was happening inside those companies?",
      signalsHtml: signalsHtml,
      solutionLede: "An account intelligence workflow that researches target companies, discovers relevant business developments and signals, collects evidence and sources, enriches account records, evaluates possible business implications, and produces actionable account briefs with suggested conversation angles.",
      humanTitle: "How the workflow operates",
      human: ["Prospect list — 200 target companies feed the review", "Research sources — company websites, news articles and job listings, watched for expansion, hiring, funding or restructuring", "Evidence record — each observed development is dated, sourced and recorded", "Account brief — dated evidence linked to a possible implication and a conversation angle; the team reviews the evidence before deciding whether to approach"],
      workflowTitle: "Turning company developments into useful business intelligence",
      workflowSub: "Follow one illustrative account from the prospect list to a reviewable brief. Clay supports company research and evidence collection.",
      phases: [
        { n: "01", label: "Prospect list", note: "200 target companies", steps: [
          { n: "01", t: "Target accounts", d: "Asterline Logistics · Emberwell Technologies · Valecrest Manufacturing + 197 other accounts" }
        ] },
        { n: "02", label: "Research sources", note: "Watch for business changes", steps: [
          { n: "02", t: "Company website", d: "Expansion notice" },
          { n: "03", t: "News articles", d: "Funding and news" },
          { n: "04", t: "Job listings", d: "Hiring activity" }
        ] },
        { n: "03", label: "Evidence record", note: "Dated &amp; sourced", steps: [
          { n: "05", t: "Asterline Logistics", d: "Observed development: announced two new regional distribution sites. Date: Dec 2, 2026. Source: company announcement — regional expansion." }
        ] },
        { n: "04", label: "Account brief", note: "Review for outreach", steps: [
          { n: "06", t: "Implication &amp; angle", d: "Rollout planning or operating process design may be relevant. \u201cHow are you coordinating the rollout across the new locations?\u201d" }
        ] }
      ],
      outputsTitle: "What the team actually receives",
      outputsHtml: outputsHtml,
      valueTitle: "Better-informed business development",
      valueGroups: VAL,
      valueQuote: { text: "Confirm relevance before outreach. These are suggested priorities, not verified opportunities.", note: "Illustrative benefits. No measured improvements or actual deployment claimed." },
      note: DEMO_NOTE + " A development may justify a question; it does not establish a need for consulting services."
    };
  }

  var DEMOS = [demoCareer(), demoRecruitment(), demoOperations(), demoOwners(), demoAccounts()];

  function trackOf(id) {
    for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) return TRACKS[i];
    return null;
  }

  /* ---------------------------------------------------------------- */
  /* deck viewer                                                       */
  /* ---------------------------------------------------------------- */
  function coverSlide(d) {
    return '<div class="deck-slide cover on" role="group" aria-label="Cover">' +
      (d.coverBrand ? '<p style="font:500 10px/1.5 var(--mono);letter-spacing:.22em;text-transform:uppercase;color:var(--blue-soft);margin-bottom:10px">' + d.coverBrand + '</p>' : '') +
      '<span class="dk-k">' + d.coverKicker + '</span>' +
      '<h3 class="dk-t">' + d.deckTitle + '</h3>' +
      '<p class="dk-s">' + d.deckSub + '</p>' +
      (d.coverExtra ? '<div class="dk-body">' + d.coverExtra + '</div>' : '') +
      '<p class="dk-foot">' + d.coverFoot + '</p></div>';
  }

  function slide(k, t, s, body, foot, i) {
    return '<div class="deck-slide" role="group" aria-label="Slide ' + (i + 1) + '" aria-hidden="true">' +
      '<span class="dk-k">' + k + '</span><h3 class="dk-t">' + t + '</h3>' +
      (s ? '<p class="dk-s">' + s + '</p>' : '') +
      '<div class="dk-body">' + body + '</div>' +
      (foot ? '<p class="dk-foot">' + foot + '</p>' : '') + '</div>';
  }

  function deckHTML(d) {
    var slides = [coverSlide(d)];
    var disc = "Solution demonstration — illustrative sample data where shown";
    if (d.slug === "career-intelligence") {
      slides.push(slide("The problem", d.challengeTitle, d.scenarioBody, d.challengeHtml, "Proposed solution demonstration — illustrative scenario · no measured performance claims", 1));
      slides.push(slide("End-to-end workflow", d.workflowTitle, "", d.flowHtml, "Proposed workflow demonstration · no live integrations", 2));
      slides.push(slide("System architecture", d.archTitle, "Sources, agents, orchestration and human review — connectors shown are conceptual, not live integrations.", d.archHtml, "Proposed solution architecture — connectors shown are conceptual, not live integrations", 3));
      slides.push(slide("Illustrative outputs", d.outputsTitle, "", d.outputsHtml, "Companies, people, contacts, scores and drafts on this page are illustrative sample data", 4));
    } else if (d.slug === "recruitment-intelligence") {
      slides.push(slide("The situation", d.challengeTitle, d.scenarioBody, d.challengeHtml, "Illustrative scenario with a sample company — no performance claims implied", 1));
      slides.push(slide("The proposed workflow", d.workflowTitle, d.workflowSub, d.flowHtml, "Illustrative demonstration — the system organizes, extracts, compares and prepares; recruiters decide who advances", 2));
      slides.push(slide("Inside the proposed system", d.archTitle, "Requirements and profiles flow in; organized assessments, supporting evidence and prepared outreach flow out.", d.archHtml, "Proposed-system view for demonstration — capabilities are representative, not a deployed implementation", 3));
      slides.push(slide("The shortlist — illustrative", d.outputsTitle, "Illustrative role: Senior Director of Operations, Northgate Logistics (illustrative requisition #OPS-1187) — the review package the system prepares for the recruiter.", d.outputsHtml, "Candidates, companies and pipeline data are illustrative sample data — representative output for demonstration only", 4));
    } else if (d.slug === "operations-automation") {
      slides.push(slide("The operating problem", d.challengeTitle, "Manual coordination across requests, documents, systems and reporting slows the business down.", d.challengeHtml, "Illustrative demonstration — capabilities described conceptually; no performance claims", 1));
      slides.push(slide("How the system works", d.workflowTitle, "From incoming requests to completed work, with routine actions coordinated automatically and exceptions brought forward for attention.", d.flowHtml, "Illustrative workflow demonstration — process design, not a live deployment", 2));
      slides.push(slide("Under the hood", d.archTitle, "How AI agents, document processing, integrations, task management and reporting fit together.", d.archHtml, "Conceptual reference architecture — illustrative, not a live integration", 3));
      slides.push(slide("What leadership sees", d.outputsTitle, "One screen for requests, assignments, task status, exceptions and executive reporting.", d.outputsHtml, "Illustrative dashboard — sample data for demonstration only; no live system", 4));
    } else if (d.slug === "owner-identification") {
      slides.push(slide("The situation", d.challengeTitle, "Staff manually search multiple sources before making calls, sometimes reaching a manager or employee instead of the owner.", d.challengeHtml, "Illustrative solution. Businesses, people, addresses, numbers and source descriptions shown are illustrative sample data.", 1));
      slides.push(slide("The enriched record", "Build one ownership research record per business", "Enrich the existing list with evidence that connects a potential owner to the correct business and location.", d.recordHtml, "Illustrative solution. Businesses, people, addresses, numbers and source descriptions shown are illustrative sample data.", 2));
      slides.push(slide("The workflow", d.workflowTitle, "A proposed research and review process turns basic listings into evidence-backed prospect intelligence.", d.flowHtml + note("Clay supports the research and organizes the findings in a shared table.") + '<div class="dk-quote"><p style="font-size:12px;font-style:normal">Example transformation: Spoke &amp; Alder Cycles, Queens, NY — owner unknown \u2192 <b>Maya Ortiz &amp; Ben Wu, co-owners</b> — 2 agreeing sources, high confidence, review before calling.</p></div>', "Illustrative solution. Businesses, people, addresses, numbers and source descriptions shown are illustrative sample data.", 3));
      slides.push(slide("The directory", d.outputsTitle, "The team can review the evidence, see what is still uncertain and choose the right next step.", d.outputsHtml, "Illustrative solution. Businesses, people, addresses, numbers and source descriptions shown are illustrative sample data.", 4));
    } else {
      slides.push(slide("The situation", d.challengeTitle, "The list identifies potential clients, but research still happens one company at a time.", d.challengeHtml, "Illustrative case study. Companies, people and data shown are illustrative sample records.", 1));
      slides.push(slide("The signals", d.signalsTitle, "For an operations and change consultancy, these developments may offer a reason to talk.", d.signalsHtml, "Illustrative case study. Companies, people and data shown are illustrative sample records.", 2));
      slides.push(slide("The workflow", d.workflowTitle, "Follow one illustrative account from the prospect list to a reviewable brief.", d.flowHtml + note("Clay supports company research and evidence collection. The team reviews the evidence before deciding whether to approach an account — if no meaningful change appears, monitor."), "Illustrative case study. Companies, people and data shown are illustrative sample records.", 3));
      slides.push(slide("What the team receives", d.outputsTitle, "Each brief links dated evidence to a possible implication and a conversation angle.", d.outputsHtml, "Illustrative reports. Names, events, dates and sources shown are illustrative sample data.", 4));
    }
    var valBody = cols(d.valueGroups.map(function (g) {
      return panel(g.h, ul(g.pts));
    }).join(""), d.valueGroups.length > 2 ? 'grid-template-columns:repeat(auto-fit,minmax(190px,1fr))' : 'grid-template-columns:1fr 1fr') +
      quote(d.valueQuote.text, d.valueQuote.note);
    slides.push(slide("Business value", d.valueTitle, "", valBody, disc, 5));

    var dots = slides.map(function (s, i) {
      return '<button class="dk-dot' + (i === 0 ? ' on' : '') + '" type="button" data-i="' + i + '" aria-label="Go to slide ' + (i + 1) + '"></button>';
    }).join("");

    return '<div class="deck" data-deck="' + d.slug + '">' +
      '<div class="deck-stage">' + slides.join("") + '</div>' +
      '<nav class="deck-nav" aria-label="Presentation controls">' +
      '<span class="dk-count">01 / ' + pad(slides.length) + '</span>' +
      '<div class="deck-dots">' + dots + '</div>' +
      '<div class="deck-btns">' +
      '<button class="dk-prev" type="button" disabled>' + IC.back + 'Prev</button>' +
      '<button class="dk-next" type="button">Next' + IC.arrow + '</button>' +
      '</div></nav></div>';
  }

  function showDeck(deck, i) {
    var slides = qa(".deck-slide", deck);
    if (!slides.length || i < 0 || i >= slides.length) return;
    slides.forEach(function (s, j) {
      s.classList.toggle("on", j === i);
      s.setAttribute("aria-hidden", String(j !== i));
    });
    qa(".dk-dot", deck).forEach(function (dot, j) { dot.classList.toggle("on", j === i); });
    var cnt = q(".dk-count", deck);
    if (cnt) cnt.textContent = pad(i + 1) + " / " + pad(slides.length);
    var prev = q(".dk-prev", deck), next = q(".dk-next", deck);
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === slides.length - 1;
  }

  function checkPdf(d) {
    var path = "assets/presentations/" + d.slug + ".pdf";
    if (!window.fetch) return;
    fetch(path, { method: "HEAD" }).then(function (r) {
      if (!r.ok) return;
      qa(".dk-pdf").forEach(function (a) {
        a.href = path;
        a.classList.remove("hide");
      });
    }).catch(function () { /* file not present — deck remains the viewing experience */ });
  }

  /* ---------------------------------------------------------------- */
  /* views                                                             */
  /* ---------------------------------------------------------------- */
  function splitSection(idx, title, bodyHtml, white, railExtra) {
    return '<div class="sec' + (white ? ' white' : '') + '"><div class="wrap split">' +
      '<div class="rail" data-rv><span class="idx">' + idx + '</span><h2 class="serif dot">' + title + '</h2>' + (railExtra || '') + '</div>' +
      '<div data-rv style="--d:.08s">' + bodyHtml + '</div></div></div>';
  }

  function viewDemosIndex() {
    var blocks = TRACKS.map(function (t) {
      var demos = DEMOS.filter(function (d) { return d.track === t.id; });
      var inner = "";
      if (demos.length) {
        inner = demos.map(function (d) {
          return '<a class="demo-row" href="#/demos/' + d.slug + '" data-rv>' +
            '<span class="dn">' + d.num + '</span>' +
            '<span class="mini-cover" aria-hidden="true"><span class="mc-k">' + (d.coverBrand || 'Solution demonstration') + '</span><span class="mc-t">' + d.shortName + '</span><span class="mc-b"></span></span>' +
            '<div><h3>' + d.shortName + '</h3><p>' + d.rowTagline + '</p></div>' +
            '<div class="df"><span class="tag est">Solution demonstration</span><span class="tag">6-slide presentation</span>' +
            '<span class="go">' + IC.arrow + '</span></div></a>';
        }).join("");
      } else {
        inner = '<div style="margin-bottom:14px"><span class="tag ind">Real case studies — actual professional work</span></div>' +
          '<div class="track-xref">' + t.xref.map(function (x) {
            return '<a href="' + x.href + '">' + x.label + ' ' + IC.arrow + '</a>';
          }).join("") + '</div>';
      }
      return '<div class="track-block">' +
        '<div class="track-head" data-rv><span class="tn">' + t.num + '</span>' +
        '<div><h3>' + t.label + '</h3><p>' + t.blurb + '</p></div></div>' + inner + '</div>';
    }).join("");

    return '<div class="case-head"><div class="wrap">' +
      '<span class="eyebrow" data-rv>Solution Demonstrations</span>' +
      '<h1 data-rv style="--d:.08s">Real work, four disciplines.</h1>' +
      '<p class="lede" data-rv style="--d:.16s">Section I presents the three real case studies from the engagement record. Sections II–IV are interactive demonstrations of real workflows, frameworks and solutions — designed and built as working systems, and presented here through interactive experiences. Where company names, sample records or figures are used to illustrate a workflow, they are disclosed where they appear.</p>' +
      '<div class="tag-row" style="margin-top:24px" data-rv><span class="tag dark">Real case studies — Section I</span><span class="tag dark est">Interactive demonstrations — Sections II–IV</span><span class="tag dark rec">Not deployed systems</span></div>' +
      '</div></div>' +
      '<div class="sec"><div class="wrap">' + blocks +
      '<div class="note" style="margin-top:34px">' + IC.info + '<span>The case studies in Section I represent actual professional work. The demonstrations in Sections II–IV reconstruct real workflows, frameworks and solutions built by T.N.; illustrative company names and sample records used to show how each workflow operates are disclosed where they appear, and none is presented as a client engagement, deployed system, or measured performance result. Independent systems in development live in <a href="#/projects" style="text-decoration:underline">technology</a>.</span></div>' +
      '</div></div>';
  }

  function viewDemo(d) {
    var idx = DEMOS.indexOf(d);
    var prev = DEMOS[(idx - 1 + DEMOS.length) % DEMOS.length];
    var next = DEMOS[(idx + 1) % DEMOS.length];
    var trk = trackOf(d.track);
    var call = d.callBrief;

    var valueHtml = d.valueGroups.map(function (g) {
      return '<div class="vgroup"><h4>' + g.h + '</h4><ul>' + g.pts.map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul></div>';
    }).join("") +
      '<div class="out-quote" style="margin-top:22px">\u201c' + d.valueQuote.text + '\u201d' +
      (d.valueQuote.note ? '<small>' + d.valueQuote.note + '</small>' : '') + '</div>';

    var callHtml = call
      ? splitSection("06 — The first call", "Better preparation for the conversation",
          '<div class="sample-grid">' +
          '<div class="sample-card"><span class="sc-k">Illustrative call brief</span><h5>Spoke &amp; Alder Cycles — Maya Ortiz and Ben Wu</h5>' + conf("Likely co-owners", "high") +
          '<p style="margin-top:12px">' + call.context + '</p></div>' +
          '<div class="sample-card"><span class="sc-k">A more informed opening</span>' +
          '<div class="out-quote" style="background:var(--ivory-2);color:var(--ink);padding:14px 16px">\u201c' + call.opening.replace(/^\u201c|\u201d$/g, "") + '\u201d</div>' +
          '<p style="margin-top:12px">' + call.caution + '</p></div></div>', true)
      : "";

    var signals = d.signalsHtml
      ? splitSection("03 — The signals", d.signalsTitle, d.signalsHtml, false)
      : "";

    return '<div class="case-head dhero"><div class="wrap">' +
      '<a class="crumb" href="#/demos">' + IC.back + 'All demonstrations</a>' +
      '<span class="trk" data-rv>' + (trk ? trk.label + ' · ' : '') + 'Demonstration ' + d.num + '</span>' +
      '<h1 data-rv style="--d:.08s">' + d.name + '</h1>' +
      '<p class="lede" data-rv style="--d:.16s">' + d.rowTagline + '</p>' +
      '<div class="tag-row" data-rv style="--d:.22s"><span class="tag dark est">Interactive solution demonstration</span><span class="tag dark">Real workflow · illustrative sample data where shown</span><span class="tag dark rec">Not a client engagement or deployed system</span></div>' +
      '</div></div>' +

      splitSection("01 — The scenario", "The business situation",
        '<p class="lede" style="font-size:1.04rem">' + d.scenarioLede + '</p>' +
        '<p style="margin-top:14px">' + d.scenarioBody + '</p>') +

      splitSection("02 — The challenge", d.challengeTitle, outwrap(d.challengeHtml), true) +

      signals +

      splitSection(signals ? "04" : "03", "The proposed solution",
        '<p class="lede" style="font-size:1.04rem">' + d.solutionLede + '</p>' +
        '<div class="human-box" style="margin-top:26px"><h4>' + d.humanTitle + '</h4><ol>' +
        d.human.map(function (h) { return '<li>' + h + '</li>'; }).join("") + '</ol></div>', !signals) +

      splitSection(signals ? "05" : "04", d.workflowTitle,
        '<p class="lede" style="font-size:1.02rem">' + d.workflowSub + '</p>' +
        '<div style="margin-top:24px">' + wfPage(d.phases) + '</div>', !!signals) +

      (d.archHtml ? splitSection(signals ? "06" : "05", d.archTitle, outwrap(d.archHtml), !signals) : "") +

      splitSection(signals ? "07" : "06", d.outputsTitle, outwrap(d.outputsHtml), !!signals,
        '<p>Outputs rendered from the source presentation, with illustrative sample data disclosed where used.</p>') +

      callHtml +

      splitSection(call ? "07" : (signals ? "08" : "07"), d.valueTitle, valueHtml, !(call || signals)) +

      '<div class="sec white"><div class="wrap">' +
      '<div class="split" style="margin-bottom:clamp(24px,4vw,40px)"><div class="rail" data-rv>' +
      '<span class="idx">Presentation</span><h2 class="serif dot">The complete demonstration</h2>' +
      '<p>The original six-slide presentation, reconstructed for web viewing with all content, examples and source notes intact.</p></div>' +
      '<div data-rv style="--d:.1s"><div class="deck-tools">' +
      '<a class="btn sm ghost dk-pdf hide" href="#" download>' + IC.dl + 'Download original (PDF)</a>' +
      '<div class="note">' + IC.info + '<span>If the original PDF has been published alongside this portfolio, a download action appears here automatically.</span></div>' +
      '</div></div></div>' +
      '<div data-rv>' + deckHTML(d) + '</div>' +
      '<div class="note" style="margin-top:22px">' + IC.info + '<span>' + d.note + '</span></div>' +
      '</div></div>' +

      '<div class="sec"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px">' +
      '<a class="tlink" href="#/demos/' + prev.slug + '">' + IC.back + prev.shortName + '</a>' +
      '<a class="tlink" href="#/demos">All demonstrations</a>' +
      '<a class="tlink" href="#/demos/' + next.slug + '">' + next.shortName + ' ' + IC.arrow + '</a>' +
      '</div></div>';
  }

  /* ---------------------------------------------------------------- */
  /* home band                                                         */
  /* ---------------------------------------------------------------- */
  function homeBandHtml() {
    var rows = DEMOS.map(function (d) {
      var trk = trackOf(d.track);
      return '<a class="demorow" href="#/demos/' + d.slug + '" data-rv>' +
        '<span class="dn">' + d.num + '</span>' +
        '<div><h3>' + d.shortName + '</h3><p>' + d.rowTagline + '</p></div>' +
        '<span class="dt">' + (trk ? trk.label.replace(/&amp;/g, "&amp;") : "") + '</span>' +
        '<span class="go">' + IC.arrow + '</span></a>';
    }).join("");
    return '<div class="wrap">' +
      '<div class="band-head" data-rv><div>' +
      '<span class="eyebrow" style="color:var(--blue-soft)">Solution demonstrations</span>' +
      '<h2 class="serif dot" style="margin-top:12px">Five solution demonstrations, four disciplines</h2></div>' +
      '<span class="tag dark est">Real workflows · illustrative sample data</span></div>' +
      '<div class="demoband-rows">' + rows + '</div>' +
      '<div class="note">' + IC.info + '<span>Interactive demonstrations of real workflows and frameworks. Company names and sample records used to illustrate them are disclosed where they appear, and none is presented as a client engagement or deployed system. The real engagement work lives in the <a href="#/work" style="text-decoration:underline">case studies</a>.</span></div>' +
      '<div style="margin-top:28px"><a class="btn blue" href="#/demos">Explore the demonstrations ' + IC.arrow + '</a></div>' +
      '</div>';
  }

  function injectHome() {
    var home = q("#view-home");
    if (!home || !home.firstChild || q("#demoBand", home)) return;
    var anchor = q(".simfeat", home);
    var band = doc.createElement("div");
    band.className = "sec demoband";
    band.id = "demoBand";
    band.innerHTML = homeBandHtml();
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(band, anchor);
    else home.appendChild(band);
    observe(band);
  }

  /* ---------------------------------------------------------------- */
  /* navigation & footer integration                                   */
  /* ---------------------------------------------------------------- */
  function injectNav() {
    var nav = q("#primaryNav");
    if (nav && !q('[data-nav="demos"]', nav)) {
      var contact = nav.querySelector("a.btn");
      var a = doc.createElement("a");
      a.href = "#/demos";
      a.dataset.nav = "demos";
      a.textContent = "Demonstrations";
      nav.insertBefore(a, contact || null);
    }
    var mob = q("#mmenuLinks");
    if (mob && !q('[data-nav="demos"]', mob)) {
      var sim = mob.querySelector('[data-nav="simulation"] .n');
      var con = mob.querySelector('[data-nav="contact"] .n');
      if (sim) sim.textContent = "07";
      if (con) con.textContent = "08";
      var ref = mob.querySelector('[data-nav="projects"]');
      var a2 = doc.createElement("a");
      a2.className = "big";
      a2.href = "#/demos";
      a2.dataset.nav = "demos";
      a2.innerHTML = '<span class="n">06</span>Solution Demonstrations';
      if (ref && ref.nextSibling) mob.insertBefore(a2, ref.nextSibling);
      else mob.appendChild(a2);
    }
    var foot = q("#footerBody .f-grid");
    if (foot && !q('.f-grid a[href="#/demos"]', foot)) {
      var workCol = foot.children[2];
      if (workCol) {
        var fa = doc.createElement("a");
        fa.href = "#/demos";
        fa.textContent = "Solution demonstrations";
        workCol.appendChild(fa);
      }
    }
  }

  /* ---------------------------------------------------------------- */
  /* reveal observer                                                   */
  /* ---------------------------------------------------------------- */
  var revealIO = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12 }) : null;

  function observe(scope) {
    qa("[data-rv]", scope).forEach(function (el) {
      if (el.dataset.drvd) return;
      el.dataset.drvd = "1";
      if (revealIO) revealIO.observe(el); else el.classList.add("in");
    });
  }

  /* ---------------------------------------------------------------- */
  /* deck interactions (delegated)                                     */
  /* ---------------------------------------------------------------- */
  doc.addEventListener("click", function (e) {
    var deck = e.target.closest(".deck");
    if (!deck) return;
    var slides = qa(".deck-slide", deck);
    var i = 0;
    slides.forEach(function (s, j) { if (s.classList.contains("on")) i = j; });
    if (e.target.closest(".dk-next")) showDeck(deck, i + 1);
    else if (e.target.closest(".dk-prev")) showDeck(deck, i - 1);
    else {
      var dot = e.target.closest(".dk-dot");
      if (dot) showDeck(deck, parseInt(dot.dataset.i, 10));
    }
  });

  doc.addEventListener("keydown", function (e) {
    var deck = e.target.closest && e.target.closest(".deck");
    if (!deck) return;
    var slides = qa(".deck-slide", deck);
    var i = 0;
    slides.forEach(function (s, j) { if (s.classList.contains("on")) i = j; });
    if (e.key === "ArrowRight") { e.preventDefault(); showDeck(deck, i + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); showDeck(deck, i - 1); }
  });

  /* ---------------------------------------------------------------- */
  /* router extension                                                  */
  /* ---------------------------------------------------------------- */
  function parseDemos() {
    var h = window.location.hash.replace(/^#\/?/, "").replace(/\/$/, "");
    if (h === "demos") return { view: "demos" };
    var parts = h.split("/");
    if (parts[0] === "demos" && parts[1]) return { view: "demo", slug: parts[1] };
    return null;
  }

  function ensureHost() {
    var host = q("#view-demos");
    if (!host) {
      host = doc.createElement("section");
      host.className = "view";
      host.id = "view-demos";
      var main = q("main");
      (main || doc.body).appendChild(host);
    }
    return host;
  }

  function routeDemos() {
    var r = parseDemos();
    var h = window.location.hash.replace(/^#\/?/, "");
    if (!r) {
      if (h === "" || h === "home") injectHome();
      return;
    }
    var host = ensureHost();
    var html, title;

    if (r.view === "demos") {
      html = viewDemosIndex();
      title = "Solution Demonstrations — T.N.";
    } else {
      var d = null;
      DEMOS.forEach(function (x) { if (x.slug === r.slug) d = x; });
      if (!d) { window.location.replace("#/demos"); return; }
      html = viewDemo(d);
      title = d.shortName.replace(/&amp;/g, "&") + " — T.N. Demonstrations";
    }

    host.innerHTML = html;
    qa(".view").forEach(function (v) { v.classList.toggle("active", v === host); });
    qa("[data-nav]").forEach(function (a) { a.classList.toggle("on", a.dataset.nav === "demos"); });

    doc.body.classList.remove("menu-open");
    var mb = q("#menuBtn");
    if (mb) mb.setAttribute("aria-expanded", "false");

    doc.title = title;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    observe(host);

    if (r.view === "demo") {
      DEMOS.forEach(function (x) { if (x.slug === r.slug) checkPdf(x); });
    }
  }

  /* ---------------------------------------------------------------- */
  /* supplemental styles (page-level scaling of deck components)       */
  /* ---------------------------------------------------------------- */
  var css = doc.createElement("style");
  css.textContent =
    ".outwrap{border:1px solid var(--line);border-radius:4px;background:var(--paper);padding:clamp(16px,2.6vw,26px);box-shadow:var(--shadow)}" +
    ".outwrap .dk-table{font-size:12.5px}.outwrap .dk-table th{padding:10px 12px;font-size:10px}.outwrap .dk-table td{padding:11px 12px}" +
    ".outwrap .dk-row b{font-size:13.5px}.outwrap .dk-row span{font-size:12.5px}" +
    ".outwrap .dk-card h5{font-size:13.5px}.outwrap .dk-card p,.outwrap .dk-card .angle{font-size:12px}" +
    ".outwrap .dk-panel p{font-size:13px}.outwrap .dk-panel li{font-size:12.5px}.outwrap .dk-panel h5{font-size:11px}" +
    ".outwrap .dk-stat .v{font-size:2rem}.outwrap .dk-stat .l{font-size:10.5px}" +
    ".outwrap .dk-chips span{font-size:12px;padding:8px 12px}.outwrap .dk-quote p{font-size:15px}" +
    ".dk-card .lab{font:500 8.5px/1.4 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--brass);display:block;margin:8px 0 3px}" +
    ".conf.unrated{background:rgba(13,25,50,.06);color:var(--mut)}" +
    ".dk-card .fit{float:right;margin-left:8px}";
  doc.head.appendChild(css);

  /* ---------------------------------------------------------------- */
  /* boot                                                              */
  /* ---------------------------------------------------------------- */
  injectNav();
  routeDemos();
  window.addEventListener("hashchange", routeDemos);

  /* safety net: reveal anything already on screen if the observer is slow */
  setTimeout(function () {
    qa("#view-demos [data-rv]:not(.in), #demoBand [data-rv]:not(.in)").forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
    });
  }, 1500);
})();
