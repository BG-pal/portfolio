/* ==========================================================================
   DSEDIFY CASE STUDY — "ADDING MY WORK SOON" STATE
   Matches DSJobby placeholder design with unfilled outline wireframe art.
   ========================================================================== */

(function () {
  window.renderDSEdifyEditorialCaseStudy = function (project, container) {
    document.body.style.overflow = '';
    const num = (project && project.number) ? project.number : '002';

    container.innerHTML = `
      <div class="ds-soon-wrap">
        <!-- Top Back Navigation -->
        <div class="ds-soon-topbar">
          <a href="#work" class="ds-soon-pill-btn" aria-label="Back to selected work">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m0 0l7 7m-7-7l7-7"/>
            </svg>
            <span>All Case Studies</span>
          </a>
          <div class="ds-soon-index">PROJECT ${num} OF 04</div>
        </div>

        <!-- Unfilled Line-Art Illustration + Coming Soon State -->
        <section class="ds-soon-card" aria-label="DSEdify Case Study Coming Soon">
          <div class="ds-soon-illustration" aria-hidden="true">
            <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Outer dashed blueprint frame -->
              <rect x="28" y="24" width="160" height="114" rx="12" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.45" />
              <!-- Unfilled browser/workspace frame -->
              <rect x="44" y="38" width="144" height="104" rx="10" stroke="currentColor" stroke-width="1.75" />
              <line x1="44" y1="60" x2="188" y2="60" stroke="currentColor" stroke-width="1.5" />
              <circle cx="58" cy="49" r="3" stroke="currentColor" stroke-width="1.4" />
              <circle cx="70" cy="49" r="3" stroke="currentColor" stroke-width="1.4" />
              <circle cx="82" cy="49" r="3" stroke="currentColor" stroke-width="1.4" />

              <!-- Unfilled dashboard sidebar + chart wireframe inside -->
              <line x1="80" y1="60" x2="80" y2="142" stroke="currentColor" stroke-width="1.35" opacity="0.65" />
              <line x1="53" y1="76" x2="71" y2="76" stroke="var(--color-accent)" stroke-width="1.5" stroke-linecap="round" />
              <line x1="53" y1="88" x2="68" y2="88" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.55" />
              <line x1="53" y1="99" x2="70" y2="99" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.55" />
              <line x1="53" y1="110" x2="66" y2="110" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.45" />

              <!-- Unfilled Command Center KPI & bar cards -->
              <rect x="92" y="72" width="36" height="22" rx="4" stroke="var(--color-accent)" stroke-width="1.5" />
              <rect x="134" y="72" width="38" height="22" rx="4" stroke="currentColor" stroke-width="1.4" opacity="0.7" />
              <rect x="92" y="102" width="80" height="28" rx="5" stroke="currentColor" stroke-width="1.4" opacity="0.85" />
              <path d="M104 123V116M116 123V111M128 123V114M140 123V108" stroke="var(--color-accent)" stroke-width="1.5" stroke-linecap="round" />

              <!-- Floating unfilled drafting pencil outline -->
              <g transform="translate(174 88) rotate(-28)">
                <rect x="0" y="0" width="12" height="52" rx="2" stroke="var(--color-accent)" stroke-width="1.7" />
                <path d="M0 52L6 63L12 52" stroke="var(--color-accent)" stroke-width="1.7" stroke-linejoin="round" />
                <line x1="0" y1="10" x2="12" y2="10" stroke="var(--color-accent)" stroke-width="1.4" />
              </g>

              <!-- Delicate unfilled sparkle outlines -->
              <path d="M204 34L206.5 40.5L213 43L206.5 45.5L204 52L201.5 45.5L195 43L201.5 40.5L204 34Z" stroke="var(--color-accent)" stroke-width="1.4" stroke-linejoin="round" />
              <circle cx="22" cy="112" r="5" stroke="currentColor" stroke-width="1.4" opacity="0.5" />
            </svg>
          </div>

          <div class="ds-soon-eyebrow">
            DSEDIFY · ENTERPRISE EDTECH &amp; COMMAND CENTER
          </div>

          <h1 class="ds-soon-title">
            Adding my work soon
          </h1>

          <p class="ds-soon-desc">
            The DSEdify case study is currently being documented. Check back soon to explore the full design process, user flows, and product screens.
          </p>

          <a href="#work" class="ds-soon-pill-btn ds-soon-pill-btn--cta">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m0 0l7 7m-7-7l7-7"/>
            </svg>
            <span>Back to Selected Work</span>
          </a>
        </section>

        <!-- Bottom Reusable Project Navigation -->
        ${typeof renderExploreMoreWork === 'function' ? renderExploreMoreWork('dsedify') : ''}
      </div>
    `;
  };
})();
