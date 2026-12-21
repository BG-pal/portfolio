/* ==========================================================================
   DSCRM (DSPRISTINE) — DASHBOARD-FOCUSED EDITORIAL UX/UI CASE STUDY
   Features both authentic Figma dashboard perspectives (Revenue & Targets
   and Customers & Requirements), cropped decision close-ups, alternating
   screen-beside-explanation layout, and click-to-zoom inspection.
   ========================================================================== */

(function () {
  window.renderDSCRMEditorialCaseStudy = function (project, container) {
    document.body.style.overflow = '';
    const projectNum = (project && project.number) ? project.number : '03';

    container.innerHTML = `
      <article class="ds-editorial" aria-label="DSCRM Dashboard Case Study">

        <!-- TOP NAVIGATION -->
        <div class="mt-topbar">
          <a href="#work" class="mt-back-link" aria-label="Back to selected work">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>All Case Studies</span>
          </a>

          <div class="mt-project-index">PROJECT ${projectNum} OF 04</div>
        </div>

        <!-- ================================================================
             SECTION 01 — PROJECT INTRODUCTION
             ================================================================ -->
        <section id="cs-crm-cover" class="ds-sec ds-sec--cover ds-rev is-visible" aria-label="01 — Project Introduction">
          <div class="ds-cover-head-row">
            <div class="ds-brand-lockup">
              <span class="ds-brand-badge" style="background: #1D4ED8;" aria-hidden="true">DS</span>
              <span class="ds-brand-name">DSCRM · DSPristine</span>
            </div>
          </div>

          <h1 class="ds-h1">
            Structuring Revenue &amp; Customer Visibility Inside One CRM Dashboard.
          </h1>
          <p class="ds-hero-sub">
            A dashboard-focused UX/UI case study for DSCRM (DSPristine) examining how two unified perspectives — Revenue &amp; Targets alongside Customers &amp; Requirements — organize pipeline health, quota tracking, client activity, and pending approvals without visual overload.
          </p>

          <div class="ds-meta-row" role="list" aria-label="Project information">
            <div role="listitem">
              <div class="ds-meta-k">Role</div>
              <div class="ds-meta-v">UI/UX Designer</div>
            </div>
            <div role="listitem">
              <div class="ds-meta-k">Duration</div>
              <div class="ds-meta-v">1 month</div>
            </div>
            <div role="listitem">
              <div class="ds-meta-k">Platform</div>
              <div class="ds-meta-v">Web-based SaaS</div>
            </div>
            <div role="listitem">
              <div class="ds-meta-k">Scope</div>
              <div class="ds-meta-v">Dashboard IA &amp; UI Design</div>
            </div>
            <div role="listitem">
              <div class="ds-meta-k">Tools</div>
              <div class="ds-meta-v">Figma</div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 02 — PROJECT OVERVIEW
             ================================================================ -->
        <section id="cs-crm-overview" class="ds-sec ds-rev" aria-label="02 — Project Overview">
          <div class="ds-eyebrow">02 — PROJECT OVERVIEW</div>
          <h2 class="ds-h2">From Scattered Records to Decision-Ready Clarity.</h2>

          <div class="ds-two-col-prose" style="margin-top: 1.5rem;">
            <div>
              <p class="ds-p">
                <strong>DSCRM (DSPristine)</strong> is an enterprise customer relationship management platform built around daily activity logging, customer accounts, service lines, business requirements, follow-ups, pending approvals, ownership transfers, and user governance.
              </p>
              <p class="ds-p">
                While those underlying operational modules capture detailed account records across dedicated routes, the entry-level <strong>Dashboard</strong> carries the responsibility of translating raw activity into immediate visibility for leadership and account owners.
              </p>
            </div>
            <div>
              <p class="ds-p">
                Working as the <strong>UI/UX Designer</strong> on this web-based SaaS platform in <strong>Figma</strong>, my focus on the dashboard was organizing complex revenue projections, service-line contributions, customer engagement states, and requirement approvals into two calm, scannable views.
              </p>
              <p class="ds-p">
                Rather than turning the home screen into a dense catch-all widget wall, every panel was arranged to answer a clear commercial or operational question first before leading users into module-level actions.
              </p>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 03 — THE DESIGN CHALLENGE
             ================================================================ -->
        <section id="cs-crm-challenge" class="ds-sec ds-rev" aria-label="03 — The Design Challenge">
          <div class="ds-eyebrow">03 — THE DESIGN CHALLENGE</div>
          <h2 class="ds-h2">Financial Forecasting and Account Activity Don’t Mix on One Scroll.</h2>

          <div class="ds-contrast-stage">
            <div class="ds-contrast-grid">
              <div>
                <h3 class="ds-contrast-title">
                  Combining quota targets, pipeline value, and daily customer actions overwhelms a single screen.
                </h3>
                <p class="ds-contrast-body">
                  CRM stakeholders approach the dashboard with two distinct questions: commercial leaders track opportunity value, target attainment, and service-line revenue mix, while delivery and account teams monitor active vs. idle accounts, requirement velocity, and pending approvals.
                </p>
              </div>

              <div class="ds-chain" aria-label="Core dashboard tension points">
                <div class="ds-chain-row">
                  <span class="ds-chain-num">01</span>
                  <span class="ds-chain-text">Pipeline value vs. close probability separation</span>
                  <span class="ds-chain-team">Revenue &amp; Targets</span>
                </div>
                <div class="ds-chain-row">
                  <span class="ds-chain-num">02</span>
                  <span class="ds-chain-text">Overall quota gauge paired with service-line breakdown</span>
                  <span class="ds-chain-team">Quota Health</span>
                </div>
                <div class="ds-chain-row">
                  <span class="ds-chain-num">03</span>
                  <span class="ds-chain-text">Individual sales leaderboards &amp; multi-year comparisons</span>
                  <span class="ds-chain-team">Performance</span>
                </div>
                <div class="ds-chain-row">
                  <span class="ds-chain-num">04</span>
                  <span class="ds-chain-text">Active vs. idle customers and incoming requirement volume</span>
                  <span class="ds-chain-team">Customers</span>
                </div>
                <div class="ds-chain-row">
                  <span class="ds-chain-num">05</span>
                  <span class="ds-chain-text">Top account visibility &amp; pending requirement approvals</span>
                  <span class="ds-chain-team">Governance</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 04 — UNDERSTANDING DASHBOARD INFORMATION
             ================================================================ -->
        <section id="cs-crm-ia" class="ds-sec ds-rev" aria-label="04 — Understanding Dashboard Information">
          <div class="ds-eyebrow">04 — UNDERSTANDING DASHBOARD INFORMATION</div>
          <h2 class="ds-h2">Two Complementary Perspectives Inside One Shell.</h2>
          <p class="ds-p">
            Rather than burying customer operations beneath long financial reports, the dashboard pivots cleanly between two peer tabs while keeping global scope controls — <em>View Level</em> (<em>Org | Service | Sales</em>), <em>View By</em> (<em>Monthly | Quarterly | Yearly</em>), and <em>Financial Year</em> — anchored right beside them.
          </p>

          <div class="ds-role-ledger" aria-label="Comparison of the two DSCRM dashboard perspectives">
            <div class="ds-role-line">
              <span class="ds-role-idx">01 · PERSPECTIVE</span>
              <span class="ds-role-title">Revenue &amp; Targets</span>
              <span class="ds-role-scope">Commercial pipeline progression, target achievement gauge, service-line revenue share, monthly quota bars, sales leaderboards, and year-over-year service-line comparisons.</span>
              <span class="ds-role-mods">Total Value · Under Pipeline · Nearer to Close · Closed &amp; Won · Closed &amp; Lost · Overall Target Achievements · Service Line Breakdown · Service Line Performance · Sales Team Top Performers · Sales Team Performance · Service Line Revenue Comparison</span>
            </div>
            <div class="ds-role-line">
              <span class="ds-role-idx">02 · PERSPECTIVE</span>
              <span class="ds-role-title">Customers &amp; Requirements</span>
              <span class="ds-role-scope">Client base continuity, short-term customer vs. requirement intake trends, service-line requirement distribution, top client concentration, and inline approval queues.</span>
              <span class="ds-role-mods">Total / Active / Idle Customers · Total / Active Requirements · Activity Trend · Service Line Requirement Trend · Top 5 Customers · Pending Requirement Approvals</span>
            </div>
          </div>

          <p class="ds-boundary-note">
            Persistent left-rail navigation and header actions (+ Create Customer, + Add Requirement) remain fixed across both views so switching between commercial health and account activity never resets working context.
          </p>
        </section>

        <!-- ================================================================
             SECTION 05 — REVENUE & TARGETS DASHBOARD
             ================================================================ -->
        <section id="cs-crm-revenue" class="ds-sec ds-rev" aria-label="05 — Revenue & Targets Dashboard">
          <div class="ds-eyebrow">05 — REVENUE &amp; TARGETS DASHBOARD</div>
          <h2 class="ds-h2">Moving From Macro Pipeline Value to Performer &amp; Fiscal Comparisons.</h2>

          <!-- Row 1: Complete Revenue & Targets Screen Left · Overview & Top Hierarchy Right -->
          <div class="ds-pair" style="margin-top: 2.5rem;">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/dscrm/revenue-targets-full.png" data-zoom-title="DSCRM — Complete Revenue & Targets Dashboard">
                  <img src="assets/dscrm/revenue-targets-full.png" alt="Complete Revenue & Targets dashboard view showing KPI cards, Overall Target Achievements gauge, Service Line Breakdown, Service Line Performance, Sales Team Top Performers, Sales Team Performance, and Service Line Revenue Comparison" />
                </figure>
                <div class="ds-frame-hint">Click full dashboard to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">PERSPECTIVE 01 · FULL-PAGE HIERARCHY</div>
              <h3 class="ds-h3">Layered Executive Reading From Totals Down to Breakdown</h3>
              <p class="ds-p">
                The <strong>Revenue &amp; Targets</strong> workspace guides stakeholders vertically from immediate summary figures to granular attribution without mixing competing chart scales in a single card.
              </p>
              <ul class="ds-bullets">
                <li><strong>Five-Stage Revenue Overview:</strong> Top KPI cards sequence <em>Total Value</em>, <em>Under Pipeline</em>, <em>Nearer to Close</em>, <em>Closed &amp; Won</em>, and <em>Closed &amp; Lost</em> cleanly across the opening row so open potential stays separate from realized wins.</li>
                <li><strong>Gauge + Breakdown Pairing:</strong> Directly below KPIs, <em>Overall Target Achievements</em> translates macro attainment onto a segmented semicircular gauge beside <em>Service Line Breakdown</em>, where a donut chart pairs with a deal-count and revenue table (plus an inline <em>Requirements | Revenue</em> toggle).</li>
              </ul>
            </div>
          </div>

          <!-- Row 2: Explanation Left · Cropped Comparative & Leaderboard Panels Right -->
          <div class="ds-pair ds-pair--reverse">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/dscrm/crop-performers-comparison.png" data-zoom-title="Revenue & Targets — Performance Charts, Top Performers & Fiscal Comparison">
                  <img src="assets/dscrm/crop-performers-comparison.png" alt="Close-up of Service Line Performance bar chart, Sales Team Top Performers leaderboard, Sales Team Performance bars, and Service Line Revenue Comparison dot plot" loading="lazy" />
                </figure>
                <div class="ds-frame-hint">Click panel group to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">QUOTA ATTAINMENT &amp; COMPARISONS</div>
              <h3 class="ds-h3">Connecting Monthly Targets, Team Execution, and Year-on-Year Shifts</h3>
              <p class="ds-p">
                Lower cards isolate distinct analytical questions so managers can drill down cleanly from service-line execution to individual performance and fiscal growth:
              </p>
              <ul class="ds-bullets">
                <li><strong>Service Line Performance:</strong> Paired blue (<em>Target Allotted</em>) and green (<em>Target Achieved</em>) monthly columns expose exactly which months exceeded or fell short of plan for the chosen service line.</li>
                <li><strong>Sales Team Top Performers &amp; User Performance:</strong> Balances a quick 1–5 leaderboard (using target progress bars and completion ratios) alongside a full <em>Sales Team Performance</em> view comparing each representative’s achieved bar against allotted gray target caps.</li>
                <li><strong>Service Line Revenue Comparison:</strong> Uses a minimal horizontal dot-range plot to contrast <em>Previous FY</em> vs. <em>Current FY</em> totals across <em>Training</em>, <em>Projects</em>, and <em>Staffing</em> — making directional shifts legible without heavy stacked bars.</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 06 — CUSTOMERS & REQUIREMENTS DASHBOARD
             ================================================================ -->
        <section id="cs-crm-customers" class="ds-sec ds-rev" aria-label="06 — Customers & Requirements Dashboard">
          <div class="ds-eyebrow">06 — CUSTOMERS &amp; REQUIREMENTS DASHBOARD</div>
          <h2 class="ds-h2">Balancing Client Health, Demand Velocity, and Pending Approvals.</h2>

          <div class="ds-pair" style="margin-top: 2.5rem;">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/dscrm/customers-requirements-full.png" data-zoom-title="DSCRM — Complete Customers & Requirements Dashboard">
                  <img src="assets/dscrm/customers-requirements-full.png" alt="Complete Customers & Requirements dashboard showing Total/Active/Idle Customers, Total/Active Requirements, Activity Trend line chart, Service Line Requirement Trend pie chart, Top 5 Customers, and Pending Requirement Approvals" loading="lazy" />
                </figure>
                <div class="ds-frame-hint">Click full dashboard to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">PERSPECTIVE 02 · RELATIONSHIPS &amp; DEMAND</div>
              <h3 class="ds-h3">Uniting Account Continuity With Operational Bottlenecks</h3>
              <p class="ds-p">
                Switching to <strong>Customers &amp; Requirements</strong> shifts the dashboard’s spatial hierarchy from financial targets to relationship momentum and approval readiness:
              </p>
              <ul class="ds-bullets">
                <li><strong>3 + 2 Segmented KPI Strip:</strong> Groups customer health cards (<em>Total Customers</em>, <em>Active Customers</em>, <em>Idle Customers</em>) separately from workload volume (<em>Total Requirements</em>, <em>Active Requirements</em>) using subtle card clustering so two operational concepts read distinctly in one row.</li>
                <li><strong>Activity Trend vs. Service Line Demand:</strong> Places a dual-series <em>Last 30 days</em> timeline (comparing <em>New Customers</em> vs. <em>New Requirements</em> with crisp hover callouts) directly beside a proportional <em>Service Line Requirement Trend</em> chart across <em>Staffing</em>, <em>Training</em>, and <em>Projects</em>.</li>
                <li><strong>Top 5 Customers &amp; Pending Approvals:</strong> Combines a ranked bar + progress summary for top client contribution right next to the <em>Pending Requirement Approvals</em> queue, surfacing items needing immediate sign-off directly on the dashboard.</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 07 — KEY DASHBOARD DESIGN DECISIONS (CROPPED CLOSE-UPS)
             ================================================================ -->
        <section id="cs-crm-decisions" class="ds-sec ds-rev" aria-label="07 — Key Dashboard Design Decisions">
          <div class="ds-eyebrow">07 — KEY DASHBOARD DESIGN DECISIONS</div>
          <h2 class="ds-h2">How Visual Choices Make Complex CRM Data Readable.</h2>

          <!-- DECISION 01: SEMANTIC KPI STRIP -->
          <div class="ds-pair" style="margin-top: 2.25rem;">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/dscrm/crop-kpi-strip.png" data-zoom-title="Decision 01 — Semantic Coding Across Revenue Overview KPI Cards">
                  <img src="assets/dscrm/crop-kpi-strip.png" alt="Close-up of the five Revenue Overview KPI cards showing Total Value, Nearer to Close, Under Pipeline, Closed & Won, and Closed & Lost" loading="lazy" />
                </figure>
                <div class="ds-frame-hint">Click close-up to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">DECISION 01 · SEMANTIC KPI DIFFERENTIATION</div>
              <h3 class="ds-h3">Preventing Misreads Across Five Monetary KPI Cards</h3>
              <p class="ds-p">
                <strong>Design challenge:</strong> Placing five large currency figures side by side risks conflating active pipeline projections with realized revenue or lost value.
              </p>
              <p class="ds-p">
                <strong>Decision &amp; rationale:</strong> Anchored each card with a subtle vertical accent bar and matching circular icon badge — cobalt for overall opportunity volume, amber for high-probability deals nearing close, violet for active pipeline, emerald for closed wins, and red for lost deals — backed by concise uppercase descriptors beneath each total.
              </p>
            </div>
          </div>

          <!-- DECISION 02: TARGET GAUGE + BREAKDOWN TABLE PAIRING -->
          <div class="ds-pair ds-pair--reverse">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/dscrm/crop-target-breakdown.png" data-zoom-title="Decision 02 — Pairing Overall Target Gauge With Service Line Breakdown Table">
                  <img src="assets/dscrm/crop-target-breakdown.png" alt="Close-up of Overall Target Achievements gauge next to Service Line Breakdown donut chart and deal/revenue table" loading="lazy" />
                </figure>
                <div class="ds-frame-hint">Click close-up to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">DECISION 02 · MACRO GOAL VS. SOURCE CONTRIBUTION</div>
              <h3 class="ds-h3">Connecting Target Progress Directly to Service-Line Share</h3>
              <p class="ds-p">
                <strong>Design challenge:</strong> Knowing overall target achievement means very little without seeing which service lines generated the underlying deals and revenue.
              </p>
              <p class="ds-p">
                <strong>Decision &amp; rationale:</strong> Positioned the quick-scan <em>Overall Target Achievements</em> gauge beside <em>Service Line Breakdown</em>, pairing a proportional donut with an aligned deal-count and revenue table plus an inline <em>Requirements | Revenue</em> switcher to reuse card real estate cleanly.
              </p>
            </div>
          </div>

          <!-- DECISION 03: TOP CUSTOMERS + INLINE APPROVAL QUEUE -->
          <div class="ds-pair">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/dscrm/crop-customers-actions.png" data-zoom-title="Decision 03 — Top 5 Customers Dual Visualization & Pending Requirement Approvals">
                  <img src="assets/dscrm/crop-customers-actions.png" alt="Close-up of Top 5 Customers vertical bar chart plus ranked summary cards beside Pending Requirement Approvals list" loading="lazy" />
                </figure>
                <div class="ds-frame-hint">Click close-up to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">DECISION 03 · INSIGHT BESIDE ACTIONABILITY</div>
              <h3 class="ds-h3">Surfacing Pending Approvals Next to Top Client Rankings</h3>
              <p class="ds-p">
                <strong>Design challenge:</strong> Keeping high-priority requirement approvals hidden exclusively behind sidebar navigation slows operational turnaround for administrators.
              </p>
              <p class="ds-p">
                <strong>Decision &amp; rationale:</strong> Placed <em>Pending Requirement Approvals</em> directly alongside <em>Top 5 Customers</em> on Tab 02, displaying role title, service-line pill, client name, creator, and timestamp per item so urgent requests stand out immediately while top-client ranking supports instant toggling between <em>Requirements</em> and <em>Revenue</em>.
              </p>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 08 — LEARNINGS
             ================================================================ -->
        <section id="cs-crm-learnings" class="ds-sec ds-rev" aria-label="08 — Learnings">
          <div class="ds-closing-card">
            <h2 class="ds-closing-title">Learnings</h2>
            <p class="ds-closing-body">
              Designing the DSCRM dashboard reinforced that clarity in data-heavy enterprise products starts with deciding what should not compete on the same scroll. Separating Revenue &amp; Targets from Customers &amp; Requirements preserved shared filters and persistent navigation while giving financial forecasting, comparative quota charts, and daily client approvals room to scan effortlessly.
            </p>
          </div>
        </section>

        <!-- PORTFOLIO PROJECT NAVIGATION FOOTER -->
        ${typeof renderExploreMoreWork === 'function' ? renderExploreMoreWork('dscrm') : ''}

        <!-- IMAGE ZOOM MODAL -->
        <div id="dsZoomOverlay" class="ds-zoom-overlay" role="dialog" aria-modal="true" aria-labelledby="dsZoomHeading" hidden>
          <div class="ds-zoom-box">
            <div class="ds-zoom-top">
              <span id="dsZoomHeading">Preview</span>
              <button type="button" id="dsZoomCloseBtn" class="ds-zoom-x" aria-label="Close enlarged image">×</button>
            </div>
            <div class="ds-zoom-img-wrap">
              <img id="dsZoomImg" src="" alt="" />
            </div>
          </div>
        </div>
      </article>
    `;

    initDSCRMEditorial(container);
  };

  function initDSCRMEditorial(root) {
    const overlay = root.querySelector('#dsZoomOverlay');
    const zoomImg = root.querySelector('#dsZoomImg');
    const zoomTitle = root.querySelector('#dsZoomHeading');
    const closeBtn = root.querySelector('#dsZoomCloseBtn');

    function openZoom(src, title) {
      if (!overlay || !zoomImg) return;
      zoomImg.src = src;
      zoomImg.alt = title || 'DSCRM dashboard preview';
      if (zoomTitle) zoomTitle.textContent = title || 'Preview';
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeZoom() {
      if (!overlay) return;
      overlay.hidden = true;
      document.body.style.overflow = '';
    }

    root.querySelectorAll('[data-zoom-src]').forEach((el) => {
      el.addEventListener('click', () => {
        openZoom(el.dataset.zoomSrc, el.dataset.zoomTitle);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeZoom);
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeZoom();
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !overlay.hidden) closeZoom();
      });
    }
  }
})();
