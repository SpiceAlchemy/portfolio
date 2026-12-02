/* ==================================================================
   EXECUTIVE PORTFOLIO — APPLICATION LAYER
   ------------------------------------------------------------------
   Hash router + renderers. All editorial content comes from
   assets/js/config.js; this file is presentation and behaviour only.
   No build step, no dependencies, GitHub Pages friendly.
   ================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var doc = document;

  function q(sel, root) { return (root || doc).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }

  var IC = {
    arrow: '<svg class="i" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg>',
    back: '<svg class="i" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M14 8H3M7 3.5 2.5 8 7 12.5"/></svg>',
    check: '<svg class="i" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5"/></svg>',
    info: '<svg class="i" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="8" cy="8" r="6.4"/><path d="M8 7.2v3.6M8 5.2v.1"/></svg>',
    print: '<svg class="i" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4.5 6V2.5h7V6M4.5 9.5h7V13.5h-7zM2.5 12H2V6h12v6h-.5"/></svg>',
    copy: '<svg class="i" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="1"/><path d="M11 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1"/></svg>',
    mail: '<svg class="i" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1.8" y="3" width="12.4" height="10" rx="1"/><path d="m2.5 4.5 5.5 4 5.5-4"/></svg>',
    ext: '<svg class="i" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>',
    play: '<svg class="i" viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7 4.8v10.4L16 10z"/></svg>'
  };

  /* ---------------------------------------------------------------- */
  /* route table                                                       */
  /* ---------------------------------------------------------------- */
  var STATIC = {
    home: { title: "Building better businesses. — T.N. Executive Portfolio", render: viewHome },
    profile: { title: "Executive Profile — T.N.", render: viewProfile },
    competencies: { title: "Leadership Competencies — T.N.", render: viewCompetencies },
    experience: { title: "Professional Experience — T.N.", render: viewExperience },
    work: { title: "Case Studies — T.N.", render: viewCaseIndex, nav: "work" },
    projects: { title: "Technology Projects — T.N.", render: viewProjects, nav: "projects" },
    simulation: { title: "$10M Strategy Simulation — T.N.", render: viewSimulation, nav: "simulation" },
    contact: { title: "Contact — T.N.", render: viewContact, nav: "contact" }
  };

  var activeView = null;
  var firstRender = true;

  /* ---------------------------------------------------------------- */
  /* shared fragments                                                  */
  /* ---------------------------------------------------------------- */
  function splitSection(idx, title, bodyHtml, railExtra) {
    return '<div class="sec"><div class="wrap split">' +
      '<div class="rail" data-rv><span class="idx">' + idx + '</span><h2 class="serif dot">' + title + '</h2>' + (railExtra || '') + '</div>' +
      '<div data-rv style="--d:.08s">' + bodyHtml + '</div>' +
      '</div></div>';
  }

  function altSection(idx, title, bodyHtml, railExtra) {
    return '<div class="sec white"><div class="wrap split">' +
      '<div class="rail" data-rv><span class="idx">' + idx + '</span><h2 class="serif dot">' + title + '</h2>' + (railExtra || '') + '</div>' +
      '<div data-rv style="--d:.08s">' + bodyHtml + '</div>' +
      '</div></div>';
  }

  function noteBlock(text, tone) {
    return '<div class="note' + (tone === "warn" ? " warn" : "") + '" style="margin-top:26px">' + IC.info + '<span>' + text + '</span></div>';
  }

  function tagRow(tags) {
    if (!tags || !tags.length) return "";
    return '<div class="tag-row" style="margin-top:22px">' + tags.map(function (t) {
      return '<span class="tag ' + (t.cls || "") + '">' + t.t + '</span>';
    }).join("") + '</div>';
  }

  function pageHead(o) {
    return '<div class="case-head"><div class="wrap">' +
      (o.crumb ? '<a class="crumb" href="' + o.crumb.href + '">' + IC.back + o.crumb.label + '</a>' : '') +
      '<span class="eyebrow" data-rv>' + o.kicker + '</span>' +
      '<h1 data-rv style="--d:.08s">' + o.title + '</h1>' +
      (o.meta ? '<div class="meta" data-rv style="--d:.14s">' + o.meta.map(function (m) { return '<span>' + m + '</span>'; }).join("") + '</div>' : '') +
      '<p class="lede" data-rv style="--d:.2s">' + o.lede + '</p>' +
      tagRow((o.tags || []).map(function (t) { return { t: t.t, cls: "dark " + (t.cls || "") }; })) +
      (o.tools ? '<div class="case-tools no-print" data-rv style="--d:.26s">' + o.tools + '</div>' : '') +
      '</div></div>';
  }

  /* ---------------------------------------------------------------- */
  /* diagram builders                                                  */
  /* ---------------------------------------------------------------- */
  var DIAGRAMS = {

    compareToggle: function (d) {
      var pairs = d.pairs.map(function (p) {
        return '<div class="bf-pair">' +
          '<div class="dnode"><b>' + p.from.t + '</b>' + p.from.d + '</div>' +
          '<span class="fa">' + IC.arrow + '</span>' +
          '<div class="dnode ghost"><b>' + p.to.t + '</b>' + p.to.d + '</div>' +
          '</div>';
      }).join("");

      var after = '<div class="vflow">' +
        '<div class="row">' + d.channels.map(function (c) { return '<div class="dnode" style="text-align:center"><b>' + c + '</b></div>'; }).join("") + '</div>' +
        '<div class="varrow"><span class="vl">All channels unified</span><svg class="i" style="display:inline;vertical-align:middle" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 2v11M3.5 9 8 13.5 12.5 9"/></svg></div>' +
        '<div class="dnode hub" style="max-width:520px;width:100%"><b>' + d.hub.t + '</b>' + d.hub.d + '</div>' +
        '<div class="varrow"><svg class="i" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 2v11M3.5 9 8 13.5 12.5 9"/></svg></div>' +
        '<div class="row" style="grid-template-columns:repeat(2,1fr)">' +
        d.outputs.map(function (o) { return '<div class="dnode acc"><b>' + o.t + '</b>' + o.d + '</div>'; }).join("") +
        '</div></div>';

      return '<div class="ba" data-state="before">' +
        '<div class="ba-bar no-print"><div class="seg" role="group" aria-label="Toggle operating model state">' +
        '<button class="ba-btn" type="button" data-state="before" aria-pressed="true">Before</button>' +
        '<button class="ba-btn" type="button" data-state="after" aria-pressed="false">After</button>' +
        '</div></div>' +
        '<div class="ba-layers">' +
        '<div class="ba-layer before"><div class="diagram">' +
        '<div class="d-cap"><div><div class="t">' + d.beforeTitle + '</div><div class="s">' + d.beforeSub + '</div></div><span class="tag rec">Reconstructed</span></div>' +
        '<div class="bf-pairs">' + pairs + '</div><p class="bf-note">' + d.beforeNote + '</p></div></div>' +
        '<div class="ba-layer after"><div class="diagram">' +
        '<div class="d-cap"><div><div class="t">' + d.afterTitle + '</div><div class="s">' + d.afterSub + '</div></div><span class="tag rec">Reconstructed</span></div>' +
        after + '</div></div>' +
        '</div></div>';
    },

    flow3: function (d) {
      var arrow = '<div class="farrow"><svg class="i" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 12h17M14 5.5 20.5 12 14 18.5"/></svg></div>';
      var cols = d.columns.map(function (c) {
        return '<div class="fcol"><span class="fh">' + c.h + '</span>' + c.items.map(function (i) {
          return '<div class="dnode' + (c.h.indexOf("Reconciliation") === 0 ? " acc" : "") + '"><b>' + i.t + '</b>' + (i.d ? i.d : "") + '</div>';
        }).join("") + '</div>';
      });
      return '<div class="diagram">' +
        '<div class="d-cap"><div><div class="t">' + d.title + '</div><div class="s">' + d.sub + '</div></div><span class="tag rec">Reconstructed</span></div>' +
        '<div class="flow3">' + cols[0] + arrow + cols[1] + arrow + cols[2] + '</div></div>';
    },

    steps: function (d) {
      return '<div class="diagram">' +
        '<div class="d-cap"><div><div class="t">' + d.title + '</div><div class="s">' + d.sub + '</div></div><span class="tag rec">Reconstructed</span></div>' +
        '<div class="steps">' + d.items.map(function (s, i) {
          var n = (i + 1 < 10 ? "0" : "") + (i + 1);
          return '<div class="step"><span class="sn">' + n + '</span><b>' + s.t + '</b><p>' + s.d + '</p></div>';
        }).join("") + '</div></div>';
    },

    org: function (d) {
      return '<div class="diagram">' +
        '<div class="d-cap"><div><div class="t">' + d.title + '</div><div class="s">' + d.sub + '</div></div><span class="tag rec">Reconstructed</span></div>' +
        '<div class="org">' +
        '<div class="o-node top"><b>' + d.top.t + '</b><span>' + d.top.d + '</span></div>' +
        '<div class="o-vline"></div>' +
        '<div class="o-node lead"><b>' + d.lead.t + '</b><span>' + d.lead.d + '</span></div>' +
        '<div class="o-vline"></div>' +
        '<div class="org-branches">' + d.branches.map(function (b) {
          return '<div class="o-node"><b>' + b.t + '</b><span>' + b.d + '</span></div>';
        }).join("") + '</div>' +
        '<p class="org-note">' + d.note + '</p></div></div>';
    },

    hub: function (d) {
      var W = 860, H = 560, cx = 430, cy = 285, rx = 306, ry = 222;
      var n = d.nodes.length;
      var nodes = d.nodes.map(function (label, i) {
        var ang = (-90 + (360 / n) * i) * Math.PI / 180;
        var x = cx + rx * Math.cos(ang), y = cy + ry * Math.sin(ang);
        var w = 180, h = 44;
        return { label: label, x: x, y: y, w: w, h: h };
      });
      var lines = nodes.map(function (p) {
        return '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '" stroke="rgba(13,27,51,.22)" stroke-width="1.1"/>';
      }).join("");
      var boxes = nodes.map(function (p) {
        var x = p.x - p.w / 2, y = p.y - p.h / 2;
        return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + p.w + '" height="' + p.h + '" fill="#F5F1E8" stroke="rgba(13,27,51,.35)"/>' +
          '<text x="' + p.x.toFixed(1) + '" y="' + (p.y + 4).toFixed(1) + '" text-anchor="middle" font-family="Archivo,sans-serif" font-size="12" fill="#0A1730">' + p.label + '</text>';
      }).join("");
      return '<div class="diagram">' +
        '<div class="d-cap"><div><div class="t">' + d.title + '</div><div class="s">' + d.sub + '</div></div><span class="tag rec">Reconstructed</span></div>' +
        '<div class="svg-scroll"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + d.title + '">' +
        '<g>' + lines + '</g>' +
        '<rect x="' + (cx - 140) + '" y="' + (cy - 47) + '" width="280" height="94" fill="#FFFFFF" stroke="#2B55E0" stroke-width="1.6"/>' +
        '<text x="' + cx + '" y="' + (cy - 9) + '" text-anchor="middle" font-family="Fraunces,serif" font-size="17" font-weight="500" fill="#0A1730">' + d.hub.t + '</text>' +
        '<text x="' + cx + '" y="' + (cy + 15) + '" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="9" letter-spacing="1" fill="#6C7488">' + d.hub.d + '</text>' +
        boxes + '</svg></div></div>';
    },

    tier: function (d) {
      return '<div class="diagram">' +
        '<div class="d-cap"><div><div class="t">' + d.title + '</div><div class="s">' + d.sub + '</div></div><span class="tag rec">Reconstructed</span></div>' +
        '<div class="tier">' + d.rows.map(function (r) {
          return '<div class="trow"><div class="tl">' + r.tl + '</div><div class="tbar ' + r.cls + '"><b>' + r.t + '</b><span class="chip">' + r.chip + '</span></div></div>';
        }).join("") + '</div></div>';
    },

    compare: function (d) {
      function col(c, cls) {
        return '<div class="cmp-col ' + cls + '"><h4>' + c.title + '</h4><span class="cs">' + c.sub + '</span>' +
          c.items.map(function (it, i) {
            return '<div class="ci"><span class="k">' + (i + 1 < 10 ? "0" : "") + (i + 1) + '</span><span><b>' + it.t + '</b>' + it.d + '</span></div>';
          }).join("") + '</div>';
      }
      return '<div class="cmp">' + col(d.before, "before") + col(d.after, "after") + '</div>';
    },

    layers: function (d) {
      return '<div class="diagram">' +
        '<div class="d-cap"><div><div class="t">' + d.title + '</div><div class="s">' + d.sub + '</div></div><span class="tag">Architecture</span></div>' +
        d.layers.map(function (l) {
          return '<div class="arch-layer"><span class="lh">' + l.layer + '</span>' +
            l.items.map(function (i) { return '<span>' + i + '</span>'; }).join("") + '</div>';
        }).join("") +
        (d.note ? '<p class="bf-note" style="text-align:left;margin-top:18px">' + d.note + '</p>' : "") +
        '</div>';
    },

    agents: function (d) {
      var xs = [16, 164, 312, 460, 608], w = 136, h = 52;
      var rowY = [56, 176];
      var order = [
        { i: 0, x: xs[0], y: rowY[0] }, { i: 1, x: xs[1], y: rowY[0] }, { i: 2, x: xs[2], y: rowY[0] },
        { i: 3, x: xs[3], y: rowY[0] }, { i: 4, x: xs[4], y: rowY[0] },
        { i: 5, x: xs[4], y: rowY[1] }, { i: 6, x: xs[3], y: rowY[1] }, { i: 7, x: xs[2], y: rowY[1] },
        { i: 8, x: xs[1], y: rowY[1] }, { i: 9, x: xs[0], y: rowY[1] }
      ];
      var defs = '<defs><marker id="agentArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#8FA6F0"/></marker></defs>';
      var links = "";
      for (var k = 0; k < order.length - 1; k++) {
        var a = order[k], b = order[k + 1];
        if (a.y === b.y) {
          var x1 = a.x < b.x ? a.x + w + 3 : a.x - 3;
          var x2 = a.x < b.x ? b.x - 3 : b.x + w + 3;
          links += '<line class="lane" x1="' + x1 + '" y1="' + (a.y + h / 2) + '" x2="' + x2 + '" y2="' + (a.y + h / 2) + '" marker-end="url(#agentArrow)"/>';
        } else {
          links += '<line class="lane" x1="' + (a.x + w / 2) + '" y1="' + (a.y + h + 2) + '" x2="' + (b.x + w / 2) + '" y2="' + (b.y - 2) + '" marker-end="url(#agentArrow)"/>';
        }
      }
      var nodes = d.agents.map(function (ag, i) {
        var p = order[i];
        var gate = ag.gate
          ? '<circle cx="' + (p.x + w - 10) + '" cy="' + (p.y + 10) + '" r="6.5" fill="#2B55E0"/>' +
            '<path d="M' + (p.x + w - 13) + ' ' + (p.y + 10) + ' l2.2 2.2 4-4.4" fill="none" stroke="#fff" stroke-width="1.4"/>'
          : "";
        return '<g class="ag" data-agent="' + ag.id + '" tabindex="0" role="button" aria-label="Agent ' + ag.n + ': ' + ag.name + '">' +
          '<rect x="' + p.x + '" y="' + p.y + '" width="' + w + '" height="' + h + '" rx="2"/>' +
          '<text class="an" x="' + (p.x + 12) + '" y="' + (p.y + 18) + '">' + ag.n + '</text>' +
          '<text class="at" x="' + (p.x + 12) + '" y="' + (p.y + 35) + '">' + ag.name + '</text>' +
          gate + '</g>';
      }).join("");

      return '<div class="agentmap">' +
        '<div class="diagram">' +
        '<div class="d-cap"><div><div class="t">Agent architecture — ten functions, one shared record</div><div class="s">Select any agent to inspect its responsibility, inputs and outputs</div></div><span class="tag ind">Conceptual architecture</span></div>' +
        '<svg class="agentsvg" viewBox="0 0 760 440" role="group" aria-label="Agentic recruitment architecture">' + defs + links +
        '<rect class="band" x="16" y="258" width="728" height="50" rx="2"/>' +
        '<text class="blab" x="32" y="280">SHARED KNOWLEDGE &amp; RECORDS</text>' +
        '<text x="32" y="296" font-family="Archivo,sans-serif" font-size="10.5" fill="#6C7488">Every agent reads and writes one candidate record — profile, scorecard, evidence and pipeline state.</text>' +
        nodes +
        '<text class="blab" x="16" y="340">HUMAN APPROVAL CHECKPOINTS</text>' +
        '<circle cx="24" cy="358" r="6.5" fill="#2B55E0"/><path d="M21 358 l2.2 2.2 4-4.4" fill="none" stroke="#fff" stroke-width="1.4"/>' +
        '<text x="38" y="362" font-family="Archivo,sans-serif" font-size="10.5" fill="#6C7488">Intake · Calibration · Shortlist · Outreach · Debrief · Offer — a human confirms before the pipeline advances.</text>' +
        '<text class="blab" x="16" y="404">ACCOUNTABILITY</text>' +
        '<text x="16" y="422" font-family="Archivo,sans-serif" font-size="10.5" fill="#6C7488">Agents propose and evidence; the hiring manager decides. No agent holds offer authority.</text>' +
        '</svg></div>' +
        '<div class="agentpanel" id="agentPanel" aria-live="polite"></div>' +
        '</div>';
    }
  };

  function renderDiagram(build, data) {
    var fn = DIAGRAMS[build];
    return fn ? fn(data) : "";
  }

  /* ---------------------------------------------------------------- */
  /* section renderers                                                 */
  /* ---------------------------------------------------------------- */
  function renderSection(s) {
    if (s.k === "prose") {
      var html = (s.lede ? '<p class="lede" style="font-size:1.02rem">' + s.lede + '</p>' : '') +
        s.body.map(function (p) { return '<p>' + p + '</p>'; }).join("") +
        (s.list ? '<ul class="cklist" style="margin-top:22px">' + s.list.map(function (li) {
          return '<li>' + IC.check + li + '</li>';
        }).join("") + '</ul>' : "");
      return '<div class="sec"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2></div>' +
        '<div class="cbody" data-rv style="--d:.08s">' + html + '</div></div></div>';
    }

    if (s.k === "stats") {
      var items = s.items.map(function (it, i) {
        return '<div class="s"><span class="v">' + it.v + (it.sup ? '<sup>' + it.sup + '</sup>' : '') + '</span><span class="l">' + it.l + '</span></div>';
      }).join("");
      return '<div class="sec white"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2></div>' +
        '<div data-rv style="--d:.08s">' + (s.lede ? '<p class="lede" style="font-size:1.02rem">' + s.lede + '</p>' : '') +
        '<div class="sstrip">' + items + '</div>' +
        (s.note ? noteBlock(s.note.text || s.note, s.note.tone) : "") + '</div></div></div>';
    }

    if (s.k === "cards") {
      var cards = s.items.map(function (c) {
        return '<div class="dnode' + (s.ghost ? " ghost" : " acc") + '"><b>' + c.t + '</b>' + c.d + '</div>';
      }).join("");
      return '<div class="sec"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2></div>' +
        '<div data-rv style="--d:.08s"><div class="ph-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">' + cards + '</div>' +
        (s.note ? noteBlock(s.note.text || s.note, s.note.tone) : "") + '</div></div></div>';
    }

    if (s.k === "checklist") {
      return '<div class="sec white"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2></div>' +
        '<div class="cbody" data-rv style="--d:.08s"><ul class="cklist">' + s.items.map(function (i) {
          return '<li>' + IC.check + i + '</li>';
        }).join("") + '</ul>' + (s.note ? noteBlock(s.note.text || s.note, s.note.tone) : "") + '</div></div></div>';
    }

    if (s.k === "numbered") {
      var groups = s.groups.map(function (g) {
        return '<div class="igroup"><span class="gk">' + g.gk + '</span><h4>' + g.h + '</h4><ol class="numlist">' +
          g.items.map(function (i, n) {
            return '<li><span class="n">' + (n + 1) + '.</span><span>' + i + '</span></li>';
          }).join("") + '</ol></div>';
      }).join("");
      return '<div class="sec"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2></div>' +
        '<div data-rv style="--d:.08s">' + groups + '</div></div></div>';
    }

    if (s.k === "blocks6") {
      return '<div class="sec"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2>' +
        (s.lede ? '<p>' + s.lede + '</p>' : '') + '</div>' +
        '<div data-rv style="--d:.08s"><div class="blocks6">' + s.items.map(function (b) {
          return '<div class="blk"><span class="bn">' + b.n + '</span><h4>' + b.t + '</h4><p>' + b.d + '</p>' +
            '<ul>' + b.pts.map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul></div>';
        }).join("") + '</div></div></div></div>';
    }

    if (s.k === "diagram") {
      var dg = renderDiagram(s.build, s.data);
      var cta = s.data && s.data.cta ? '<p style="margin-top:18px"><a class="tlink" href="' + s.data.cta.href + '">' + s.data.cta.label + ' ' + IC.arrow + '</a></p>' : "";
      var inner = s.build === "compare" || s.build === "blocks6" ? dg : '<div class="diagram-holder">' + dg + '</div>';
      return '<div class="sec white"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2>' +
        (s.lede ? '<p>' + s.lede + '</p>' : '') + '</div>' +
        '<div data-rv style="--d:.08s">' + inner + cta + '</div></div></div>';
    }

    if (s.k === "charts") {
      var charts = s.charts.map(function (c, i) {
        var body = "";
        var cap = '<div class="d-cap"><div><div class="t">' + c.title + '</div><div class="s">' + c.sub + '</div></div><span class="tag rec">Reconstructed</span></div>';
        if (c.kind === "bars") {
          body = '<div class="cb"' + (c.small ? ' style="height:210px"' : '') + '>' + c.bars.map(function (b) {
            return '<div class="cbar"><span class="cv">' + b.v + '</span><div class="bar ' + (b.cls || "") + '" style="--h:' + b.h + '%"></div></div>';
          }).join("") + '</div>' +
            '<div class="cbx">' + c.labels.map(function (l) { return '<div>' + l + '</div>'; }).join("") + '</div>';
        } else if (c.kind === "track") {
          body = '<div class="track-wrap"><div class="track">' +
            '<span class="mlab" style="left:' + c.mark.left + '">' + c.mark.label + '</span>' +
            '<span class="mark" style="left:' + c.mark.left + '"></span>' +
            '<div class="base"></div>' +
            '<div class="fill" style="--w:' + c.fill.w + '"><span class="alab" style="left:' + c.fill.w + '">' + c.fill.label + '</span></div>' +
            '</div><div class="tscale">' + c.scale.map(function (s2) { return '<span>' + s2 + '</span>'; }).join("") + '</div></div>';
        } else if (c.kind === "range") {
          body = '<div class="range">' + c.rows.map(function (r) {
            return '<div class="rrow"><div class="rl">' + r.label + '</div><div class="rbar"><div class="b ' + r.cls + '" style="left:' + r.left + '%;width:' + r.width + '%"></div></div></div>';
          }).join("") + '</div>';
        }
        return '<div class="diagram chart" data-rv' + (i % 2 ? ' style="--d:.1s"' : '') + '>' + cap + body +
          (c.delta ? '<span class="delta">' + c.delta + '</span>' : '') + '</div>';
      }).join("");

      var miles = s.milestones ? '<div class="mstrip" data-rv style="margin-top:26px">' + s.milestones.map(function (m) {
        return '<div class="mrow"><span class="mv">' + m.v + '</span><p>' + m.d + '</p></div>';
      }).join("") + '</div>' : "";

      return '<div class="sec white"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2>' +
        (s.lede ? '<p>' + s.lede + '</p>' : '') + '</div>' +
        '<div data-rv style="--d:.08s"><div class="chart-grid">' + charts + '</div>' + miles +
        (s.note ? noteBlock(s.note.text || s.note, s.note.tone) : "") + '</div></div></div>';
    }

    if (s.k === "evidence") {
      var chips = s.pillars.map(function (id) {
        var p = pillarById(id);
        if (!p) return "";
        return '<a href="#/competencies" data-pillar-jump="' + p.id + '"><span class="n">' + p.num + '</span>' + p.name + '</a>';
      }).join("");
      return '<div class="sec"><div class="wrap split"><div class="rail" data-rv><span class="idx">' + s.idx + '</span><h2 class="serif dot">' + s.title + '</h2>' +
        '<p>Each pillar on the competency map links back to the work that evidences it.</p></div>' +
        '<div data-rv style="--d:.08s"><div class="pillchips">' + chips + '</div></div></div></div>';
    }

    return "";
  }

  /* ---------------------------------------------------------------- */
  /* views                                                             */
  /* ---------------------------------------------------------------- */
  function heroBoard() {
    return '<div class="board" data-rv style="--d:.2s" aria-hidden="true">' +
      '<svg viewBox="0 0 560 660">' +
      '<defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(13,27,51,.08)" stroke-width="1"/></pattern></defs>' +
      '<rect width="560" height="660" fill="url(#grid)"/>' +
      '<g stroke="rgba(13,27,51,.35)" stroke-width="1"><path d="M24 12v24M12 24h24"/><path d="M536 12v24M524 24h24"/><path d="M24 624v24M12 636h24"/><path d="M536 624v24M524 636h24"/></g>' +
      '<text x="540" y="330" transform="rotate(90 540 330)" font-family="IBM Plex Mono,monospace" font-size="9" letter-spacing="3" fill="rgba(13,27,51,.45)" text-anchor="middle">OPERATING MODEL — FIG. 00</text>' +
      '<g stroke="#0A1730" stroke-width="1.2"><line class="dashline" x1="280" y1="188" x2="280" y2="292"/><line class="dashline" x1="280" y1="416" x2="280" y2="524"/></g>' +
      '<path d="M275 286 280 294 285 286" fill="none" stroke="#0A1730" stroke-width="1.2"/><path d="M275 518 280 526 285 518" fill="none" stroke="#0A1730" stroke-width="1.2"/>' +
      '<g font-family="IBM Plex Mono,monospace" font-size="9" fill="rgba(13,27,51,.5)"><text x="60" y="142">01</text><text x="60" y="352">02</text><text x="60" y="582">03</text></g>' +
      '<g stroke="rgba(13,27,51,.35)"><line x1="82" y1="138" x2="108" y2="138"/><line x1="82" y1="348" x2="108" y2="348"/><line x1="82" y1="578" x2="108" y2="578"/></g>' +
      '<g><rect x="112" y="96" width="336" height="92" fill="#FFFFFF" stroke="#0A1730" stroke-width="1.2"/>' +
      '<text x="136" y="136" font-family="Fraunces,serif" font-size="25" font-weight="500" fill="#0A1730">Strategy</text>' +
      '<text x="136" y="162" font-family="IBM Plex Mono,monospace" font-size="9.5" letter-spacing="1.5" fill="#6C7488">CHOICES · TARGETS · PORTFOLIO</text></g>' +
      '<g><rect x="112" y="294" width="336" height="120" fill="#FFFFFF" stroke="#0A1730" stroke-width="1.2"/>' +
      '<text x="136" y="338" font-family="Fraunces,serif" font-size="25" font-weight="500" fill="#0A1730">Systems</text>' +
      '<text x="136" y="366" font-family="Fraunces,serif" font-size="25" font-weight="500" fill="#0A1730">infrastructure</text>' +
      '<text x="136" y="394" font-family="IBM Plex Mono,monospace" font-size="9.5" letter-spacing="1.5" fill="#6C7488">PEOPLE · PROCESS · TECHNOLOGY</text></g>' +
      '<g><rect x="112" y="526" width="336" height="104" fill="#0A1730"/>' +
      '<text x="136" y="568" font-family="Fraunces,serif" font-size="25" font-weight="500" fill="#F5F1E8">Measurable</text>' +
      '<text x="136" y="596" font-family="Fraunces,serif" font-size="25" font-weight="500" fill="#F5F1E8">outcomes</text>' +
      '<rect x="432" y="616" width="8" height="8" fill="#2B55E0"/>' +
      '<text x="136" y="616" font-family="IBM Plex Mono,monospace" font-size="9.5" letter-spacing="1.5" fill="rgba(245,241,232,.55)">VISIBILITY · EXECUTION · GROWTH</text></g>' +
      '</svg></div>';
  }

  function viewHome() {
    var id = SITE.identity;
    var outcomes = SITE.outcomes.map(function (o, i) {
      var num = o.count != null
        ? '<div class="bnum" data-count="' + o.count + '" data-prefix="' + (o.prefix || "") + '" data-suffix="' + (o.suffix || "") + '">' + o.value + '</div>'
        : '<div class="bnum">' + o.value + '</div>';
      return '<div class="bstat" data-rv' + (i ? ' style="--d:.' + (i * 8) + 's"' : '') + '>' + num + '<h4>' + o.label + '</h4><span class="src">' + o.source + '</span></div>';
    }).join("");

    var acc = SITE.pillars.map(function (p, i) {
      return '<div class="acc-item' + (i === 0 ? " open" : "") + '">' +
        '<button class="acc-head" type="button" aria-expanded="' + (i === 0) + '"><span class="n">' + p.num + '</span><span class="t">' + p.name + '</span>' +
        '<span class="pm"><svg class="i" viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 1v12M1 7h12"/></svg></span></button>' +
        '<div class="acc-body"><div><div class="acc-in"><p class="small">' + p.short + '</p><div class="pts">' +
        p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join("") + '</div></div></div></div></div>';
    }).join("");

    var cases = SITE.caseStudies.map(function (c) {
      return '<a class="feat" href="#/work/' + c.slug + '" data-rv>' +
        '<span class="fi">Case Study ' + c.num + '</span>' +
        '<div class="fm"><h3 class="serif">' + c.title + '</h3><p>' + c.lede + '</p></div>' +
        '<div class="fs"><span class="v">' + (c.stat ? c.stat.v : c.num) + '</span><span class="l">' + (c.stat ? c.stat.l : "") + '</span></div>' +
        '<span class="go">' + IC.arrow + '</span></a>';
    }).join("");

    var tech = SITE.projects.map(function (p) {
      return '<a class="prow" href="#/projects/' + p.slug + '" data-rv>' +
        '<span class="mono-tile">' + p.letter + '</span>' +
        '<div><h3 class="serif">' + p.shortName + '</h3><p class="tl">' + p.tagline + '</p></div>' +
        '<span class="tag ind">Independent project</span>' +
        '<span class="go" style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;border:1px solid var(--line);border-radius:50%">' + IC.arrow + '</span></a>';
    }).join("");

    var orgs = SITE.experience.organizations.map(function (e) {
      return '<div class="dnode"><b>' + e.org + '</b><span class="mono" style="font-size:10.5px;color:var(--mut)">' + e.context + '</span></div>';
    }).join("");

    return '<div class="hero"><div class="wrap hero-grid"><div>' +
      '<span class="eyebrow" data-rv>Executive Portfolio — ' + id.role + '</span>' +
      '<h1 class="serif dot" data-rv style="--d:.08s">' + id.tagline.replace(/\.$/, "") + '</h1>' +
      '<p class="role" data-rv style="--d:.16s">' + id.role + '</p>' +
      '<p class="lede desc" data-rv style="--d:.22s">' + id.heroLede + '</p>' +
      '<div class="hero-cta" data-rv style="--d:.3s">' +
      '<a class="btn" href="#/work">Explore case studies ' + IC.arrow + '</a>' +
      '<a class="btn ghost" href="#/contact">Get in touch</a></div>' +
      '<div class="hero-meta" data-rv style="--d:.38s">' + id.heroMeta.map(function (m) { return '<span>' + m + '</span>'; }).join("") + '</div>' +
      '</div>' + heroBoard() + '</div></div>' +

      '<div class="sec band"><div class="wrap"><div class="band-head" data-rv><div>' +
      '<span class="eyebrow" style="color:var(--blue-soft)">Proof, not promises</span>' +
      '<h2 class="serif dot" style="margin-top:12px">Selected measurable outcomes</h2></div>' +
      '<span class="tag dark est">Estimated historical outcomes</span></div>' +
      '<div class="bgrid">' + outcomes + '</div>' +
      '<p class="band-foot" data-rv>Case Study 01 contributes qualitative infrastructure outcomes — centralized records, standardized fulfillment and automated reconciliation. All figures are estimates of historical performance and are contextualized in the full case studies.</p>' +
      '</div></div>' +

      '<div class="sec"><div class="wrap split">' +
      '<div class="rail" data-rv><span class="idx">01 — Capabilities</span><h2 class="serif dot">Five pillars, one operator</h2>' +
      '<p>Business performance improves when strategy, operations, commercial growth, technology and people are led as one connected system — not five departments.</p>' +
      '<p style="margin-top:18px"><a class="tlink" href="#/competencies">Explore the competency map ' + IC.arrow + '</a></p></div>' +
      '<div class="acc" data-rv style="--d:.1s">' + acc + '</div></div></div>' +

      altSection("02 — Work", "Featured case studies",
        '<p class="lede" style="font-size:1.05rem">Three documented engagements in events &amp; consumer experiences and enterprise talent — one rebuilding the financial and operational backbone, one driving product innovation and commercial growth, one turning fragmented hiring into intelligent recruitment infrastructure.</p>' +
        '<div style="margin-top:28px">' + cases + '</div>') +

      '<div class="sec"><div class="wrap">' +
      '<div class="split" style="margin-bottom:clamp(24px,4vw,40px)"><div class="rail" data-rv>' +
      '<span class="idx">03 — Technology</span><h2 class="serif dot">Independent technology projects</h2>' +
      '<p>Product thinking applied to strategy, marketing and operations. Built outside client engagements.</p></div>' +
      '<div data-rv style="--d:.1s"><p class="lede" style="font-size:1.05rem">Four independently developed business systems — each begins with an operational problem, not a feature list.</p></div></div>' +
      tech + '</div></div>' +

      '<div class="sec band simfeat"><div class="wrap simfeat-grid">' +
      '<div data-rv><span class="eyebrow" style="color:var(--blue-soft)">' + SITE.simulation.home.eyebrow + '</span>' +
      '<h2 class="serif dot" style="color:var(--ivory);margin-top:14px">' + SITE.simulation.home.title + '</h2>' +
      '<p class="lede" style="color:rgba(245,241,232,.82);margin-top:18px;max-width:620px">' + SITE.simulation.home.lede + '</p>' +
      '<div class="simfeat-pts">' + SITE.simulation.home.points.map(function (p) { return '<span>' + p + '</span>'; }).join("") + '</div>' +
      '<div class="hero-cta"><a class="btn blue" href="' + (SITE.deployment.simulation || "#/simulation") + '">' + SITE.simulation.home.cta + ' ' + IC.arrow + '</a>' +
      (SITE.deployment.simulation ? '<a class="btn ghost" style="color:var(--ivory);border-color:var(--line-d)" href="#/simulation">How it works</a>' : '') +
      '</div></div>' +
      '<aside class="simfeat-card" data-rv style="--d:.12s"><span class="sc-k">Scenario brief</span>' +
      SITE.simulation.home.brief.map(function (b) {
        return '<div class="sc-row"><span class="sc-l">' + b.k + '</span><span class="sc-v">' + b.v + '</span></div>';
      }).join("") + '</aside></div></div>' +

      altSection("05 — Experience", "Where the judgment comes from",
        '<div class="ph-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' + orgs + '</div>' +
        noteBlock("Environment and capability detail is drawn from the professional record.") +
        '<p style="margin-top:24px"><a class="tlink" href="#/experience">Read the career progression ' + IC.arrow + '</a></p>') +

      '<div class="sec band"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:28px">' +
      '<div data-rv><h2 class="serif dot" style="color:var(--ivory);font-size:clamp(1.9rem,4vw,3rem)">Let us talk about your operation</h2>' +
      '<p class="muted" style="margin-top:14px;max-width:520px">Senior leadership roles, fractional COO engagements, advisory work and consulting — one conversation is enough to know if there is a fit.</p></div>' +
      '<div style="display:flex;gap:12px;flex-wrap:wrap" data-rv><a class="btn blue" href="#/contact">Start a conversation ' + IC.arrow + '</a>' +
      '<a class="btn ghost" style="color:var(--ivory);border-color:var(--line-d)" href="#/work">Case studies</a></div>' +
      '</div></div>';
  }

  function viewProfile() {
    return pageHead({
      kicker: "Executive Profile",
      title: "A career built to converge.",
      lede: "Eight years across global enterprises, founder-led businesses and independent consulting — each stage adding a layer, all of them now pointing the same direction: senior strategy and operations leadership.",
      tools: '<a class="btn sm ghost" style="color:var(--ivory);border-color:var(--line-d)" href="#/experience">See the progression ' + IC.arrow + '</a>'
    }) +

      splitSection("01 — Position", "The professional identity",
        '<p class="lede" style="font-size:1.04rem">A strategy and operations professional who connects business judgement, operational execution, commercial growth and technology-enabled transformation.</p>' +
        '<div class="cklist" style="margin-top:22px">' +
        '<li>' + IC.check + 'Identifies the business and operational problem underneath the presenting symptom.</li>' +
        '<li>' + IC.check + 'Evaluates commercial and organizational opportunities against real constraints.</li>' +
        '<li>' + IC.check + 'Designs operating models that carry a strategy rather than describing one.</li>' +
        '<li>' + IC.check + 'Improves process and decision quality with evidence, not opinion.</li>' +
        '<li>' + IC.check + 'Translates strategic objectives into sequenced, owned execution.</li>' +
        '<li>' + IC.check + 'Uses AI and technology to build business solutions, not demonstrations.</li>' +
        '</div>') +

      altSection("02 — Narrative", "The career narrative",
        '<div class="tl" data-rv>' + SITE.experience.stages.map(function (s) {
          return '<div class="tl-item"><span class="tt">Stage ' + s.n + ' — ' + s.kicker + '</span>' +
            '<h3 class="serif">' + s.title + '</h3><p>' + s.body + '</p></div>';
        }).join("") + '</div>' +
        convergenceSVG() +
        '<p class="small muted" style="margin-top:20px;max-width:640px">The next career stage represents the convergence of these capabilities — a single operator accountable for connecting business strategy, operational infrastructure, commercial objectives and organizational capability to improve business performance.</p>') +

      splitSection("03 — Philosophy", "Leadership philosophy",
        '<ol class="numlist" data-rv>' +
        '<li><span class="n">i.</span><span><b style="color:var(--ink)">Strategy earns its place in execution.</b> A plan is only as good as the operating model that carries it — so strategy and operations are designed together, not handed off.</span></li>' +
        '<li><span class="n">ii.</span><span><b style="color:var(--ink)">Operations is a leadership discipline.</b> The operating layer is where ambition becomes repeatable performance; it deserves executive attention, not leftover attention.</span></li>' +
        '<li><span class="n">iii.</span><span><b style="color:var(--ink)">Visibility precedes good decisions.</b> Financial and operational transparency is infrastructure: you cannot optimize what the organization cannot see.</span></li>' +
        '<li><span class="n">iv.</span><span><b style="color:var(--ink)">Technology should remove work, not add it.</b> Systems exist to eliminate manual friction and free people for judgement-heavy work.</span></li>' +
        '<li><span class="n">v.</span><span><b style="color:var(--ink)">People systems are business systems.</b> Capability, role clarity and training are treated with the same rigour as any financial or technical system.</span></li>' +
        '</ol>' +
        noteBlock("Talent acquisition is positioned as one leadership competency within organizational transformation — a lens among several, never the professional headline.")) +

      altSection("04 — Expertise", "Areas of expertise",
        '<div class="ph-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' +
        ["Business strategy &amp; operations", "Organizational transformation", "Commercial growth", "Financial operations &amp; controls",
          "Strategic sourcing &amp; procurement", "Talent strategy &amp; org development", "Business systems &amp; workflow automation",
          "Cross-functional leadership", "Technology &amp; AI-enabled transformation"].map(function (x) {
            return '<div class="dnode acc">' + x + '</div>';
          }).join("") + '</div>') +

      '<div class="sec"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:18px;align-items:center">' +
      '<a class="tlink" href="#/competencies">Leadership competencies ' + IC.arrow + '</a>' +
      '<a class="tlink" href="#/work">Case studies ' + IC.arrow + '</a>' +
      '<a class="tlink" href="#/contact">Contact ' + IC.arrow + '</a></div></div>';
  }

  function convergenceSVG() {
    return '<div class="diagram draw" data-rv style="margin-top:44px">' +
      '<div class="d-cap"><div><div class="t">The convergence</div><div class="s">Five capability streams, one leadership profile</div></div><span class="tag">Conceptual diagram</span></div>' +
      '<svg viewBox="0 0 900 300" role="img" aria-label="Five capability streams converging into one leadership profile">' +
      '<g font-family="IBM Plex Mono,monospace" font-size="9.5" fill="#6C7488">' +
      '<text x="16" y="44">ENTERPRISE</text><text x="16" y="99">TALENT STRATEGY</text><text x="16" y="154">STARTUP LEADERSHIP</text><text x="16" y="209">COMMERCIAL</text><text x="16" y="264">CONSULTING &amp; TECH</text></g>' +
      '<g stroke="#0A1730" stroke-width="1.3" fill="none">' +
      '<path pathLength="1" style="--pd:0s" d="M175 40 C 380 40, 480 146, 610 150"/>' +
      '<path pathLength="1" style="--pd:.1s" d="M175 95 C 380 95, 470 148, 610 150"/>' +
      '<path pathLength="1" style="--pd:.2s" d="M175 150 L 610 150"/>' +
      '<path pathLength="1" style="--pd:.3s" d="M175 205 C 380 205, 470 152, 610 150"/>' +
      '<path pathLength="1" style="--pd:.4s" d="M175 260 C 380 260, 480 154, 610 150"/>' +
      '<path pathLength="1" style="--pd:.9s" d="M632 150 L 780 150"/></g>' +
      '<g class="fade"><circle cx="621" cy="150" r="9" fill="#F5F1E8" stroke="#2B55E0" stroke-width="2"/>' +
      '<circle cx="621" cy="150" r="3" fill="#2B55E0"/>' +
      '<path d="M772 145 782 150 772 155" fill="none" stroke="#0A1730" stroke-width="1.3"/>' +
      '<text x="640" y="112" font-family="Fraunces,serif" font-size="16.5" font-weight="500" fill="#0A1730">Senior strategy &amp;</text>' +
      '<text x="640" y="134" font-family="Fraunces,serif" font-size="16.5" font-weight="500" fill="#0A1730">operations leadership</text></g>' +
      '</svg></div>';
  }

  function viewExperience() {
    var stages = SITE.experience.stages.map(function (s) {
      return '<div class="tl-item"><span class="tt">Stage ' + s.n + ' — ' + s.kicker + '</span>' +
        '<h3 class="serif">' + s.title + '</h3><p>' + s.body + '</p>' +
        '<div class="pts" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">' +
        s.built.map(function (b) { return '<span style="font:400 11px/1 var(--mono);border:1px solid var(--line);padding:7px 10px;color:var(--mut);border-radius:2px">' + b + '</span>'; }).join("") +
        '</div></div>';
    }).join("");

    var orgs = SITE.experience.organizations.map(function (e) {
      return '<div class="igroup"><span class="gk">Environment</span><h4>' + e.org + '</h4>' +
        '<p class="mini" style="margin-bottom:6px">' + e.context + '</p><p style="font-size:13.5px;color:var(--mut)">' + e.note + '</p></div>';
    }).join("");

    return pageHead({
      kicker: "Professional Experience",
      title: "Increasing scope, escalating judgement.",
      lede: SITE.experience.intro
    }) +

      splitSection("01 — Progression", "Five stages of scope",
        '<div class="tl" data-rv>' + stages + '</div>' +
        '<p style="margin-top:26px"><a class="tlink" href="#/work">See the work that came out of it ' + IC.arrow + '</a></p>') +

      altSection("02 — Environments", "Where that judgement was built",
        orgs + noteBlock(SITE.experience.note, "warn")) +

      splitSection("03 — Progression", "What each stage added",
        '<div class="chart-grid" style="grid-template-columns:1fr">' +
        '<div class="diagram"><div class="d-cap"><div><div class="t">Capability accumulation across the career</div>' +
        '<div class="s">Conceptual — capability layers, not a scoring model</div></div><span class="tag">Framework</span></div>' +
        '<div class="tier">' + SITE.experience.stages.map(function (s) {
          return '<div class="trow"><div class="tl">STAGE ' + s.n + '</div><div class="tbar' + (s.n === "V" ? " core" : "") + '"><b>' + s.title + '</b>' +
            '<span class="chip' + (s.n === "V" ? "" : " mut") + '">' + s.kicker + '</span></div></div>';
        }).join("") + '</div>' +
        '<p class="bf-note" style="text-align:left">Read from top to bottom: each stage adds a discipline. The final stage is the integration — where strategy, operations, commercial and technology judgement operate together.</p>' +
        '</div></div>') +

      '<div class="sec white"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:18px;align-items:center">' +
      '<a class="tlink" href="#/profile">Read the profile ' + IC.arrow + '</a>' +
      '<a class="tlink" href="#/competencies">Competency map ' + IC.arrow + '</a>' +
      '<a class="tlink" href="#/contact">Start a conversation ' + IC.arrow + '</a></div></div>';
  }

  /* Five nodes on a regular pentagon around the centre. Positions and
     label lines are per node so a long pillar name wraps inside its own
     circle instead of drifting into a shared horizontal row. */
  var NODE_LINES = {
    p1: ["Business", "Strategy"],
    p2: ["Operations &", "Execution"],
    p3: ["Commercial", "Growth"],
    p4: ["Organizational", "& Talent", "Transformation"],
    p5: ["Technology &", "AI Enablement"]
  };
  var NODE_POS = {
    p1: { x: 450, y: 105 }, p2: { x: 678, y: 271 }, p3: { x: 591, y: 539 },
    p4: { x: 309, y: 539 }, p5: { x: 222, y: 271 }
  };
  var HUB = { x: 450, y: 345, r: 80 };
  var RING = [["p1", "p2"], ["p2", "p3"], ["p3", "p4"], ["p4", "p5"], ["p5", "p1"]];

  function constellationNode(p) {
    var pos = NODE_POS[p.id];
    var lines = NODE_LINES[p.id] || [p.name];
    var size = lines.length > 2 ? 16.5 : 18;
    var lh = lines.length > 2 ? 19 : 22;
    var first = pos.y + 10 - (lines.length - 1) * lh / 2;
    var textEls = lines.map(function (l, i) {
      return '<text class="ct" x="' + pos.x + '" y="' + (first + i * lh) + '" text-anchor="middle" font-family="Fraunces,serif" font-size="' + size + '" font-weight="500">' + l + '</text>';
    }).join("");
    return '<g class="cnode" data-p="' + p.id + '" tabindex="0" role="button" aria-label="' + p.name + '">' +
      '<circle cx="' + pos.x + '" cy="' + pos.y + '" r="88"/>' +
      '<text class="cn" x="' + pos.x + '" y="' + (pos.y - 36) + '" text-anchor="middle">' + p.num + '</text>' +
      textEls + '</g>';
  }

  function constellation() {
    var ring = RING.map(function (e) {
      var a = NODE_POS[e[0]], b = NODE_POS[e[1]];
      return '<line class="cedge" data-e="' + e[0] + '-' + e[1] + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>';
    }).join("");

    var spokes = SITE.pillars.map(function (p) {
      var pos = NODE_POS[p.id];
      return '<line class="cspoke" data-s="' + p.id + '" x1="' + HUB.x + '" y1="' + HUB.y + '" x2="' + pos.x + '" y2="' + pos.y + '"/>';
    }).join("");

    var nodes = SITE.pillars.map(constellationNode).join("");

    var mobile = SITE.pillars.map(function (p) {
      return '<button class="cnode cmap-node" type="button" data-p="' + p.id + '">' +
        '<span class="cn">' + p.num + '</span><span class="ct">' + p.name + '</span>' +
        '<span class="cx">' + IC.arrow + '</span></button>';
    }).join("");

    return '<div class="diagram cmap-card" data-rv><div class="d-cap"><div><div class="t">Executive capability framework</div>' +
      '<div class="s">Select a pillar to inspect its intersections and evidence</div></div><span class="tag">Conceptual model</span></div>' +
      '<div class="svg-scroll cmap-desktop"><svg viewBox="0 0 900 665" id="constellation" role="group" aria-label="Interactive competency framework: five pillars around business performance">' +
      ring + spokes +
      '<circle cx="' + HUB.x + '" cy="' + HUB.y + '" r="' + HUB.r + '" fill="#0A1730"/>' +
      '<text x="' + HUB.x + '" y="' + (HUB.y - 6) + '" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-size="21" fill="#F5F1E8">Business</text>' +
      '<text x="' + HUB.x + '" y="' + (HUB.y + 22) + '" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-size="21" fill="#F5F1E8">performance</text>' +
      nodes + '</svg></div>' +
      '<div class="cmap-mobile"><div class="cmap-hub"><span>Business<br>performance</span></div>' +
      '<div class="cmap-list">' + mobile + '</div></div></div>';
  }

  function viewCompetencies() {
    var matrix = SITE.pillars.map(function (p) {
      return '<tr><th scope="row">' + p.name + '</th>' +
        '<td>' + p.tags.join(" · ") + '</td>' +
        '<td>' + p.evidence.map(function (e) { return '<a href="' + e.href + '">' + e.label + '</a>'; }).join("<br>") + '</td></tr>';
    }).join("");

    return pageHead({
      kicker: "Leadership Competencies",
      title: "Capabilities are evidenced, not rated.",
      lede: "No skill bars, no proficiency percentages. Five pillars, their intersections, and the work that proves them. Select a pillar to explore how it connects."
    }) +

      '<div class="sec"><div class="wrap"><div class="const-wrap">' + constellation() +
      '<div class="ppanel" id="pillarPanel" data-rv style="--d:.12s"></div>' +
      '</div></div></div>' +

      altSection("02 — Evidence", "The evidence behind each pillar",
        '<p class="lede" style="font-size:1.02rem">Each pillar resolves to specific work elsewhere in this portfolio.</p>' +
        '<div style="margin-top:24px;overflow-x:auto"><table class="evmatrix"><thead><tr><th scope="col">Pillar</th><th scope="col">Capability focus</th><th scope="col">Evidenced in</th></tr></thead>' +
        '<tbody>' + matrix + '</tbody></table></div>') +

      splitSection("03 — Model", "Why five, and why connected",
        '<p class="lede" style="font-size:1.02rem">The pillars are not a taxonomy of departments. They are the five disciplines a single operator has to hold at once to move a business.</p>' +
        '<p style="margin-top:16px">A strategy that ignores operations is a document. Operations without commercial understanding optimizes the wrong thing. Commercial growth without financial control is fragile. Organizational capability without technology scales cost. And technology without an operating model automates chaos.</p>' +
        '<p style="margin-top:14px">The value is in the intersections — which is what the map above shows rather than hides.</p>');
  }

  function viewCaseIndex() {
    var rows = SITE.caseStudies.map(function (c) {
      return '<a class="feat" href="#/work/' + c.slug + '" data-rv>' +
        '<span class="fi">Case Study ' + c.num + '</span>' +
        '<div class="fm"><h3 class="serif">' + c.title + '</h3><p>' + c.lede + '</p>' + tagRow(c.tags) + '</div>' +
        '<div class="fs"><span class="v">' + (c.stat ? c.stat.v : c.num) + '</span><span class="l">' + (c.stat ? c.stat.l : "") + '</span></div>' +
        '<span class="go">' + IC.arrow + '</span></a>';
    }).join("");

    return pageHead({
      kicker: "Case Studies",
      title: "Three engagements, one operating discipline.",
      lede: "Financial operations, commercial growth and enterprise talent — documented as systems rather than task lists.",
      tags: []
    }) +
      '<div class="sec"><div class="wrap">' + rows +
      noteBlock("Figures are either verified scope or explicit estimates; diagrams are reconstructed visualizations rather than company records.", "warn") +
      '</div></div>' +

      altSection("— Technology", "The systems these engagements led to",
        '<p class="lede" style="font-size:1.02rem">Case Study 03 ends where the Technology section begins: a methodology specific enough to be built.</p>' +
        '<p style="margin-top:22px"><a class="btn sm" href="#/projects/agentic-recruitment">Agentic AI Recruitment OS ' + IC.arrow + '</a></p>');
  }

  function viewCase(slug) {
    var cs = SITE.caseStudies.filter(function (c) { return c.slug === slug; })[0];
    if (!cs) return viewCaseIndex();
    var idx = SITE.caseStudies.indexOf(cs);
    var prev = SITE.caseStudies[(idx - 1 + SITE.caseStudies.length) % SITE.caseStudies.length];
    var next = SITE.caseStudies[(idx + 1) % SITE.caseStudies.length];

    var body = cs.sections.map(renderSection).join("");

    return '<div class="print-head"><span>Executive Portfolio — ' + cs.printTitle + '</span><span>' + cs.printMeta + '</span></div>' +
      '<div class="case-head"><div class="wrap">' +
      '<a class="crumb" href="#/work">' + IC.back + 'All case studies</a>' +
      '<span class="eyebrow" data-rv>' + cs.kicker + '</span>' +
      '<h1 data-rv style="--d:.08s">' + cs.title + '</h1>' +
      '<div class="meta" data-rv style="--d:.14s">' + cs.meta.map(function (m) { return '<span>' + m + '</span>'; }).join("") + '</div>' +
      '<p class="lede" data-rv style="--d:.2s">' + cs.lede + '</p>' +
      '<div class="case-tools no-print" data-rv style="--d:.26s"><button class="btn sm blue" type="button" data-print>' + IC.print + 'Print / save summary as PDF</button>' +
      cs.tags.map(function (t) { return '<span class="tag dark ' + (t.cls || "") + '">' + t.t + '</span>'; }).join("") + '</div>' +
      '</div></div>' + body +
      '<div class="sec"><div class="wrap section-links">' +
      '<a class="tlink" href="#/work/' + prev.slug + '">' + IC.back + 'Case Study ' + prev.num + '</a>' +
      '<a class="tlink" href="#/work">All case studies</a>' +
      '<a class="tlink" href="#/work/' + next.slug + '">Case Study ' + next.num + ' ' + IC.arrow + '</a>' +
      '</div></div>';
  }

  function viewProjects() {
    var rows = SITE.projects.map(function (p) {
      return '<a class="feat" href="#/projects/' + p.slug + '" data-rv>' +
        '<span class="fi">Project ' + (SITE.projects.indexOf(p) + 1 < 10 ? "0" : "") + (SITE.projects.indexOf(p) + 1) + '</span>' +
        '<div class="fm"><h3 class="serif">' + p.name + '</h3><p>' + p.tagline + '</p></div>' +
        '<div class="fs"><span class="tag ' + p.status.cls + '">' + p.status.label + '</span></div>' +
        '<span class="go">' + IC.arrow + '</span></a>';
    }).join("");

    return pageHead({
      kicker: "Business Systems &amp; Technology Innovation",
      title: "Independent technology projects",
      lede: "Four independently developed business systems — products of the same strategic and operational thinking shown in the case studies, applied to software. Developed outside client engagements.",
      tags: [{ t: "Independent projects", cls: "ind" }]
    }) +
      '<div class="sec"><div class="wrap">' + rows +
      noteBlock("Each project is documented at its current stage — architecture defined, implementation in progress.") +
      '</div></div>';
  }

  function viewProject(slug) {
    var p = SITE.projects.filter(function (x) { return x.slug === slug; })[0];
    if (!p) return viewProjects();
    var idx = SITE.projects.indexOf(p);
    var prev = SITE.projects[(idx - 1 + SITE.projects.length) % SITE.projects.length];
    var next = SITE.projects[(idx + 1) % SITE.projects.length];

    var arch = DIAGRAMS.layers({
      title: p.shortName + " — system architecture",
      sub: "Layer view of the designed system",
      layers: p.arch
    });

    var shots = (SITE.assets.screenshots[p.slug] || []);
    var shotsBlock = shots.length
      ? altSection("06 — Product", "Actual product imagery",
        '<div class="shots">' + shots.map(function (s) {
          return '<figure><div class="shot filled"><img src="' + s.src + '" alt="' + s.alt + '" loading="lazy"></div>' +
            (s.caption ? '<figcaption class="shot-cap">' + s.caption + '</figcaption>' : '') + '</figure>';
        }).join("") + '</div>')
      : "";

    return '<div class="phero"><div class="wrap">' +
      '<a class="crumb" href="#/projects">' + IC.back + 'All technology projects</a>' +
      '<span class="eyebrow">Project ' + (idx + 1 < 10 ? "0" : "") + (idx + 1) + ' · Independent build</span>' +
      '<h1>' + p.name + '</h1>' +
      '<p class="lede">' + p.tagline + '</p>' +
      '<div class="phero-tags"><span class="tag dark ' + p.status.cls + '">' + p.status.label + '</span>' +
      '<span class="tag dark">Independent project</span></div>' +
      '</div></div>' +

      splitSection("01 — Problem", "Business problem",
        '<p class="lede" style="font-size:1.04rem">' + p.problem + '</p>') +

      altSection("02 — Rationale", "Strategic rationale",
        '<p class="lede" style="font-size:1.04rem">' + p.rationale + '</p>') +

      splitSection("03 — Overview", "Solution overview",
        '<p class="lede" style="font-size:1.04rem">' + p.overview + '</p>' +
        '<div class="note" style="margin-top:26px">' + IC.info + '<span><b>Implementation status.</b> ' + p.implementation + '</span></div>') +

      altSection("04 — Architecture", "How it is built",
        (p.diagram === "agents"
          ? renderDiagram("agents", { agents: p.agents })
          : arch)) +

      splitSection("05 — Workflow", "How it operates",
        (p.workflow ? DIAGRAMS.steps({
          title: p.shortName + " — operating workflow",
          sub: "Each stage produces something the next stage depends on",
          items: p.workflow
        }) : "")) +

      altSection("07 — Capabilities", "Verified capabilities",
        '<ul class="cklist">' + p.capabilities.map(function (c) { return '<li>' + IC.check + c + '</li>'; }).join("") + '</ul>' +
        (p.agents ? '<p style="margin-top:20px"><a class="tlink" href="#/work/talent-transformation">See the methodology behind it ' + IC.arrow + '</a></p>' : "")) +

      splitSection("08 — Value", "Intended business value",
        '<ul class="cklist">' + p.value.map(function (v) { return '<li>' + IC.check + v + '</li>'; }).join("") + '</ul>') +

      shotsBlock +

      '<div class="sec white"><div class="wrap section-links">' +
      '<a class="tlink" href="#/projects/' + prev.slug + '">' + IC.back + prev.shortName + '</a>' +
      '<a class="tlink" href="#/projects">All projects</a>' +
      '<a class="tlink" href="#/projects/' + next.slug + '">' + next.shortName + ' ' + IC.arrow + '</a>' +
      '</div></div>';
  }

  function viewSimulation() {
    var url = SITE.deployment.simulation;
    var launch = url
      ? '<div class="launch" data-rv><div><h3>Open the interactive simulation</h3>' +
        '<p>' + SITE.simulation.cta.note + '</p><span class="lmeta">Standalone application · returns to this portfolio</span></div>' +
        '<a class="btn blue" href="' + url + '">' + SITE.simulation.cta.label + ' ' + IC.arrow + '</a></div>'
      : "";

    var mods = SITE.simulation.modules.map(function (m) {
      return '<div class="mod"><span class="mn">' + m.n + '</span><div><h3>' + m.t + '</h3><p>' + m.d + '</p>' +
        '<div class="mpoints">' + m.pts.map(function (p) { return '<span>' + p + '</span>'; }).join("") + '</div></div></div>';
    }).join("");

    return '<div class="case-head"><div class="wrap">' +
      '<span class="eyebrow" data-rv>' + SITE.simulation.kicker + '</span>' +
      '<h1 data-rv style="--d:.08s">' + SITE.simulation.title + '</h1>' +
      '<p class="lede" data-rv style="--d:.16s">' + SITE.simulation.lede + '</p>' +
      '<div class="tag-row" style="margin-top:24px">' + SITE.simulation.tags.map(function (t) {
        return '<span class="tag dark ' + (t.cls || "") + '">' + t.t + '</span>';
      }).join("") + '</div>' +
      '</div></div>' +

      splitSection("00 — Context", "The scenario",
        noteBlock("<b>Illustrative scenario.</b> " + SITE.simulation.distinction, "warn") +
        '<p class="small muted" style="margin-top:20px;max-width:640px">' + SITE.simulation.note + '</p>') +

      altSection("01 — Structure", "The six modules",
        '<div class="modlist">' + mods + '</div>') +

      splitSection("02 — Method", "What the simulation demonstrates",
        '<div class="cklist">' +
        '<li>' + IC.check + 'How a strategy is built from a financial baseline rather than from ambition alone.</li>' +
        '<li>' + IC.check + 'How competing scenarios are compared as trade-offs of the same limited capital.</li>' +
        '<li>' + IC.check + 'How an operating model and a transformation roadmap are sequenced together.</li>' +
        '<li>' + IC.check + 'How measurement closes the loop between execution and the next decision.</li>' +
        '</div>' +
        (launch ? '<div style="margin-top:32px">' + launch + '</div>' : "")) +

      '<div class="sec white"><div class="wrap section-links">' +
      '<a class="tlink" href="#/work">Case studies ' + IC.arrow + '</a>' +
      '<a class="tlink" href="#/contact">Start a conversation ' + IC.arrow + '</a></div></div>';
  }

  function viewContact() {
    var id = SITE.identity;
    var rows = "";

    if (id.linkedin) {
      rows += '<div class="c-row" data-rv><span class="l">LinkedIn</span>' +
        '<a class="v" href="' + id.linkedin + '" target="_blank" rel="noopener">View profile</a>' +
        '<a class="btn sm ghost" href="' + id.linkedin + '" target="_blank" rel="noopener">Open ' + IC.ext + '</a></div>';
    }
    if (id.location) {
      rows += '<div class="c-row" data-rv><span class="l">Location</span><span class="v">' + id.location + '</span><span></span></div>';
    }

    var rail = '<p>For professional opportunities, collaborations or inquiries, please use the contact form below.</p>';

    return pageHead({
      kicker: "Contact",
      title: "Start a conversation.",
      lede: "Senior strategy &amp; operations leadership, fractional COO engagements, independent consulting and business advisory. If there is a fit, one conversation will surface it.",
      tags: [{ t: id.name, cls: "" }, { t: id.role, cls: "" }]
    }) +

      '<div class="sec"><div class="wrap split">' +
      '<div class="rail" data-rv><span class="idx">01 — Direct</span><h2 class="serif dot">Availability</h2>' + rail +
      '<p style="margin-top:16px;font-size:12.5px;color:var(--mut)">' + id.availability + '</p></div>' +
      '<div>' + (rows || "") + '</div></div></div>' +

      altSection("02 — Inquiry", "Send an inquiry",
        '<form class="form" id="contactForm" data-rv novalidate>' +
        '<label>Your name<input id="cfName" name="name" type="text" autocomplete="name" placeholder="Jane Citizen" required><span class="err"></span></label>' +
        '<label>Email<input id="cfEmail" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@company.com" required><span class="err"></span></label>' +
        '<label>Organization<input id="cfOrg" name="organization" type="text" autocomplete="organization" placeholder="Company or practice"><span class="err"></span></label>' +
        '<label>Opportunity type<select id="cfType" name="opportunity_type">' +
        ['Senior leadership role', 'Fractional COO engagement', 'Business advisory', 'Independent consulting', 'Other'].map(function (o) {
          return '<option>' + o + '</option>';
        }).join("") + '</select><span class="err"></span></label>' +
        '<label class="full">Message<textarea id="cfMsg" name="message" placeholder="A little context — the situation, the timeline, and what good looks like." required minlength="10"></textarea><span class="err"></span></label>' +
        '<input class="hp" id="cfHoney" name="_gotcha" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<div class="actions">' +
        '<button class="btn" type="submit" id="cfSubmit">' + IC.mail + 'Send inquiry</button>' +
        '</div>' +
        '<p class="form-status" id="cfStatus" role="status" aria-live="polite"></p>' +
        '</form>' +

        '<div class="note" style="margin-top:28px">' + IC.info +
        '<span>Sent through a form-delivery service. This site stores nothing and uses no analytics.</span></div>');
  }

  /* ---------------------------------------------------------------- */
  /* interaction helpers                                               */
  /* ---------------------------------------------------------------- */
  function pillarById(id) {
    return SITE.pillars.filter(function (p) { return p.id === id; })[0];
  }

  function renderAgentPanel(agentId) {
    var p = SITE.projects.filter(function (x) { return x.slug === "agentic-recruitment"; })[0];
    if (!p || !p.agents) return;
    var ag = p.agents.filter(function (a) { return a.id === agentId; })[0] || p.agents[0];
    var panel = q("#agentPanel");
    if (!panel) return;
    qa(".agentsvg .ag").forEach(function (g) { g.classList.toggle("sel", g.dataset.agent === ag.id); });
    panel.innerHTML = '<span class="ak">Agent ' + ag.n + ' of 10</span>' +
      '<h4>' + ag.name + '</h4><p>' + ag.role + '</p>' +
      '<div class="ameta">' +
      '<b>Output</b>' + ag.output +
      '<b>Reads</b>' + ag.reads +
      '<b>Writes</b>' + ag.writes +
      '</div>' +
      '<div class="chips"><span>' + (ag.gate ? 'Human approval gate' : 'Fully automated') + '</span><span>Shared record</span></div>';
  }

  function selectPillar(id) {
    var p = pillarById(id);
    if (!p) return;
    qa(".cnode").forEach(function (n) { n.classList.toggle("sel", n.dataset.p === id); });
    qa(".cedge").forEach(function (l) {
      var hot = p.edges.indexOf(l.dataset.e) >= 0;
      l.classList.toggle("hot", hot);
      l.classList.toggle("dim", !hot);
    });
    qa(".cspoke").forEach(function (l) {
      var hot = l.dataset.s === id;
      l.classList.toggle("hot", hot);
      l.classList.toggle("dim", !hot);
    });
    var panel = q("#pillarPanel");
    if (!panel) return;
    panel.innerHTML = '<span class="pk">Pillar ' + p.num + '</span>' +
      '<h3 class="serif">' + p.name + '</h3>' +
      '<p>' + p.desc + '</p>' +
      '<h5>Intersections</h5>' +
      '<div class="xchips">' + p.intersections.map(function (x) { return '<span>' + x + '</span>'; }).join("") + '</div>' +
      '<h5>Evidenced in</h5>' +
      '<div class="ev">' + p.evidence.map(function (e) {
        return '<a href="' + e.href + '">' + IC.arrow + e.label + '</a>';
      }).join("") + '</div>';
  }

  /* reveal + counters */
  var reveals = [], counters = [];
  var revealIO = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12 }) : null;

  var countIO = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { animateCount(e.target); countIO.unobserve(e.target); }
    });
  }, { threshold: 0.5 }) : null;

  function animateCount(el) {
    var end = parseFloat(el.dataset.count), pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    if (isNaN(end)) return;
    var t0 = performance.now(), dur = 1400;
    function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(end * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function observeIn(root) {
    var scope = root || doc;
    qa("[data-rv]", scope).forEach(function (el) {
      if (el.dataset.rvd) return;
      el.dataset.rvd = "1";
      if (revealIO) revealIO.observe(el); else el.classList.add("in");
    });
    qa("[data-count]", scope).forEach(function (el) {
      if (el.dataset.cnt) return;
      el.dataset.cnt = "1";
      if (countIO) countIO.observe(el); else el.textContent = (el.dataset.prefix || "") + el.dataset.count + (el.dataset.suffix || "");
    });
  }

  /* toast */
  var toastTimer;
  function toast(msg) {
    var wrap = q("#toast");
    if (!wrap) return;
    wrap.innerHTML = '<div class="toast-msg">' + IC.info + '<span>' + msg + '</span></div>';
    wrap.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { wrap.classList.remove("show"); }, 3800);
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(function () { legacyCopy(txt); });
    } else legacyCopy(txt);
  }
  function legacyCopy(txt) {
    var ta = doc.createElement("textarea");
    ta.value = txt;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    doc.body.appendChild(ta);
    ta.select();
    try { doc.execCommand("copy"); } catch (err) { /* clipboard unavailable */ }
    doc.body.removeChild(ta);
  }

  /* ---------------------------------------------------------------- */
  /* navigation                                                        */
  /* ---------------------------------------------------------------- */
  function buildNav() {
    /* the simulation is a standalone application: navigate straight into it */
    var simHref = (SITE.deployment && SITE.deployment.simulation) || "#/simulation";
    var links = SITE.nav.map(function (n) {
      var href = n.key === "simulation" ? simHref : n.href;
      if (!n.drop) return '<a href="' + href + '" data-nav="' + n.key + '">' + n.label + '</a>';
      var items = SITE.caseStudies.map(function (c) {
        return '<a href="#/work/' + c.slug + '"><span class="n">' + c.num + '</span>' + c.title + '</a>';
      }).join("");
      return '<div class="has-drop">' +
        '<button class="drop-btn" type="button" data-nav="' + n.key + '" id="casesBtn" aria-expanded="false" aria-controls="caseDrop" aria-haspopup="true">' + n.label +
        '<svg class="i caret" viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg></button>' +
        '<div class="drop" id="caseDrop" role="group" aria-label="Case studies">' +
        items + '<a href="#/work"><span class="n">→</span>All case studies</a></div></div>';
    }).join("");

    var nav = q("#primaryNav");
    if (nav) nav.innerHTML = links + '<a class="btn sm" href="#/contact" data-nav="contact" style="margin-left:16px">Contact</a>';

    var mobile = q("#mmenuLinks");
    if (mobile) {
      var order = [
        { n: "01", l: "Executive Profile", h: "#/profile", k: "profile" },
        { n: "02", l: "Leadership Competencies", h: "#/competencies", k: "competencies" },
        { n: "03", l: "Professional Experience", h: "#/experience", k: "experience" },
        { n: "04", l: "Case Studies", h: "#/work", k: "work" },
        { n: "05", l: "Technology", h: "#/projects", k: "projects" },
        { n: "06", l: "Strategy Simulation", h: "#/simulation", k: "simulation" },
        { n: "07", l: "Contact", h: "#/contact", k: "contact" }
      ];
      mobile.innerHTML = order.map(function (o) {
        var href = o.k === "simulation" ? simHref : o.h;
        return '<a class="big" href="' + href + '" data-nav="' + o.k + '"><span class="n">' + o.n + '</span>' + o.l + '</a>';
      }).join("") +
        '<div class="sub2">' + SITE.caseStudies.map(function (c) {
          return '<a href="#/work/' + c.slug + '">' + c.num + ' — ' + c.title + '</a>';
        }).join("") + '</div>';
    }
  }

  function buildFooter() {
    var f = q("#footerBody");
    if (!f) return;
    f.innerHTML =
      '<div class="f-grid">' +
      '<div class="f-brand"><span class="mark">' + SITE.identity.mark + '<b>.</b>' + SITE.identity.markAccent + '</span>' +
      '<p style="margin-top:16px;max-width:280px">' + SITE.identity.footerBlurb + '</p></div>' +
      '<div><h5>Portfolio</h5>' +
      '<a href="#/profile">Executive profile</a><a href="#/competencies">Leadership competencies</a>' +
      '<a href="#/experience">Professional experience</a><a href="#/work">Case studies</a></div>' +
      '<div><h5>Work</h5>' +
      '<a href="#/projects">Technology projects</a>' +
      '<a href="' + ((SITE.deployment && SITE.deployment.simulation) || "#/simulation") + '">Strategy simulation</a>' +
      '<a href="#/simulation">Simulation overview</a>' +
      '<a href="#/contact">Contact</a>' +
      (SITE.identity.linkedin ? '<a href="' + SITE.identity.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' : '') +
      '</div>' +
      '<div><h5>Notes on sources</h5><div class="legend">' +
      '<span><span class="tag dark" style="flex:none">Verified</span>Confirmed professional facts.</span>' +
      '<span><span class="tag dark est" style="flex:none">Estimated</span>Historical outcomes, shown as estimates.</span>' +
      '<span><span class="tag dark rec" style="flex:none">Reconstructed</span>Illustrative visuals, not company records.</span>' +
      '<span><span class="tag dark" style="flex:none">Independent</span>Built outside client engagements.</span>' +
      '<span><span class="tag dark sim" style="flex:none">Simulation</span>Hypothetical scenario.</span>' +
      '</div></div></div>' +
      '<div class="f-bottom"><span>© <span id="yr"></span> ' + SITE.identity.name + ' — Executive Portfolio.</span>' +
      '<span>Figures are estimates where marked. Client pricing and absolute expenditures are not reproduced.</span></div>';
    var y = q("#yr");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* dropdown behaviour */
  function dropdown() {
    var wrap = q(".has-drop");
    var btn = q("#casesBtn");
    var drop = q("#caseDrop");
    if (!wrap || !btn || !drop) return;
    var closeTimer;
    var openedByHover = false;
    var pinned = false;

    function open() {
      clearTimeout(closeTimer);
      wrap.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
    function close(returnFocus) {
      wrap.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      openedByHover = false;
      pinned = false;
      if (returnFocus) btn.focus();
    }
    function isOpen() { return wrap.classList.contains("open"); }
    var items = function () { return qa("a", drop); };

    btn.addEventListener("click", function () {
      /* a pointer hover may have opened the menu already: the first click
         then pins it open instead of instantly closing it. A pinned menu
         survives the pointer leaving; the next click closes it. */
      if (openedByHover) { openedByHover = false; pinned = true; open(); return; }
      if (isOpen()) { close(); return; }
      pinned = true;
      open();
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); open(); items()[0] && items()[0].focus(); }
      else if (e.key === "Escape") close();
    });
    drop.addEventListener("keydown", function (e) {
      var list = items(), i = list.indexOf(doc.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); (list[i + 1] || list[0]).focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); (list[i - 1] || list[list.length - 1]).focus(); }
      else if (e.key === "Escape") { e.preventDefault(); close(true); }
      else if (e.key === "Tab" && !e.shiftKey && i === list.length - 1) close();
    });
    wrap.addEventListener("mouseenter", function () {
      if (!isOpen()) openedByHover = true;
      open();
    });
    wrap.addEventListener("mouseleave", function () {
      if (pinned) return;
      closeTimer = setTimeout(function () { close(); }, 160);
    });
    doc.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) close();
    });
    drop.addEventListener("click", function () { close(); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) close(true);
    });
  }

  /* mobile menu */
  function mobileMenu() {
    var openBtn = q("#menuBtn"), closeBtn = q("#menuClose"), menu = q("#mmenu");
    if (!openBtn || !closeBtn || !menu) return;
    function open() {
      doc.body.classList.add("menu-open");
      openBtn.setAttribute("aria-expanded", "true");
      var first = q("#mmenuLinks a", menu) || q("a,button", menu);
      if (first) first.focus();
    }
    function close(returnFocus) {
      doc.body.classList.remove("menu-open");
      openBtn.setAttribute("aria-expanded", "false");
      if (returnFocus) {
        requestAnimationFrame(function () { openBtn.focus(); });
      }
    }
    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", function () { close(true); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && doc.body.classList.contains("menu-open")) close(true);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) close();
    });
  }

  /* ---------------------------------------------------------------- */
  /* global delegated interactions                                     */
  /* ---------------------------------------------------------------- */
  doc.addEventListener("click", function (e) {

    var accHead = e.target.closest(".acc-head");
    if (accHead) {
      var item = accHead.parentElement;
      var group = item.parentElement;
      var wasOpen = item.classList.contains("open");
      qa(".acc-item", group).forEach(function (i) {
        i.classList.remove("open");
        q(".acc-head", i).setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) { item.classList.add("open"); accHead.setAttribute("aria-expanded", "true"); }
      return;
    }

    var baBtn = e.target.closest(".ba-btn");
    if (baBtn) {
      var ba = baBtn.closest(".ba");
      ba.dataset.state = baBtn.dataset.state;
      qa(".ba-btn", ba).forEach(function (b) { b.setAttribute("aria-pressed", String(b === baBtn)); });
      qa(".ba-layer", ba).forEach(function (layer) {
        layer.setAttribute("aria-hidden", String(!layer.classList.contains(baBtn.dataset.state)));
      });
      return;
    }

    var printBtn = e.target.closest("[data-print]");
    if (printBtn) {
      e.preventDefault();
      qa(".view").forEach(function (v) { v.classList.remove("print-target"); });
      var activeEl = q(".view.active");
      if (activeEl) activeEl.classList.add("print-target");
      window.print();
      return;
    }

    var cnode = e.target.closest(".cnode");
    if (cnode) { selectPillar(cnode.dataset.p); return; }

    var agentEl = e.target.closest(".agentsvg .ag");
    if (agentEl) { renderAgentPanel(agentEl.dataset.agent); return; }

    var jump = e.target.closest("[data-pillar-jump]");
    if (jump) {
      var pid = jump.dataset.pillarJump;
      setTimeout(function () { selectPillar(pid); }, 60);
      return;
    }

  });

  doc.addEventListener("keydown", function (e) {
    var cnode = e.target.closest && e.target.closest(".cnode");
    if (cnode && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); selectPillar(cnode.dataset.p); return; }
    var ag = e.target.closest && e.target.closest(".agentsvg .ag");
    if (ag && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); renderAgentPanel(ag.dataset.agent); }
  });

  /* clear the print target once the dialog closes */
  window.addEventListener("afterprint", function () {
    qa(".view").forEach(function (v) { v.classList.remove("print-target"); });
  });

  /* contact form: validate, deliver through the form service, report back */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var formStarted = 0;

  function setFieldError(el, message) {
    var field = el.closest("label");
    var err = field ? field.querySelector(".err") : null;
    el.setAttribute("aria-invalid", message ? "true" : "false");
    if (err) {
      err.textContent = message || "";
      err.classList.toggle("show", !!message);
    }
  }

  function setFormStatus(kind, html) {
    var status = q("#cfStatus");
    if (!status) return;
    status.className = "form-status" + (html ? " show" : "") + (kind ? " " + kind : "");
    status.innerHTML = html || "";
  }

  doc.addEventListener("input", function (e) {
    var el = e.target;
    if (!el.closest || !el.closest("#contactForm")) return;
    if (el.getAttribute("aria-invalid") === "true") setFieldError(el, "");
  });

  doc.addEventListener("submit", function (e) {
    var form = e.target.closest("#contactForm");
    if (!form) return;
    e.preventDefault();

    var nameEl = q("#cfName"), emailEl = q("#cfEmail"), msgEl = q("#cfMsg");
    var orgEl = q("#cfOrg"), typeEl = q("#cfType");
    if (!nameEl || !emailEl || !msgEl) return;

    var name = (nameEl.value || "").trim();
    var email = (emailEl.value || "").trim();
    var org = (orgEl.value || "").trim();
    var type = typeEl.value;
    var msg = (msgEl.value || "").trim();

    setFieldError(nameEl, name.length >= 2 ? "" : "Please enter your name.");
    setFieldError(emailEl, EMAIL_RE.test(email) ? "" : "Please enter a valid email address.");
    setFieldError(msgEl, msg.length >= 10 ? "" : "Please add a short message (at least 10 characters).");

    var invalid = [nameEl, emailEl, msgEl].filter(function (el) { return el.getAttribute("aria-invalid") === "true"; });
    if (invalid.length) {
      setFormStatus("err", "Please check the highlighted fields.");
      invalid[0].focus();
      return;
    }

    var subject = "[" + type + "] Inquiry from " + name + (org ? " — " + org : "");
    var endpoint = (SITE.contact && SITE.contact.endpoint) || "";

    /* spam: a filled honeypot or an implausibly fast submit is discarded
       without telling the sender, so bots get no feedback to iterate on */
    var honey = (q("#cfHoney").value || "").trim();
    if (honey || (formStarted && Date.now() - formStarted < 2500)) {
      form.reset();
      setFormStatus("ok", "Thank you — your inquiry has been sent.");
      return;
    }

    if (!endpoint) {
      setFormStatus("err", "The form is not available right now. Please try again later.");
      return;
    }

    var submitBtn = q("#cfSubmit");
    var label = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = "Sending…";
    setFormStatus("", "Sending your inquiry…");

    /* never leave the button spinning if the service is slow or blocked */
    var controller = "AbortController" in window ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 10000) : null;
    function finish() {
      if (timer) clearTimeout(timer);
      submitBtn.disabled = false;
      submitBtn.innerHTML = label;
    }

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller ? controller.signal : undefined,
      body: JSON.stringify({
        name: name,
        email: email,
        organization: org || "—",
        opportunity_type: type,
        message: msg,
        _subject: subject,
        _gotcha: ""
      })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || (data && data.ok === false)) {
          throw new Error((data && data.errors && data.errors[0] && data.errors[0].message) || "Send failed");
        }
        return data;
      });
    }).then(function () {
      form.reset();
      setFormStatus("ok", "Thank you — your inquiry has been sent.");
      toast("Inquiry sent.");
    }, function () {
      setFormStatus("err", "The form could not send just now. Please try again in a moment.");
    }).then(finish, finish);
  });

  /* ---------------------------------------------------------------- */
  /* router                                                            */
  /* ---------------------------------------------------------------- */
  /* The accent dot is drawn, not typed. It is appended inside a nowrap span
     with the heading's final word, so a line break can never leave it alone. */
  function bindDots(scope) {
    qa("h1.dot,h2.dot,h3.dot", scope || doc).forEach(function (h) {
      if (h.querySelector(".hdot")) return;
      var last = h.lastChild;
      if (!last || last.nodeType !== 3) return;
      var m = last.textContent.match(/^([\s\S]*?)(\S+)$/);
      if (!m) return;
      var wrap = doc.createElement("span");
      wrap.className = "nw";
      var dot = doc.createElement("span");
      dot.className = "hdot";
      dot.setAttribute("aria-hidden", "true");
      wrap.textContent = m[2];
      wrap.appendChild(dot);
      last.textContent = m[1];
      h.appendChild(wrap);
    });
  }

  function parseRoute() {
    var h = window.location.hash.replace(/^#\/?/, "").replace(/\/$/, "");
    if (!h) return { view: "home" };
    var parts = h.split("/");
    if (parts[0] === "work") return parts[1] ? { view: "case", slug: parts[1] } : { view: "work" };
    if (parts[0] === "projects") return parts[1] ? { view: "project", slug: parts[1] } : { view: "projects" };
    if (STATIC[parts[0]]) return { view: parts[0] };
    return { view: "home" };
  }

  function route() {
    var r = parseRoute();
    var viewId, title, navKey, html;

    if (r.view === "case") {
      var cs = SITE.caseStudies.filter(function (c) { return c.slug === r.slug; })[0];
      if (!cs) { window.location.replace("#/work"); return; }
      viewId = "case";
      html = viewCase(cs.slug);
      title = "Case Study " + cs.num + " — " + cs.title.replace(/&amp;/g, "&");
      navKey = "work";
      activeView = "case-" + cs.slug;
    } else if (r.view === "project") {
      var pj = SITE.projects.filter(function (p) { return p.slug === r.slug; })[0];
      if (!pj) { window.location.replace("#/projects"); return; }
      viewId = "project";
      html = viewProject(pj.slug);
      title = pj.shortName + " — T.N. Technology";
      navKey = "projects";
      activeView = "project-" + pj.slug;
    } else {
      var def = STATIC[r.view] || STATIC.home;
      viewId = r.view;
      html = def.render();
      title = def.title;
      navKey = def.nav || r.view;
      activeView = r.view;
    }

    var host = q("#view-" + viewId);
    if (!host) return;
    host.innerHTML = html;
    bindDots(doc);

    qa(".view").forEach(function (v) { v.classList.toggle("active", v === host); });

    qa("[data-nav]").forEach(function (a) {
      var on = a.dataset.nav === navKey;
      a.classList.toggle("on", on);
    });
    var dropWrap = q(".has-drop");
    if (dropWrap) dropWrap.classList.toggle("on", navKey === "work");

    doc.body.classList.remove("menu-open");
    var mb = q("#menuBtn");
    if (mb) mb.setAttribute("aria-expanded", "false");

    doc.title = title;
    var desc = q('meta[name="description"]');
    if (desc) desc.setAttribute("content", (SITE.identity.metaDescription || ""));

    if (!firstRender) window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    observeIn(host);

    if (viewId === "contact") formStarted = Date.now();
    if (viewId === "competencies") selectPillar("p1");
    if (viewId === "project" && q("#agentPanel")) renderAgentPanel("a1");

    /* the inactive before/after layer must not be announced by screen readers */
    qa(".ba").forEach(function (ba) {
      qa(".ba-layer", ba).forEach(function (layer) {
        layer.setAttribute("aria-hidden", String(!layer.classList.contains(ba.dataset.state || "before")));
      });
    });

    if (!firstRender) {
      var heading = host.querySelector("h1");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    }
    firstRender = false;
  }

  /* ---------------------------------------------------------------- */
  /* boot                                                              */
  /* ---------------------------------------------------------------- */
  buildNav();
  buildFooter();
  dropdown();
  mobileMenu();

  /* canonical link follows deployment.portfolio — one place to configure */
  if (SITE.deployment && SITE.deployment.portfolio) {
    var canon = doc.createElement("link");
    canon.rel = "canonical";
    canon.href = SITE.deployment.portfolio;
    doc.head.appendChild(canon);
  }
  window.addEventListener("hashchange", route);
  route();

  /* safety net: if the observer never reports (background tab, paused
     rendering), anything already on screen is revealed after a beat. */
  setTimeout(function () {
    qa("[data-rv]:not(.in)").forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
    });
  }, 1500);
})();
