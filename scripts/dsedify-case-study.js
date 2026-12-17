/* ==========================================================================
   DSEDIFY COMMAND CENTER — EDITORIAL UX/UI CASE STUDY (SECTIONS 01–09)
   Design-perspective case study narrative paired beside viewport-fitted UI
   screens. Zero placeholder-data narration, alternating editorial rhythm.
   ========================================================================== */

(function () {
  window.renderDSEdifyEditorialCaseStudy = function (project, container) {
    document.body.style.overflow = '';
    const projectNum = (project && project.number) ? project.number : '02';

    container.innerHTML = `
      <article class="ds-editorial" aria-label="DSEdify Command Center Case Study">

        <!-- Top Navigation -->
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
             SECTION 01 — PROJECT COVER
             ================================================================ -->
        <section id="cs-ds-cover" class="ds-sec ds-sec--cover ds-rev is-visible" aria-label="01 — Project Cover">
          <div class="ds-cover-head-row">
            <div class="ds-brand-lockup">
              <span class="ds-brand-badge" aria-hidden="true">DS</span>
              <span class="ds-brand-name">DSEdify Command Center</span>
            </div>

            <a
              href="https://www.figma.com/design/XQl19LmIgJGrvU9qQQQO4v/DSEdify-Command-App?node-id=0-1&t=1k2ZHMNzmBLpvasK-1"
              target="_blank"
              rel="noopener noreferrer"
              class="ds-figma-cta"
              aria-label="Open DSEdify Figma design file in a new tab"
            >
              <span>View Figma File</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <h1 class="ds-h1">Designing Role-Focused Clarity for Training Operations.</h1>
          <p class="ds-cover-sub">
            An internal learning management and operations platform that streamlines admissions, batch execution, fee tracking, campus placement drives, and corporate training through workspaces adapted to six predefined login roles.
          </p>

          <div class="ds-meta-row" aria-label="Project metadata">
            <div>
              <div class="ds-meta-k">Role</div>
              <div class="ds-meta-v">UI/UX Designer</div>
            </div>
            <div>
              <div class="ds-meta-k">Duration</div>
              <div class="ds-meta-v">5 months</div>
            </div>
            <div>
              <div class="ds-meta-k">Platform</div>
              <div class="ds-meta-v">Web Application</div>
            </div>
            <div>
              <div class="ds-meta-k">Responsibility</div>
              <div class="ds-meta-v">End-to-end UX and UI Design</div>
            </div>
            <div>
              <div class="ds-meta-k">Tools</div>
              <div class="ds-meta-v">
                <a
                  href="https://www.figma.com/design/XQl19LmIgJGrvU9qQQQO4v/DSEdify-Command-App?node-id=0-1&t=1k2ZHMNzmBLpvasK-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ds-meta-link"
                >Figma ↗</a>
              </div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 02 — PROJECT OVERVIEW
             ================================================================ -->
        <section id="cs-ds-overview" class="ds-sec ds-rev" aria-label="02 — Project Overview">
          <div class="ds-eyebrow">02 — PROJECT OVERVIEW</div>
          <h2 class="ds-h2">Connecting Academic, Financial, and Placement Operations.</h2>

          <div class="ds-two-col-prose">
            <div>
              <p class="ds-p">
                <strong>DSEdify Command Center</strong> serves as the single operational hub coordinating student intake, batch scheduling, fee installments, placement drives, corporate training engagements, and bidirectional feedback.
              </p>
              <p class="ds-p">
                Instead of maintaining isolated interfaces per workflow, the goal was creating a unified platform where distinct teams collaborate on shared records without wading through irrelevant operational clutter.
              </p>
            </div>
            <div>
              <p class="ds-p">
                Working as the <strong>UI/UX Designer</strong> at <strong>Dyashin Technosoft</strong> over a <strong>5-month</strong> engagement, I structured the layout architecture, role-scoped workflows, and reusable Figma component system across the web platform.
              </p>
              <p class="ds-p">
                Access permissions for each login were predefined ahead of the interface work; my focus was shaping intuitive hierarchy, visual restraint, and task speed around those boundaries.
              </p>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 03 — THE CHALLENGE
             ================================================================ -->
        <section id="cs-ds-challenge" class="ds-sec ds-rev" aria-label="03 — The Challenge">
          <div class="ds-eyebrow">03 — THE CHALLENGE</div>
          <h2 class="ds-h2">One Lifecycle, Six Distinct Operational Priorities.</h2>

          <div class="ds-contrast-stage">
            <div class="ds-contrast-grid">
              <div>
                <h3 class="ds-contrast-title">A universal dashboard slows every specialized role down.</h3>
                <p class="ds-contrast-copy">
                  While every team operates on the same underlying learner and training data, each team carries a completely different daily mental model — from rapid prospect follow-up and classroom attendance to long-horizon revenue oversight.
                </p>
              </div>

              <div class="ds-chain" aria-label="Cross-team operational handoff sequence">
                <div class="ds-chain-row">
                  <span class="ds-chain-num">01</span>
                  <span class="ds-chain-text">Multi-channel prospect intake and interaction follow-up</span>
                  <span class="ds-chain-team">Counselor</span>
                </div>
                <div class="ds-chain-row">
                  <span class="ds-chain-num">02</span>
                  <span class="ds-chain-text">Batch allocation, trainee records, installments &amp; ticket routing</span>
                  <span class="ds-chain-team">Moderator</span>
                </div>
                <div class="ds-chain-row">
                  <span class="ds-chain-num">03</span>
                  <span class="ds-chain-text">Scheduled delivery, attendance capture &amp; bidirectional feedback</span>
                  <span class="ds-chain-team">Trainer</span>
                </div>
                <div class="ds-chain-row">
                  <span class="ds-chain-num">04</span>
                  <span class="ds-chain-text">College partnerships, placement drives &amp; corporate accounts</span>
                  <span class="ds-chain-team">Campus &amp; Corporate</span>
                </div>
                <div class="ds-chain-row">
                  <span class="ds-chain-num">05</span>
                  <span class="ds-chain-text">Cross-program telemetry, waiver approvals &amp; governance</span>
                  <span class="ds-chain-team">Admin</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 04 — UNDERSTANDING THE SIX LOGINS
             ================================================================ -->
        <section id="cs-ds-users" class="ds-sec ds-rev" aria-label="04 — Understanding the Six Logins">
          <div class="ds-eyebrow">04 — UNDERSTANDING THE SIX LOGINS</div>
          <h2 class="ds-h2">Interfaces Scoped to Predefined Team Authority.</h2>
          <p class="ds-p">
            All logins inherit a single spatial framework so teams collaborate smoothly, while navigation and modules adapt tightly to each login’s existing scope.
          </p>

          <div class="ds-role-ledger" aria-label="Overview of six predefined login roles">
            <div class="ds-role-line">
              <span class="ds-role-idx">01 · CORE</span>
              <span class="ds-role-title">Moderator</span>
              <span class="ds-role-scope">Bridges admission queues with ongoing academic batches, trainee payment tracking, and ticket resolution.</span>
              <span class="ds-role-mods">Enrollments · Batches · Trainees · Payments · Ticket Center</span>
            </div>
            <div class="ds-role-line">
              <span class="ds-role-idx">02 · CORE</span>
              <span class="ds-role-title">Admin</span>
              <span class="ds-role-scope">Consolidates operational oversight, fee waiver governance, program structures, and regional financial breakdowns.</span>
              <span class="ds-role-mods">3-Tab Dashboard · Fee Waivers · Programs · Locations · Roles</span>
            </div>
            <div class="ds-role-line">
              <span class="ds-role-idx">03 · CORE</span>
              <span class="ds-role-title">Counselor</span>
              <span class="ds-role-scope">Separates high-volume lead intake by origin channel while unifying follow-up progress in a visual pipeline.</span>
              <span class="ds-role-mods">Lead Dashboard · Channel Queues · Lead Activity Board</span>
            </div>
            <div class="ds-role-line">
              <span class="ds-role-idx">04 · CORE</span>
              <span class="ds-role-title">Campus Connect</span>
              <span class="ds-role-scope">Aligns college onboarding and MOU renewal tracking with multi-round campus drive configuration and selection.</span>
              <span class="ds-role-mods">MOU Dashboard · Colleges · Drives · Assessments · Events</span>
            </div>
            <div class="ds-role-line">
              <span class="ds-role-idx">05 · SUPPORT</span>
              <span class="ds-role-title">Trainer</span>
              <span class="ds-role-scope">Prioritises classroom execution with a pared-back navigation set focused on sessions, QR attendance, and feedback.</span>
              <span class="ds-role-mods">Session Calendar · Batches · Attendance · Feedback Insights</span>
            </div>
            <div class="ds-role-line">
              <span class="ds-role-idx">06 · SUPPORT</span>
              <span class="ds-role-title">Corporate Connect</span>
              <span class="ds-role-scope">Coordinates enterprise client training programs, internal and external faculty allocation, and client revenue mix.</span>
              <span class="ds-role-mods">Command Center · Companies · Trainers · Batches · Assessments</span>
            </div>
          </div>

          <p class="ds-boundary-note">
            Because role permissions were already fixed in the platform, the UX challenge was calibrating information density and hierarchy for each team’s real workflow.
          </p>
        </section>

        <!-- ================================================================
             SECTION 05 — COMMAND CENTER DASHBOARD
             ================================================================ -->
        <section id="cs-ds-command" class="ds-sec ds-rev" aria-label="05 — Command Center Dashboard">
          <div class="ds-eyebrow">05 — COMMAND CENTER DASHBOARD</div>
          <h2 class="ds-h2">Establishing a Clear Visual Rhythm for Daily Decisions.</h2>

          <div class="ds-pair ds-pair--wide-copy" style="margin-top: 2rem;">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/dsedify/command-center-dashboard.png" data-zoom-title="Command Center Dashboard">
                  <img src="assets/dsedify/command-center-dashboard.png" alt="Command Center Dashboard layout hierarchy" />
                </figure>
                <div class="ds-frame-hint">Click screen to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">DASHBOARD ARCHITECTURE</div>
              <h3 class="ds-h3">Layered From Immediate Status to Deep Schedules</h3>
              <p class="ds-p">
                The Command Center is designed around a deliberate scanning order so decision-makers grasp overall operational health in seconds before moving into granular schedules or historical trends.
              </p>
              <ul class="ds-bullets">
                <li><strong>Uniform Summary Anchors:</strong> Balanced KPI cards sit directly above deeper visualizations alongside a single customization trigger, giving teams an immediate pulse check without competing visual weights.</li>
                <li><strong>Side-by-Side Operational Context:</strong> Pairing active client engagements on the left with a category revenue breakdown and date filter on the right lets users correlate ongoing activity with financial distribution in one glance.</li>
                <li><strong>Progressive Drill-Down Structure:</strong> Keeping navigation in a compact collapsible left rail reserves maximum horizontal room for scannable data tables and calendars.</li>
              </ul>
            </div>
          </div>

          <!-- Lower Scroll Section Pairing -->
          <div class="ds-pair ds-pair--reverse">
            <div class="ds-pair-media">
              <div class="ds-frame">
                <video autoplay loop muted playsinline preload="metadata" aria-label="Session Calendar and Longitudinal Trend pairing">
                  <source src="assets/corporate-connect-team.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">MASTER-DETAIL &amp; TREND PAIRING</div>
              <h3 class="ds-h3">Separating Daily Scheduling From Annual Trends</h3>
              <p class="ds-p">
                Below the top summaries, a monthly calendar works as a direct master filter for adjacent timed session slots. Selecting any active date updates the day’s trainer assignments immediately without triggering a page transition.
              </p>
              <p class="ds-p">
                Placing the longitudinal enrollment area curve in its own full-width band below daily schedules ensures historical forecasting never competes with immediate operational tasks.
              </p>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 06 — SELECTED ROLE-SPECIFIC EXPERIENCES (ALTERNATING L/R)
             ================================================================ -->
        <section id="cs-ds-experiences" class="ds-sec ds-rev" aria-label="06 — Selected Role-Specific Experiences">
          <div class="ds-eyebrow">06 — SELECTED ROLE-SPECIFIC EXPERIENCES</div>
          <h2 class="ds-h2">Purpose-Built Workflows Across Operational Teams.</h2>

          <!-- EXPERIENCE 1: ADMIN (LEFT SCREEN · RIGHT COPY) -->
          <div class="ds-pair" style="margin-top: 2.5rem;">
            <div class="ds-pair-media">
              <div class="ds-frame">
                <video id="dsAdminExpVideo" autoplay loop muted playsinline preload="auto" aria-label="Admin role tabbed analytics and fee waiver actions">
                  <source src="assets/admin-team.mp4" type="video/mp4" />
                </video>
              </div>
              <div class="ds-cue-links" id="dsAdminCues" aria-label="Inspect Admin views">
                <button type="button" class="ds-cue-btn is-active" data-time="2.5">Batches Lens</button>
                <button type="button" class="ds-cue-btn" data-time="6.2">Finance Privacy Mask</button>
                <button type="button" class="ds-cue-btn" data-time="10.5">Waiver Approvals</button>
                <button type="button" class="ds-cue-btn" data-time="22.0">Regional Breakdown</button>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">ADMIN · GOVERNANCE &amp; FINANCIAL OVERSIGHT</div>
              <h3 class="ds-h3">Preventing Executive Overload Through Tabbed Lenses</h3>
              <p class="ds-p">
                Administrators track academic capacity, sensitive cashflow, waiver requests, and international program metrics together. Stacking every chart on one endless page creates cognitive fatigue and makes cross-referencing harder.
              </p>
              <ul class="ds-bullets">
                <li><strong>Anchored Switcher Design:</strong> A fixed global summary row stays constant above three focused tabs — isolating batch capacity, financial health, and regional currency views into clean, digestible viewports.</li>
                <li><strong>Direct Actionability on Exceptions:</strong> Instead of forcing Admins into secondary detail views to sign off routine fee waivers, inline approval actions sit right inside the dashboard queue alongside an optional drill-down link.</li>
              </ul>
            </div>
          </div>

          <!-- EXPERIENCE 2: CAMPUS CONNECT MOU DASHBOARD (LEFT COPY · RIGHT SCREEN) -->
          <div class="ds-pair ds-pair--reverse">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--scroll ds-frame--zoom" data-zoom-src="assets/campus-connect-dashboard.png" data-zoom-title="Campus Connect — Partnership & Placement Dashboard">
                  <img src="assets/campus-connect-dashboard.png" alt="Campus Connect Dashboard fitted inside scrollable laptop frame" loading="lazy" />
                </figure>
                <div class="ds-frame-hint">Scroll inside frame or click to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">CAMPUS CONNECT · PARTNERSHIP HEALTH</div>
              <h3 class="ds-h3">Surfacing Renewal Risks Ahead of Campus Drives</h3>
              <p class="ds-p">
                Campus teams coordinate college onboarding alongside active recruitment schedules. If a partner institution’s agreement is nearing expiration, discovering it mid-drive causes preventable coordination delays.
              </p>
              <p class="ds-p">
                This layout pairs overall partnership status distribution directly beside a prioritized expiry tracker, ensuring time-sensitive renewals stand out immediately before users scroll into recruitment conversion metrics and drive listings.
              </p>
            </div>
          </div>

          <!-- EXPERIENCE 3: CAMPUS CONNECT DRIVE SETUP & SELECTION (LEFT SCREENS · RIGHT COPY) -->
          <div class="ds-pair">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <div class="ds-frame-stack ds-frame-stack--2col">
                  <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/campus-connect-drive-creation.png" data-zoom-title="Create Drive — Progressive Form Grouping">
                    <img src="assets/campus-connect-drive-creation.png" alt="Create Drive form structure" loading="lazy" />
                  </figure>
                  <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/campus-connect-recruitment.png" data-zoom-title="Drive Details — Sequential Round Tracking">
                    <img src="assets/campus-connect-recruitment.png" alt="Drive Details round progression" loading="lazy" />
                  </figure>
                </div>
                <div class="ds-frame-hint">Click either screen to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">CAMPUS CONNECT · DRIVE WORKFLOW</div>
              <h3 class="ds-h3">Structured Configuration Linked to Stage Progression</h3>
              <p class="ds-p">
                Setting up a campus placement drive combines general logistics, strict academic cutoff thresholds, test violation tolerances, and customizable evaluation rounds. Presenting all parameters inside a dense continuous form invites configuration mistakes.
              </p>
              <p class="ds-p">
                Breaking setup into distinct visual blocks allows coordinators to audit eligibility rules cleanly before publishing. Once active, the tracking view connects the shareable registration link directly above sequential round blocks so coordinators read candidate movement effortlessly from round to round.
              </p>
            </div>
          </div>

          <!-- EXPERIENCE 4: TRAINER & BIDIRECTIONAL FEEDBACK SYSTEM (LEFT COPY · RIGHT SCREEN) -->
          <div class="ds-pair ds-pair--reverse">
            <div class="ds-pair-media">
              <div class="ds-frame">
                <video autoplay loop muted playsinline preload="metadata" aria-label="Trainer workspace focusing on sessions and structured feedback insights">
                  <source src="assets/trainer-team.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">TRAINER &amp; TWO-WAY FEEDBACK DESIGN</div>
              <h3 class="ds-h3">Making Feedback Easy to Give, Convey, and Sort</h3>
              <p class="ds-p">
                Trainers operate in an intentionally trimmed workspace removed from billing, lead sales, or admin setup so they can focus purely on daily session calendars, QR attendance, and classroom feedback.
              </p>
              <p class="ds-p">
                The <strong>Feedback System</strong> was designed around <strong>bidirectional exchange</strong> — supporting structured evaluation flows in both directions (<em>Student → Trainer</em> on teaching delivery, and <em>Trainer → Student</em> on trainee participation and subject readiness) through guided, low-friction steps so anyone can clearly convey constructive feedback.
              </p>
              <p class="ds-p">
                On the review interface, dedicated controls for subject filtering, chronological or rating-based sorting (<em>Newest</em>, <em>Highest Rating</em>, <em>Lowest Rating</em>), and sentiment classification (<em>Appreciation</em> vs <em>Suggestion</em>) let teams quickly isolate actionable insights rather than scanning unorganized text logs.
              </p>
            </div>
          </div>

          <!-- EXPERIENCE 5: MODERATOR & COUNSELOR (HONEST FIGMA LIMIT DISCLOSURE) -->
          <div class="ds-pair">
            <div class="ds-pair-media">
              <div class="ds-frame-stack ds-frame-stack--2col">
                <div class="ds-missing-frame">
                  <span class="ds-missing-pill">MODERATOR · FIGMA NODES 1:19491 / 1:20093 / 1:23682</span>
                  <h4 class="ds-missing-title">Screen Export Unavailable</h4>
                  <p class="ds-missing-text">
                    High-resolution PNG exports for Moderator views were blocked by Figma’s Starter plan MCP quota. Verified workflows cover unassigned-to-assigned batch placement, tabbed trainee profiles isolating payment balances, and simplified support ticket triage.
                  </p>
                </div>

                <div class="ds-missing-frame">
                  <span class="ds-missing-pill">COUNSELOR · FIGMA NODES 1:39166 / 1:39286 / 1:39484</span>
                  <h4 class="ds-missing-title">Screen Export Unavailable</h4>
                  <p class="ds-missing-text">
                    High-resolution PNG exports for Counselor views were blocked by the Starter plan quota. Verified architecture pairs source-segmented lead tables alongside a column-based interaction board tracking conversion stages.
                  </p>
                </div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">MODERATOR &amp; COUNSELOR · VERIFIED ARCHITECTURE</div>
              <h3 class="ds-h3">Separating Dense Records From Fast Status Triage</h3>
              <p class="ds-p">
                Where PNG exports could not be retrieved under the Figma quota limit, the underlying structural decisions verified in the design file follow the same principle of task clarity:
              </p>
              <ul class="ds-bullets">
                <li><strong>Moderator Task Separation:</strong> Instead of overloading single trainee tables with attendance logs and fee balances together, detailed trainee views isolate personal records, batch attendance, installment summaries, and reviews behind clean internal tabs.</li>
                <li><strong>Counselor Intake vs Follow-Up Split:</strong> Keeping inbound prospects grouped by acquisition channel preserves source-specific metadata, while pivoting to a stage-column interaction board gives counsellors an immediate visual read on conversion bottlenecks.</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 07 — KEY DESIGN DECISIONS (VISUAL + REASONING BESIDE IT)
             ================================================================ -->
        <section id="cs-ds-decisions" class="ds-sec ds-rev" aria-label="07 — Key Design Decisions">
          <div class="ds-eyebrow">07 — KEY DESIGN DECISIONS</div>
          <h2 class="ds-h2">Why Specific Interface Choices Were Taken.</h2>

          <!-- DECISION 01: PRIVACY MASK IN ADMIN FINANCE -->
          <div class="ds-pair" style="margin-top: 2rem;">
            <div class="ds-pair-media">
              <div class="ds-frame">
                <video id="dsPrivacyDecisionVid" autoplay loop muted playsinline preload="metadata" aria-label="Admin Finance privacy toggle masking confidential revenue totals">
                  <source src="assets/admin-team.mp4#t=5,11" type="video/mp4" />
                </video>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">DECISION 01 · CONTEXTUAL PRIVACY</div>
              <h3 class="ds-h3">Inline Revenue Masking During Shared Reviews</h3>
              <div class="ds-decision-pair-meta">
                <div>
                  <div class="ds-decision-point-label">Design Challenge</div>
                  <p class="ds-p">Operational administrators routinely inspect enrollment counts or clear fee waivers alongside staff members in shared environments where displaying gross financial totals creates unintended exposure.</p>
                </div>
                <div>
                  <div class="ds-decision-point-label">Decision &amp; Rationale</div>
                  <p class="ds-p">Placed an inline visibility toggle directly inside the revenue gauge so sensitive totals can be masked immediately while leaving waiver approval controls and status distributions interactive. <strong>Trade-off:</strong> requires a manual toggle whenever totals need repeated checking.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- DECISION 02: MULTI-SECTION DRIVE FORM -->
          <div class="ds-pair ds-pair--reverse">
            <div class="ds-pair-media">
              <div class="ds-media-unit">
                <figure class="ds-frame ds-frame--zoom" data-zoom-src="assets/campus-connect-drive-creation.png" data-zoom-title="Campus Connect Drive Creation Form">
                  <img src="assets/campus-connect-drive-creation.png" alt="Multi-section Create Drive form layout" loading="lazy" />
                </figure>
                <div class="ds-frame-hint">Click screen to zoom in ↗</div>
              </div>
            </div>

            <div class="ds-pair-copy">
              <div class="ds-tag-line">DECISION 02 · FORM SCANNABILITY</div>
              <h3 class="ds-h3">Chunking Eligibility Rules Before Publishing Drives</h3>
              <div class="ds-decision-pair-meta">
                <div>
                  <div class="ds-decision-point-label">Design Challenge</div>
                  <p class="ds-p">Placement drive setup combines scheduling metadata, academic cutoff thresholds, violation rules, and sequential assessment rounds — hiding these behind multi-step wizards makes last-second verification tedious.</p>
                </div>
                <div>
                  <div class="ds-decision-point-label">Decision &amp; Rationale</div>
                  <p class="ds-p">Grouped parameters into clear single-purpose sections along one continuous canvas so coordinators audit eligibility limits and round order at a glance before submission. <strong>Trade-off:</strong> longer vertical scrolling when several rounds are added.</p>
                </div>
              </div>
            </div>
          </div>

        </section>

        <!-- ================================================================
             SECTION 08 — DESIGN SYSTEM
             ================================================================ -->
        <section id="cs-ds-system" class="ds-sec ds-rev" aria-label="08 — Design System">
          <div class="ds-eyebrow">08 — DESIGN SYSTEM</div>
          <p class="ds-system-intro">
            To ensure interfaces across all six teams felt cohesive, I built DSEdify on a structured component library and semantic token system in Figma.
          </p>

          <div class="ds-system-banner">
            <div class="ds-sys-left">
              <div class="ds-sys-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="2" y="2" width="9" height="9" rx="2" fill="#93C5FD" />
                  <rect x="9" y="9" width="9" height="9" rx="2" fill="#3870E9" />
                </svg>
              </div>

              <div>
                <h2 class="ds-sys-title">DSEdify Design System</h2>
                <p class="ds-sys-desc">
                  The design system establishes a shared framework for building intuitive, consistent interfaces across every DSEdify login role. Built on primitive colour scales, light/dark semantic surface and text tokens, the Outfit typographic hierarchy, and standardized interactive controls — including multi-selects, date range pickers, file upload states, and tables — it keeps complex workflows predictable and easy to scan.
                </p>
              </div>
            </div>

            <div class="ds-sys-right">
              <div class="ds-sys-canvas" data-zoom-src="assets/dsedify/ds-design-system-board.jpg" data-zoom-title="DSEdify Design System — Primitive Scales, Semantic Tokens & Component Variants" title="Click to inspect full Design System board">
                <img src="assets/dsedify/ds-design-system-board.jpg" alt="DSEdify Design System showing Primitive Scales, Semantic Color Tokens, Multi-select, Date Picker, Date Range Picker, and File Upload" loading="lazy" />
              </div>
              <div class="ds-frame-hint ds-frame-hint--on-dark">Click image to zoom in ↗</div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 09 — LEARNINGS
             ================================================================ -->
        <section id="cs-ds-learnings" class="ds-sec ds-rev" aria-label="09 — Learnings">
          <div class="ds-closing-card">
            <h2 class="ds-closing-title">Learnings</h2>
            <p class="ds-closing-body">
              Designing DSEdify Command Center taught me that clarity in enterprise SaaS comes from deliberate restraint rather than exposing every capability at once. Designing inside six predefined login boundaries pushed me to respect what each user shouldn’t have to scan — pairing focused role views, thoughtful privacy safeguards, bidirectional feedback loops, and reusable component tokens into one coherent operational system.
            </p>
          </div>
        </section>

        <!-- PORTFOLIO PROJECT NAVIGATION FOOTER -->
        ${typeof renderExploreMoreWork === 'function' ? renderExploreMoreWork('dsedify') : ''}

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

    initDSEdifyEditorial(container);
  };

  function initDSEdifyEditorial(root) {
    // 1. Click-to-zoom lightbox for static screens
    const overlay = root.querySelector('#dsZoomOverlay');
    const zoomImg = root.querySelector('#dsZoomImg');
    const zoomTitle = root.querySelector('#dsZoomHeading');
    const closeBtn = root.querySelector('#dsZoomCloseBtn');

    function openZoom(src, title) {
      if (!overlay || !zoomImg) return;
      zoomImg.src = src;
      zoomImg.alt = title || 'DSEdify screen preview';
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

    // 2. Admin recording chapter cue seek
    const adminVid = root.querySelector('#dsAdminExpVideo');
    const adminCues = root.querySelector('#dsAdminCues');
    if (adminVid && adminCues) {
      adminCues.addEventListener('click', (e) => {
        const btn = e.target.closest('.ds-cue-btn');
        if (!btn) return;
        adminCues.querySelectorAll('.ds-cue-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        const t = parseFloat(btn.dataset.time || '0');
        try {
          adminVid.currentTime = t;
          adminVid.play().catch(() => {});
        } catch (err) {}
      });
    }

    // 3. Design system hex click-to-copy (on swatch chips)
    root.querySelectorAll('.ds-chip[data-hex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hex = btn.dataset.hex;
        const codeEl = btn.querySelector('.ds-chip-hex');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hex).catch(() => {});
        }
        if (codeEl) {
          const orig = codeEl.textContent;
          codeEl.textContent = 'Copied';
          setTimeout(() => { codeEl.textContent = orig; }, 1100);
        }
      });
    });
  }
})();
