/* ==========================================================================
   MEDITRACK EDITORIAL CASE STUDY — PART 1 (SECTIONS 01–08)
   Reuses existing portfolio design tokens & authentic MediTrack assets.
   Future Sections 09–12 scaffolded cleanly without unrequested content.
   ========================================================================== */

(function () {
  function diamondIcon() {
    return `
      <svg class="mt-eyebrow-diamond" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M6 1L11 6L6 11L1 6L6 1Z" stroke="currentColor" stroke-width="1.2" />
      </svg>
    `;
  }

  function initMediTrackScrollReveals(root) {
    const items = Array.from(root.querySelectorAll('.mt-reveal'));
    if (items.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach((el) => observer.observe(el));

    // Guarantee initial above-the-fold sections become visible immediately
    requestAnimationFrame(() => {
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    });
  }

  window.renderMeditrackEditorialCaseStudy = function (project, container) {
    container.innerHTML = `
      <article class="mt-case-study" aria-label="MediTrack Case Study">

        <!-- Top Navigation -->
        <div class="mt-topbar">
          <a href="#work" class="mt-back-link" aria-label="Back to selected work">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>All Case Studies</span>
          </a>

          <div class="mt-project-index">PROJECT ${project.number || '01'} OF 04</div>
        </div>

        <!-- ================================================================
             SECTION 01 — PROJECT INTRODUCTION
             ================================================================ -->
        <section id="cs-mt-intro" class="mt-section mt-section--hero mt-reveal is-visible" aria-label="Project Introduction">
          <div class="mt-hero-grid">
            <div>
              <div class="mt-eyebrow">
                ${diamondIcon()}
                <span>01 — PROJECT INTRODUCTION · PHARMACY MANAGEMENT</span>
              </div>

              <h1 class="mt-heading mt-heading--hero">
                MediTrack — Making Medicine Discovery Easier.
              </h1>

              <div class="mt-prose">
                <p>
                  MediTrack is a pharmacy management application designed to simplify everyday pharmacy operations, from purchasing medicines and managing inventory to locating products and processing customer sales.
                </p>
                <p>
                  The application brings essential pharmacy activities into one mobile experience, helping pharmacy owners and staff manage their stores, track medicine availability, organise stock and handle customer transactions.
                </p>
                <p>
                  Beyond managing pharmacy operations, MediTrack focuses on making medicine discovery easier for pharmacists through a <strong>visual store mapping experience</strong>.
                </p>
                <p>
                  <a
                    href="https://www.dyashin.com/meditrack"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="mt-intro-link"
                  >Get to know MediTrack <span class="mt-intro-link-arrow" aria-hidden="true">↗</span></a>
                </p>
              </div>

              <div class="mt-meta-grid" aria-label="Project metadata">
                <div>
                  <div class="mt-meta-label">Role</div>
                  <div class="mt-meta-value">UI/UX Designer</div>
                </div>
                <div>
                  <div class="mt-meta-label">Duration</div>
                  <div class="mt-meta-value">1–2 months</div>
                </div>
                <div>
                  <div class="mt-meta-label">Platform</div>
                  <div class="mt-meta-value">Mobile Application</div>
                </div>
                <div>
                  <div class="mt-meta-label">Responsibility</div>
                  <div class="mt-meta-value">End-to-end UX and UI Design</div>
                </div>
                <div>
                  <div class="mt-meta-label">Tool</div>
                  <div class="mt-meta-value">Figma</div>
                </div>
              </div>
            </div>

            <!-- Hero Product Mockup Composition (Genuine MediTrack Screens) -->
            <div class="mt-hero-stage" aria-label="MediTrack Product Locator and Store Mapping mobile showcase">
              <div class="mt-phone">
                <div class="mt-phone-screen">
                  <img
                    src="assets/meditrack/screen-product-locator.png"
                    alt="MediTrack Product Locator screen showing search by product name and store shelf pins"
                  />
                </div>
              </div>
              <div class="mt-phone mt-phone--sm" aria-hidden="true">
                <div class="mt-phone-screen">
                  <img
                    src="assets/meditrack/screen-configure-map.png"
                    alt="MediTrack Configure Map screen showing pinned rack markers on store photo"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 02 — PROJECT OVERVIEW
             ================================================================ -->
        <section id="cs-mt-overview" class="mt-section mt-reveal" aria-label="Project Overview">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>02 — PROJECT OVERVIEW</span>
          </div>
          <h2 class="mt-heading">Managing Pharmacy Operations in One Place.</h2>
          <div class="mt-prose">
            <p>
              MediTrack brings together core daily pharmacy workflows inside a single mobile application built for store owners and floor staff.
            </p>
          </div>

          <div class="mt-overview-grid">
            <div class="mt-overview-item">
              <div class="mt-overview-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                  <path d="M11 8v6" />
                  <path d="M8 11h6" />
                </svg>
              </div>
              <h3 class="mt-overview-title">Medicine Discovery</h3>
              <p class="mt-overview-desc">Search medicines quickly and identify their associated rack positions through visual store mapping.</p>
            </div>

            <div class="mt-overview-item">
              <div class="mt-overview-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
              </div>
              <h3 class="mt-overview-title">Inventory Management</h3>
              <p class="mt-overview-desc">Maintain medicine records, stock batches, pricing details, and product availability across the store.</p>
            </div>

            <div class="mt-overview-item">
              <div class="mt-overview-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m3 9 2-5h14l2 5" />
                  <path d="M3 9v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <h3 class="mt-overview-title">Store Management</h3>
              <p class="mt-overview-desc">Configure pharmacy profiles, branch registration details, and connected visual store maps.</p>
            </div>

            <div class="mt-overview-item">
              <div class="mt-overview-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <h3 class="mt-overview-title">Medicine Purchasing</h3>
              <p class="mt-overview-desc">Handle supplier procurement and replenish store medicine stock directly from mobile workflows.</p>
            </div>

            <div class="mt-overview-item">
              <div class="mt-overview-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17 3h4v4" />
                  <path d="m14 10 7-7" />
                  <path d="M7 21H3v-4" />
                  <path d="m10 14-7 7" />
                </svg>
              </div>
              <h3 class="mt-overview-title">Stock Transfers</h3>
              <p class="mt-overview-desc">Coordinate movement of medicine stock between connected pharmacy branches when shelves run low.</p>
            </div>

            <div class="mt-overview-item">
              <div class="mt-overview-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 10h18" />
                  <path d="M7 15h4" />
                </svg>
              </div>
              <h3 class="mt-overview-title">Billing &amp; Payments</h3>
              <p class="mt-overview-desc">Select medicines into active bills, apply discounts, capture customer details, and complete checkout.</p>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 03 — THE PROBLEM
             ================================================================ -->
        <section id="cs-mt-problem" class="mt-section mt-reveal" aria-label="The Problem">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>03 — THE PROBLEM</span>
          </div>
          <h2 class="mt-heading">
            Managing Inventory Is One Thing. Finding the Medicine Is Another.
          </h2>
          <div class="mt-prose mt-prose--columns">
            <p>
              Pharmacies manage a wide range of medicines, often organised across multiple racks and storage locations.
            </p>
            <p>
              Although digital systems can help maintain medicine records and stock information, pharmacists still need to identify and physically retrieve the correct medicine when serving customers.
            </p>
            <p>
              When medicines are difficult to locate, searching through different racks can become an additional challenge during everyday sales.
            </p>
            <p>
              The opportunity was to make medicine discovery easier by connecting digital inventory information with the physical arrangement of the pharmacy.
            </p>
          </div>
        </section>

        <!-- ================================================================
             SECTION 04 — PROBLEM STATEMENT
             ================================================================ -->
        <section id="cs-mt-statement" class="mt-statement-section mt-reveal" aria-label="Problem Statement">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>04 — PROBLEM STATEMENT</span>
          </div>
          <h2 class="mt-heading">How Might We Make Medicine Discovery Easier?</h2>
          <div class="mt-statement-box">
            <blockquote class="mt-statement-quote">
              “How might we help pharmacists quickly identify and retrieve the right medicine by connecting digital inventory information with the physical arrangement of the pharmacy?”
            </blockquote>
          </div>
        </section>

        <!-- ================================================================
             SECTION 05 — OUR APPROACH
             ================================================================ -->
        <section id="cs-mt-approach" class="mt-section mt-reveal" aria-label="Our Approach">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>05 — OUR APPROACH</span>
          </div>
          <h2 class="mt-heading">
            Bridging the Gap Between Digital Inventory and Physical Storage.
          </h2>
          <div class="mt-prose">
            <p>
              The central approach was to create a connection between the medicines maintained in the digital inventory and the physical locations where those medicines are stored.
            </p>
            <p>
              Instead of relying only on medicine names and inventory lists, MediTrack introduces a visual store mapping experience.
            </p>
            <p>
              This allows pharmacists to associate medicines with specific rack locations and use the configured store map to identify where a medicine is kept.
            </p>
          </div>

          <div class="mt-transform-bar" aria-label="Approach transformation diagram">
            <div class="mt-transform-node">
              <span class="mt-transform-step">Input 01</span>
              <div class="mt-transform-title">Digital Medicine Records</div>
              <p class="mt-transform-desc">Product names, batch numbers, expiry dates, and stock availability tracked in inventory.</p>
            </div>

            <div class="mt-transform-op" aria-hidden="true">+</div>

            <div class="mt-transform-node">
              <span class="mt-transform-step">Input 02</span>
              <div class="mt-transform-title">Physical Rack Locations</div>
              <p class="mt-transform-desc">Real store shelf photos and clearly named rack zones configured for each pharmacy.</p>
            </div>

            <div class="mt-transform-op" aria-hidden="true">→</div>

            <div class="mt-transform-node mt-transform-node--result">
              <span class="mt-transform-step">Core Experience</span>
              <div class="mt-transform-title">Visual Store Map</div>
              <p class="mt-transform-desc">An interactive visual reference connecting digital medicine entries straight to their shelf pin.</p>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 06 — THE SOLUTION (VISUAL STORE MAPPING)
             ================================================================ -->
        <section id="cs-mt-solution" class="mt-section mt-reveal" aria-label="The Solution — Visual Store Mapping">
          <div class="mt-solution-header">
            <div>
              <div class="mt-eyebrow">
                ${diamondIcon()}
                <span>06 — THE SOLUTION · KEY DESIGN IDEA</span>
              </div>
              <h2 class="mt-heading">Introducing Visual Store Mapping.</h2>
            </div>
            <div class="mt-prose">
              <p>
                To simplify medicine discovery, I designed a visual store mapping experience where pharmacists can associate medicines with specific racks within their pharmacy.
              </p>
              <p>
                The store map provides a visual representation of the pharmacy's storage arrangement. Each rack can be configured with its associated medicines, creating a direct link between digital inventory and the physical store layout.
              </p>
            </div>
          </div>

          <div class="mt-solution-blocks">
            <!-- Spread A: Store Configuration + Configure Map -->
            <div class="mt-feature-spread mt-reveal">
              <div class="mt-feature-copy">
                <span class="mt-annotation-pill">01 · Store Configuration &amp; Map Canvas</span>
                <h3 class="mt-feature-title">Turning Store Photos into Mapped References.</h3>
                <p class="mt-feature-desc">
                  From the Stores directory, authorised staff open <strong>Configure Map</strong> on any pharmacy profile to upload shelf photos for different areas (such as <em>Store A</em> or <em>Store B</em>) and view mapped pins on one interactive canvas.
                </p>
                <ul class="mt-annotations">
                  <li>
                    <span class="mt-ann-num">A1</span>
                    <span><strong>Direct entry point:</strong> Each store card surfaces a clear <em>Configure Map</em> action alongside branch contact and registration details.</span>
                  </li>
                  <li>
                    <span class="mt-ann-num">A2</span>
                    <span><strong>Multi-map switcher:</strong> Bottom store photo thumbnails allow switching between aisles or sections while keeping location counts visible at a glance.</span>
                  </li>
                  <li>
                    <span class="mt-ann-num">A3</span>
                    <span><strong>Inspect dense shelves:</strong> Built-in zoom-in, zoom-out, and reset controls help examine tightly packed racks on a mobile viewport.</span>
                  </li>
                </ul>
              </div>

              <div class="mt-feature-media">
                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/screen-stores.png" alt="MediTrack Stores configuration screen with Configure Map CTA" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Store Configuration</figcaption>
                </figure>

                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/screen-add-store-map.png" alt="MediTrack Add Store Map screen to upload store shelf photo or take photo" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Add Store Map</figcaption>
                </figure>
              </div>
            </div>

            <!-- Spread B: Rack Pinning & Labelling -->
            <div class="mt-feature-spread mt-feature-spread--reverse mt-reveal">
              <div class="mt-feature-copy">
                <span class="mt-annotation-pill">02 · Interactive Rack Mapping</span>
                <h3 class="mt-feature-title">Tap Anywhere to Pin and Colour-Code a Rack.</h3>
                <p class="mt-feature-desc">
                  Rather than forcing staff to learn abstract grid codes, pharmacists tap directly on the store shelf photo where a rack sits, give it a clear name, and assign a distinct pin colour.
                </p>
                <ul class="mt-annotations">
                  <li>
                    <span class="mt-ann-num">B1</span>
                    <span><strong>Inline guidance:</strong> Contextual tooltip instructs users: <em>“Click anywhere on the image to pin a location, name it, and add the medicine stored there for easy identification.”</em></span>
                  </li>
                  <li>
                    <span class="mt-ann-num">B2</span>
                    <span><strong>Named rack pins:</strong> Bottom sheet prompts for a readable location name (e.g. <em>Rack 1</em>) paired with a 10-colour marker palette.</span>
                  </li>
                </ul>
              </div>

              <div class="mt-feature-media">
                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/screen-pin-tooltip.png" alt="MediTrack tooltip guiding user to tap store image to pin a rack location" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Tap-to-Pin Guidance</figcaption>
                </figure>

                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/screen-pin-location.png" alt="MediTrack Pin Location sheet with Rack 1 input and color label selector" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Pin Location &amp; Colour Label</figcaption>
                </figure>
              </div>
            </div>

            <!-- Spread C: Medicine Assignment & Product Location View -->
            <div class="mt-feature-spread mt-reveal">
              <div class="mt-feature-copy">
                <span class="mt-annotation-pill">03 · Medicine Assignment</span>
                <h3 class="mt-feature-title">Linking Inventory Batches to Each Mapped Pin.</h3>
                <p class="mt-feature-desc">
                  Once a rack pin exists, staff search the inventory catalogue and select multiple medicine batches to associate with that shelf location—then review or update assigned medicines anytime inside <strong>Product Location View</strong>.
                </p>
                <ul class="mt-annotations">
                  <li>
                    <span class="mt-ann-num">C1</span>
                    <span><strong>Multi-batch selection:</strong> Clear checkboxes with live selection count (e.g. <em>Add Products (24 Selected)</em>) allow linking many products in one step.</span>
                  </li>
                  <li>
                    <span class="mt-ann-num">C2</span>
                    <span><strong>Batch visibility:</strong> Each row surfaces batch number and expiry date so floor staff assign the exact stock shelf cleanly.</span>
                  </li>
                  <li>
                    <span class="mt-ann-num">C3</span>
                    <span><strong>Pin inspection sheet:</strong> Tapping any pin opens <em>Product Location View</em> with assigned items, delete controls, and quick <em>+ Add Products</em>.</span>
                  </li>
                </ul>
              </div>

              <div class="mt-feature-media">
                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/screen-assign-products.png" alt="MediTrack Assign Products list selecting medicine batches for Rack 1" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Assign Products</figcaption>
                </figure>

                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/screen-rack-view.png" alt="MediTrack Product Location View showing medicines assigned to Rack 1" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Product Location View</figcaption>
                </figure>
              </div>
            </div>

            <!-- Authentic Store Mapping Interactive Walkthrough Player -->
            <div class="mt-video-banner mt-reveal">
              <div>
                <span class="mt-annotation-pill">Interactive Prototype Recording</span>
                <h3 class="mt-feature-title" style="margin-top: 0.75rem;">Visual Store Mapping Flow in Motion.</h3>
                <p class="mt-feature-desc" style="margin-top: 0.5rem;">
                  Explore the complete end-to-end interaction—opening <em>Configure Map</em>, dropping a named rack pin onto a shelf photo, linking medicine batches, and inspecting assigned products per pin. Click the screen to pause or resume.
                </p>
              </div>

              <div class="mt-phone" style="max-width: 235px; margin-inline: auto;">
                <div
                  class="mt-phone-screen"
                  style="cursor: pointer;"
                  onclick="const v=this.querySelector('video'); if(v.paused){v.play();}else{v.pause();}"
                  title="Click to play or pause Store Mapping walkthrough"
                >
                  <video
                    autoplay
                    muted
                    loop
                    playsinline
                    preload="auto"
                    poster="assets/meditrack-store-mapping-poster.jpg"
                    aria-label="MediTrack Visual Store Mapping Walkthrough Video"
                  >
                    <source src="assets/meditrack-store-mapping.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 07 — WHEN A MEDICINE IS UNAVAILABLE
             ================================================================ -->
        <section id="cs-mt-unavailable" class="mt-section mt-reveal" aria-label="When a Medicine Is Unavailable">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>07 — WHEN A MEDICINE IS UNAVAILABLE</span>
          </div>
          <h2 class="mt-heading">
            What Happens When the Requested Medicine Isn't Available?
          </h2>
          <div class="mt-prose mt-prose--columns">
            <p>
              Finding the requested medicine is only one part of the discovery experience.
            </p>
            <p>
              When the requested medicine is unavailable, MediTrack provides a similar-medicine discovery experience based on matching active ingredients or medicine contents. This allows pharmacists to explore relevant alternatives within the application.
            </p>
          </div>

          <div class="mt-clinical-note" role="note">
            <strong>Clinical Responsibility Note:</strong> Ingredient matching surfaces relevant candidate alternatives for review, and does not by itself establish clinical equivalence. The pharmacist must always verify whether an alternative is clinically appropriate before dispensing it.
          </div>

          <!-- 5-Step Interaction Sequence -->
          <div class="mt-sequence-track" aria-label="Unavailable medicine fallback interaction sequence">
            <div class="mt-sequence-card">
              <span class="mt-sequence-num">01</span>
              <p class="mt-sequence-text">Customer requests a medicine at the counter.</p>
            </div>
            <div class="mt-sequence-card">
              <span class="mt-sequence-num">02</span>
              <p class="mt-sequence-text">Pharmacist searches for the requested medicine.</p>
            </div>
            <div class="mt-sequence-card">
              <span class="mt-sequence-num">03</span>
              <p class="mt-sequence-text">Requested medicine is shown as unavailable in store stock.</p>
            </div>
            <div class="mt-sequence-card mt-sequence-card--highlight">
              <span class="mt-sequence-num">04</span>
              <p class="mt-sequence-text">Application displays similar-medicine results based on matching ingredients or contents.</p>
            </div>
            <div class="mt-sequence-card">
              <span class="mt-sequence-num">05</span>
              <p class="mt-sequence-text">Pharmacist reviews and verifies whether the alternative is appropriate before proceeding.</p>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 08 — MODULE A: INVENTORY MANAGEMENT
             ================================================================ -->
        <section id="cs-mt-inventory" class="mt-section mt-reveal" aria-label="Module A — Inventory Management">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>08 — MODULE A · INVENTORY MANAGEMENT</span>
          </div>
          <h2 class="mt-heading">Tracking Stock Valuation, Expiry Health &amp; Item Ledgers.</h2>
          <div class="mt-prose">
            <p>
              From the main Dashboard to item-level audit logs, MediTrack organises multi-store medicine inventory so staff can monitor stock health, add batches, and inspect every sale or transfer per item.
            </p>
          </div>

          <div class="mt-module-narrative">
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">01 · Introduction</span>
              <h3 class="mt-narrative-heading">Multi-Store Stock Control</h3>
              <p class="mt-narrative-body">Centralises stock valuation, expiry status monitoring, batch addition, and medicine movement history across connected stores.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">02 · Operational Context</span>
              <h3 class="mt-narrative-heading">Daily Counter &amp; Audit Work</h3>
              <p class="mt-narrative-body">Supports branch managers checking low/expired stock before re-ordering and counter staff verifying MRP/Cost while billing.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">03 · Workflow</span>
              <h3 class="mt-narrative-heading">Dashboard → Grid → Ledger</h3>
              <p class="mt-narrative-body">Review store status on Dashboard, browse or search items in Inventory, add items via Add Inventory, or inspect 5-tab Product Details History.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">04 · Design Decisions</span>
              <h3 class="mt-narrative-heading">Privacy &amp; Segmented Tabs</h3>
              <p class="mt-narrative-body">Privacy-toggleable MRP/Cost valuation protects sensitive financials; color-coded Stock Status cards surface urgent expiry and stock-out counts.</p>
            </div>
          </div>

          <div class="mt-solution-blocks">
            <!-- Inventory Spread A: Dashboard + Inventory Grid -->
            <div class="mt-feature-spread mt-reveal">
              <div class="mt-feature-copy">
                <span class="mt-annotation-pill">A1 · Dashboard &amp; Inventory Grid</span>
                <h3 class="mt-feature-title">Stock Triage First, Privacy-Toggleable Valuation Always.</h3>
                <p class="mt-feature-desc">
                  The <strong>Dashboard</strong> anchors staff with a store switcher (<em>Arjun Store</em>), visibility-toggleable <strong>Inventory Value</strong> (<em>MRP</em> and <em>Cost Price</em>), colour-coded <strong>Stock Status</strong> counts, a <strong>Revenue Overview</strong> chart, <strong>Top Selling Products</strong>, and <strong>Recent Orders</strong>.
                </p>
                <ul class="mt-annotations">
                  <li>
                    <span class="mt-ann-num">01</span>
                    <span><strong>Privacy toggle &amp; Valuation:</strong> Displays MRP and Cost Price valuation with a quick hide toggle so sensitive store financials stay protected at counter level.</span>
                  </li>
                  <li>
                    <span class="mt-ann-num">02</span>
                    <span><strong>Stock Status counts:</strong> Colour-coded cards immediately quantify <em>Expired</em>, <em>Expiring</em>, <em>Low Stock</em>, and <em>No Stock</em> items above sales and order summaries.</span>
                  </li>
                  <li>
                    <span class="mt-ann-num">03</span>
                    <span><strong>Dual-action Inventory cards:</strong> Each card pairs pack size, Cost, MRP, shelf pin shortcut, and direct <em>+ Add to Bill</em> counter controls.</span>
                  </li>
                </ul>
              </div>

              <div class="mt-feature-media">
                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/screen-dashboard-updated.jpg" alt="MediTrack Dashboard showing Inventory Value, Stock Status, Revenue Overview, Top Selling Products, and Recent Orders" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Dashboard Page</figcaption>
                </figure>

                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/screen-inventory.png" alt="MediTrack Inventory grid screen with medicine cards and Add to Bill buttons" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Inventory List (Figma)</figcaption>
                </figure>
              </div>
            </div>

            <!-- Inventory Spread B: Add Inventory + Interactive 5-Tab Product Details History -->
            <div class="mt-feature-spread mt-feature-spread--reverse mt-reveal">
              <div class="mt-feature-media">
                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/figma/screen-add-inventory.png" alt="MediTrack Add Inventory screen with store accordion item and Add Product button" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Add Inventory (Figma)</figcaption>
                </figure>

                <figure class="mt-screen-card">
                  <div class="mt-screen-switcher" id="mt-inv-history-switcher">
                    <div class="mt-switcher-pills" role="tablist" aria-label="Product Details History tabs">
                      <button type="button" class="mt-switcher-pill is-active" data-src="assets/meditrack/figma/screen-product-history-1.png" data-caption="Product History · Sales Tab" role="tab" aria-selected="true">Sales</button>
                      <button type="button" class="mt-switcher-pill" data-src="assets/meditrack/figma/screen-product-history-2.png" data-caption="Product History · Purchase Tab" role="tab" aria-selected="false">Purchase</button>
                      <button type="button" class="mt-switcher-pill" data-src="assets/meditrack/figma/screen-product-history-3.png" data-caption="Product History · Stock Transfer Tab" role="tab" aria-selected="false">Transfer</button>
                      <button type="button" class="mt-switcher-pill" data-src="assets/meditrack/figma/screen-product-history-4.png" data-caption="Product History · History Audit Tab" role="tab" aria-selected="false">History</button>
                      <button type="button" class="mt-switcher-pill" data-src="assets/meditrack/figma/screen-product-history-5.png" data-caption="Product History · Stock Available Tab" role="tab" aria-selected="false">Stock</button>
                    </div>
                    <div class="mt-phone">
                      <div class="mt-phone-screen">
                        <img
                          id="mt-inv-history-img"
                          src="assets/meditrack/figma/screen-product-history-1.png"
                          alt="MediTrack Product Details History interactive 5-tab view for Neurobion Forte"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption" id="mt-inv-history-caption">Product History · Sales Tab</figcaption>
                </figure>
              </div>

              <div class="mt-feature-copy">
                <span class="mt-annotation-pill">A2 · Add Inventory &amp; 5-Tab Item Audit</span>
                <h3 class="mt-feature-title">Adding Batches &amp; Tracing Every Unit Across Stores.</h3>
                <p class="mt-feature-desc">
                  Tap <strong>+ Add Inventory</strong> to append new product entries by branch, or drill into any SKU (such as <em>10050 Neurobion Forte Tab 30's</em>) to audit its complete lifecycle across five dedicated tabs.
                </p>
                <ul class="mt-annotations">
                  <li>
                    <span class="mt-ann-num">01</span>
                    <span><strong>Collapsible item entry:</strong> <em>Add Inventory</em> groups fields under expandable cards (<em>Item: 01</em>) with a single <em>+ Add Product</em> trigger for multi-item stock entry.</span>
                  </li>
                  <li>
                    <span class="mt-ann-num">02</span>
                    <span><strong>5-tab traceability:</strong> Click the tabs above the phone frame to inspect actual Figma screens for <em>Sales</em>, <em>Purchase</em>, <em>Stock Transfer</em>, <em>History</em>, and <em>Stock Available</em> across branches (<em>Netmedicals</em>, <em>Apollo Pharmacy</em>, <em>Arjun Store</em>).</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 09 — MODULE B: DOCTOR MANAGEMENT AND REVENUE
             ================================================================ -->
        <section id="cs-mt-doctors" class="mt-section mt-reveal" aria-label="Module B — Doctor Management and Revenue">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>09 — MODULE B · DOCTOR MANAGEMENT &amp; REVENUE</span>
          </div>
          <h2 class="mt-heading">Understanding Doctor-Wise Business Contributions.</h2>
          <div class="mt-prose">
            <p>
              Pharmacies often dispense prescriptions linked to nearby clinics and specialists. MediTrack maintains an associated <strong>Doctors</strong> directory paired with a dedicated <strong>Doctor Performance</strong> view showing customer count, revenue figures, patient bills, and dispensed products.
            </p>
          </div>

          <div class="mt-module-narrative">
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">01 · Introduction</span>
              <h3 class="mt-narrative-heading">Prescriber Revenue Attribution</h3>
              <p class="mt-narrative-body">Links associated clinic doctors with referred customer purchases and medicine units dispensed by the pharmacy.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">02 · Operational Context</span>
              <h3 class="mt-narrative-heading">Clinic Relationship Tracking</h3>
              <p class="mt-narrative-body">Helps store owners understand which nearby practitioners generate recurring prescriptions and which SKUs move through them.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">03 · Workflow</span>
              <h3 class="mt-narrative-heading">Directory → Doctor Performance</h3>
              <p class="mt-narrative-body">Select a doctor from <em>Doctors</em> (or tap <em>+ Add Doctor</em>), then toggle between <em>Customers</em> and <em>Products</em> in performance analytics.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">04 · Design Decisions</span>
              <h3 class="mt-narrative-heading">3-Metric Header &amp; Toggle</h3>
              <p class="mt-narrative-body">Keeps <em>Customers</em>, <em>Total Revenue</em>, and <em>Annual Revenue</em> pinned above the segmented list switcher for instant comparison.</p>
            </div>
          </div>

          <div class="mt-feature-spread mt-reveal">
            <div class="mt-feature-copy">
              <span class="mt-annotation-pill">B1 · Directory &amp; Doctor Performance Views</span>
              <h3 class="mt-feature-title">Pairing Prescriber Profiles with Real Customer &amp; SKU Contribution.</h3>
              <p class="mt-feature-desc">
                In Figma, each card in <strong>Doctors</strong> captures specialty (<em>Cardiologist</em>), clinic name (<em>Pal's Clinic</em>), phone, and address, with quick <em>Edit</em> and <em>Delete</em> actions plus a <em>+ Add Doctor</em> button.
              </p>
              <ul class="mt-annotations">
                <li>
                  <span class="mt-ann-num">01</span>
                  <span><strong>Pinned KPI strip:</strong> Displays <em>Customers (167)</em>, <em>Total Revenue (₹6,687)</em>, and <em>Annual Revenue (₹1,687)</em> right beneath <em>Doctors Name: Dr. Rajesh</em>.</span>
                </li>
                <li>
                  <span class="mt-ann-num">02</span>
                  <span><strong>Customers vs Products switch:</strong> Toggle between individual patient bill records (name, phone, date, ₹ total) and sortable <em>Product Name / Sold</em> unit counts.</span>
                </li>
              </ul>
            </div>

            <div class="mt-feature-media">
              <figure class="mt-screen-card">
                <div class="mt-phone">
                  <div class="mt-phone-screen">
                    <img src="assets/meditrack/figma/screen-doctors-list.png" alt="MediTrack Doctors listing showing Dr. Rajesh Cardiologist, Pal's Clinic, Edit and Delete" loading="lazy" />
                  </div>
                </div>
                <figcaption class="mt-screen-caption">Doctors Directory (Figma)</figcaption>
              </figure>

              <figure class="mt-screen-card">
                <div class="mt-screen-switcher" id="mt-doctor-perf-switcher">
                  <div class="mt-switcher-pills" role="tablist" aria-label="Doctor Performance tabs">
                    <button type="button" class="mt-switcher-pill is-active" data-src="assets/meditrack/figma/screen-doctor-perf-2.png" data-caption="Doctor Performance · Customers Tab" role="tab" aria-selected="true">Customers</button>
                    <button type="button" class="mt-switcher-pill" data-src="assets/meditrack/figma/screen-doctor-perf-1.png" data-caption="Doctor Performance · Products Tab" role="tab" aria-selected="false">Products</button>
                    <button type="button" class="mt-switcher-pill" data-src="assets/meditrack/figma/screen-doctor-perf-3.png" data-caption="Doctor Detail View (Add Doctor Header)" role="tab" aria-selected="false">Variant</button>
                  </div>
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img
                        id="mt-doctor-perf-img"
                        src="assets/meditrack/figma/screen-doctor-perf-2.png"
                        alt="MediTrack Doctor Performance screen showing Customers, Total Revenue, Annual Revenue and tab switch"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
                <figcaption class="mt-screen-caption" id="mt-doctor-perf-caption">Doctor Performance · Customers Tab</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 10 — MODULE C: SUPPLIER MANAGEMENT
             ================================================================ -->
        <section id="cs-mt-suppliers" class="mt-section mt-reveal" aria-label="Module C — Supplier Management">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>10 — MODULE C · SUPPLIER MANAGEMENT</span>
          </div>
          <h2 class="mt-heading">Organising Medicine Distributors &amp; Outstanding Dues in Purchases.</h2>
          <div class="mt-prose">
            <p>
              Supplier records live directly inside the <strong>Purchases</strong> navigation hub alongside orders and returns—connecting distributor contact details, tax credentials, and payable dues to procurement.
            </p>
          </div>

          <div class="mt-module-narrative">
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">01 · Introduction</span>
              <h3 class="mt-narrative-heading">Distributor &amp; Dues Registry</h3>
              <p class="mt-narrative-body">Tracks active medicine suppliers, contact persons, payable dues, GSTIN codes, and bank details in one place.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">02 · Operational Context</span>
              <h3 class="mt-narrative-heading">Procurement Readiness</h3>
              <p class="mt-narrative-body">Supports buyers checking supplier status and pending due amounts before placing replenishment orders.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">03 · Workflow</span>
              <h3 class="mt-narrative-heading">Suppliers List → Add Supplier</h3>
              <p class="mt-narrative-body">Filter or browse cards under <em>Suppliers List 24</em>, monitor <em>Due Amount</em>, edit vendors, or onboard new suppliers via <em>+ Add Supplier</em>.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">04 · Design Decisions</span>
              <h3 class="mt-narrative-heading">Red Dues Cue &amp; Tax Form</h3>
              <p class="mt-narrative-body">Highlights unpaid balances in alert red next to green <em>Active</em> pills; validates address length (<em>100/500 Characters</em>) and GST/IFSC fields.</p>
            </div>
          </div>

          <div class="mt-feature-spread mt-feature-spread--reverse mt-reveal">
            <div class="mt-feature-media">
              <figure class="mt-screen-card">
                <div class="mt-phone">
                  <div class="mt-phone-screen">
                    <img src="assets/meditrack/figma/screen-supplier-list.png" alt="MediTrack Purchases Suppliers List tab showing 10 Drug Mart, Active pill, Due Amount 765.03" loading="lazy" />
                  </div>
                </div>
                <figcaption class="mt-screen-caption">Suppliers List Tab (Figma)</figcaption>
              </figure>

              <figure class="mt-screen-card">
                <div class="mt-phone">
                  <div class="mt-phone-screen mt-phone-screen--scroll" title="Scroll vertically inside frame to inspect full Add New Supplier form">
                    <img src="assets/meditrack/figma/screen-add-supplier.png" alt="MediTrack Add New Supplier scrollable form with GSTIN, Supplier Code, Account Number, IFSC Code" loading="lazy" />
                  </div>
                </div>
                <figcaption class="mt-screen-caption">Add New Supplier · Scrollable (Figma)</figcaption>
              </figure>
            </div>

            <div class="mt-feature-copy">
              <span class="mt-annotation-pill">C1 · Suppliers List &amp; Onboarding</span>
              <h3 class="mt-feature-title">Connecting Supplier Accounts Directly to Purchase Orders.</h3>
              <p class="mt-feature-desc">
                Placing <strong>Suppliers List</strong> inside the <strong>Purchases</strong> tab bar keeps distributor statuses (<em>Active</em>), pending <em>Due Amount</em> balances, and vendor onboarding one tap away from creating a purchase order.
              </p>
              <ul class="mt-annotations">
                <li>
                  <span class="mt-ann-num">01</span>
                  <span><strong>Status &amp; Dues clarity:</strong> Cards highlight <em>Active</em> status in green, unpaid balances in red (<em>₹765.03</em>), and surface a quick drill-out icon alongside <em>Delete</em> / <em>Edit</em>.</span>
                </li>
                <li>
                  <span class="mt-ann-num">02</span>
                  <span><strong>Complete GST &amp; banking intake:</strong> <em>Add New Supplier</em> (scroll inside frame) captures required contact number, location, character-counted address, <em>GSTIN</em>, <em>Supplier Code</em>, <em>Account Number</em>, and <em>IFSC Code</em>.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- ================================================================
             SECTION 11 — MODULE D: PURCHASE ORDER MANAGEMENT
             ================================================================ -->
        <section id="cs-mt-purchase-orders" class="mt-section mt-reveal" aria-label="Module D — Purchase Order Management">
          <div class="mt-eyebrow">
            ${diamondIcon()}
            <span>11 — MODULE D · PURCHASE ORDER MANAGEMENT</span>
          </div>
          <h2 class="mt-heading">Structuring Medicine Replenishment from Order to Receiving.</h2>
          <div class="mt-prose">
            <p>
              MediTrack's purchase order flow coordinates supplier selection, target store assignment, line-item quantities, bulk Excel live-order uploads, and line-item verification once orders are placed.
            </p>
          </div>

          <div class="mt-module-narrative">
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">01 · Introduction</span>
              <h3 class="mt-narrative-heading">End-to-End Reordering</h3>
              <p class="mt-narrative-body">Manages supplier selection, multi-product purchase lines, Excel live-order uploads, and receiving verification.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">02 · Operational Context</span>
              <h3 class="mt-narrative-heading">Restocking Store Branches</h3>
              <p class="mt-narrative-body">Replenishes low-stock or out-of-stock medicines identified in Inventory and Routes deliveries to the exact receiving branch.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">03 · Workflow</span>
              <h3 class="mt-narrative-heading">Create → Upload/Inspect → Receive</h3>
              <p class="mt-narrative-body">Pick supplier and receiving store, add products with pack type and quantity (or upload XLSX/XLS), review Ordered Products, and receive with invoice.</p>
            </div>
            <div class="mt-narrative-card">
              <span class="mt-narrative-label">04 · Design Decisions</span>
              <h3 class="mt-narrative-heading">Modular Order Line Cards</h3>
              <p class="mt-narrative-body">Each SKU sits inside its own removable card with required fields; sortable tables expose exact PO numbers and unit counts clearly.</p>
            </div>
          </div>

          <div class="mt-journey-timeline">
            <!-- PO Step 01 -->
            <div class="mt-journey-step mt-reveal">
              <div class="mt-journey-head">
                <div class="mt-step-badge">
                  <span class="mt-step-dot" aria-hidden="true"></span>
                  <span>STEP 01 — CREATE PURCHASE ORDER</span>
                </div>
                <h3 class="mt-step-title">Select Supplier, Target Store &amp; Medicine Quantities</h3>
                <p class="mt-step-desc">
                  Staff pair a mandatory <strong>Supplier Name *</strong> with a <strong>Receiving Store Name *</strong>, then stack individual <strong>Order Details</strong> cards specifying <em>Product Name *</em>, <em>Pack Type *</em>, and <em>Quantity *</em> before tapping <strong>Place Order</strong>.
                </p>
                <div class="mt-step-callout">
                  A per-card delete button lets purchasers remove line items without resetting the rest of the order form.
                </div>
              </div>
              <div class="mt-journey-visuals">
                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/figma/screen-purchase-order.png" alt="MediTrack Purchase Order screen showing Supplier Name, Receiving Store Name, Order Details and Place Order CTA" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Purchase Order Form (Figma)</figcaption>
                </figure>
              </div>
            </div>

            <div class="mt-step-connector" aria-hidden="true">↓ Bulk option &amp; placed order review</div>

            <!-- PO Step 02 -->
            <div class="mt-journey-step mt-reveal">
              <div class="mt-journey-head">
                <div class="mt-step-badge">
                  <span class="mt-step-dot" aria-hidden="true"></span>
                  <span>STEP 02 — BULK LIVE EXCEL &amp; ORDERED PRODUCTS</span>
                </div>
                <h3 class="mt-step-title">Upload Live Order Sheets &amp; Inspect Placed Items</h3>
                <p class="mt-step-desc">
                  For larger distributor restocks, buyers can upload <strong>XLSX / XLS</strong> live order sheets (up to 10 MB) linked to a supplier. Once submitted, <strong>Ordered Products</strong> lists the <em>Order ID</em>, <em>Supplier</em>, and sortable item quantities.
                </p>
              </div>
              <div class="mt-journey-visuals">
                <figure class="mt-screen-card">
                  <div class="mt-modal-stage">
                    <img src="assets/meditrack/figma/screen-upload-excel.png" alt="MediTrack Upload Live Order Excel modal with Supplier dropdown and XLSX XLS dropzone" loading="lazy" />
                  </div>
                  <figcaption class="mt-screen-caption">Upload Live Order Excel Modal (Figma)</figcaption>
                </figure>

                <figure class="mt-screen-card">
                  <div class="mt-phone">
                    <div class="mt-phone-screen">
                      <img src="assets/meditrack/figma/screen-ordered-products-1.png" alt="MediTrack Ordered Products screen showing Order ID PO-2025-12-07-93 and quantities table" loading="lazy" />
                    </div>
                  </div>
                  <figcaption class="mt-screen-caption">Ordered Products List (Figma)</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <!-- ================================================================
             CLOSING — LEARNINGS
             ================================================================ -->
        <section id="cs-mt-learnings" class="mt-learnings-section mt-reveal" aria-label="Learnings">
          <div class="mt-learnings-card">
            <h2 class="mt-learnings-title">Learnings</h2>
            <p class="mt-learnings-text">
              Designing MediTrack taught me that meaningful product experiences go beyond digitising operations — they connect real-world workflows with intuitive digital solutions, making everyday tasks simpler, clearer and more efficient.
            </p>
          </div>
        </section>

        <!-- Existing Selected Projects Navigation Footer -->
        ${typeof renderExploreMoreWork === 'function' ? renderExploreMoreWork('meditrack') : ''}
      </article>
    `;

    initMediTrackScrollReveals(container);
    initMediTrackScreenSwitchers(container);
  };

  function initMediTrackScreenSwitchers(root) {
    const switchers = [
      {
        wrapId: '#mt-inv-history-switcher',
        imgId: '#mt-inv-history-img',
        captionId: '#mt-inv-history-caption'
      },
      {
        wrapId: '#mt-doctor-perf-switcher',
        imgId: '#mt-doctor-perf-img',
        captionId: '#mt-doctor-perf-caption'
      }
    ];

    switchers.forEach(({ wrapId, imgId, captionId }) => {
      const wrap = root.querySelector(wrapId);
      if (!wrap) return;
      const img = root.querySelector(imgId);
      const caption = root.querySelector(captionId);
      const pills = Array.from(wrap.querySelectorAll('.mt-switcher-pill'));

      wrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.mt-switcher-pill');
        if (!btn) return;
        pills.forEach((p) => {
          const active = p === btn;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-selected', String(active));
        });
        if (img && btn.dataset.src) img.src = btn.dataset.src;
        if (caption && btn.dataset.caption) caption.textContent = btn.dataset.caption;
      });
    });
  }
})();
