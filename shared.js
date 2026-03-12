// ── HEADER ───────────────────────────────────────────────────────────────
const SERVICES = [
  ["Residential Window Cleaning",    "services.html#residential"],
  ["Commercial Window Cleaning",     "services.html#commercial"],
  ["High-Rise Window Cleaning",      "services.html#highrise"],
  ["Window Screen Cleaning",         "services.html#screens"],
  ["Window Track & Frame Cleaning",  "services.html#tracks"],
  ["Hard Water Stain Removal",       "services.html#hardwater"],
];

function injectHeader() {
  const p = location.pathname.split("/").pop() || "index.html";
  const a = (href, label) => {
    const pg = href.split("#")[0];
    const active = pg === p || (p === "" && pg === "index.html") ? ' class="active"' : '';
    return `<a href="${href}"${active}>${label}</a>`;
  };

  const ddItems = SERVICES.map(([n,h]) => `<a href="${h}">${n}</a>`).join("");
  const mobItems = SERVICES.map(([n,h]) => `<a href="${h}">${n}</a>`).join("");

  const logoSVG = `<svg class="nav-logo-icon" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="5" width="38" height="34" rx="5" stroke="#6868c0" stroke-width="2.5"/>
    <line x1="3" y1="22" x2="41" y2="22" stroke="#6868c0" stroke-width="2"/>
    <line x1="22" y1="5" x2="22" y2="39" stroke="#6868c0" stroke-width="2"/>
    <circle cx="12.5" cy="13.5" r="4" fill="#d09848"/>
    <circle cx="12.5" cy="13.5" r="6" fill="#d09848" opacity=".2"/>
  </svg>`;

  document.getElementById("site-header").innerHTML = `
<div class="nav-inner">
  <a href="index.html" class="nav-logo">
    ${logoSVG}
    <div class="nav-logo-text">
      <span class="nav-logo-top">CRYSTAL</span>
      <span class="nav-logo-bot">CLEAR</span>
      <span class="nav-logo-tag">Window Cleaning</span>
    </div>
  </a>
  <div class="nav-links">
    ${a("index.html","Home")}
    <div class="dd-wrap">
      <a href="services.html">Services <svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg></a>
      <div class="dd-menu">${ddItems}</div>
    </div>
    ${a("about.html","About")}
    ${a("contact.html","Contact")}
    <a href="contact.html" class="btn-gold" style="font-size:.7rem;padding:.72rem 1.5rem;">Get a Quote</a>
  </div>
  <button class="ham" id="ham" aria-label="Menu">
    <span id="hl1"></span><span id="hl2"></span><span id="hl3"></span>
  </button>
</div>
<div class="mob-menu" id="mob-menu">
  ${a("index.html","Home")}
  <button id="mob-srv-btn" style="width:100%;display:flex;justify-content:space-between;align-items:center;padding:11px 0;font-family:'Open Sans',sans-serif;font-size:.9rem;font-weight:600;color:#1a1a2a;background:none;border:none;border-bottom:1px solid #f5f3ff;cursor:pointer;">
    Services <svg id="msarr" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" style="transition:transform .2s"><path d="M19 9l-7 7-7-7"/></svg>
  </button>
  <div class="mob-srv-list" id="mob-srv-list">${mobItems}</div>
  ${a("about.html","About")}
  ${a("contact.html","Contact")}
  <a href="tel:+15128432197" class="btn-gold" style="display:block;text-align:center;margin-top:14px;">Call (512) 843-2197</a>
</div>`;

  // hamburger logic
  const ham = document.getElementById("ham");
  const mobMenu = document.getElementById("mob-menu");
  const bar = document.getElementById("phone-bar");
  let open = false;
  ham.onclick = () => {
    open = !open;
    mobMenu.style.display = open ? "block" : "none";
    if (bar) bar.style.display = open ? "none" : "flex";
    document.getElementById("hl1").style.transform = open ? "translateY(7px) rotate(45deg)" : "";
    document.getElementById("hl2").style.opacity   = open ? "0" : "1";
    document.getElementById("hl3").style.transform = open ? "translateY(-7px) rotate(-45deg)" : "";
  };
  const srvBtn  = document.getElementById("mob-srv-btn");
  const srvList = document.getElementById("mob-srv-list");
  const msarr   = document.getElementById("msarr");
  srvBtn.onclick = () => {
    const show = srvList.style.display !== "block";
    srvList.style.display = show ? "block" : "none";
    msarr.style.transform = show ? "rotate(180deg)" : "";
  };
}

// ── FOOTER ───────────────────────────────────────────────────────────────
function injectFooter(includeForm = true) {
  const year = new Date().getFullYear();
  const socialSVGs = [
    ["https://facebook.com","Facebook","M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"],
    ["https://instagram.com","Instagram","M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm3.5-8.5a1 1 0 110 2 1 1 0 010-2z"],
    ["https://google.com","Google","M21.35 11.1H12v2.8h5.35C16.85 16 14.65 17.45 12 17.45c-3 0-5.45-2.45-5.45-5.45S9 6.55 12 6.55c1.45 0 2.75.55 3.75 1.45l2-2C16.2 4.4 14.2 3.55 12 3.55c-4.55 0-8.45 3.9-8.45 8.45s3.9 8.45 8.45 8.45c4.9 0 8.15-3.45 8.15-8.3 0-.55-.05-1.05-.15-1.05z"],
    ["https://yelp.com","Yelp","M12 2a10 10 0 100 20A10 10 0 0012 2zm1 14h-2v-6h2v6zm0-8h-2V6h2v2z"],
  ].map(([h,l,d]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${l}" class="footer-social"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></a>`).join("");

  const formHTML = includeForm ? `
    <form action="https://formsubmit.co/roccify@gmail.com" method="POST" class="footer-form">
      <input type="hidden" name="_subject" value="New inquiry — CrystalClear"/>
      <input type="hidden" name="_next" value="thank-you.html"/>
      <input type="hidden" name="_captcha" value="false"/>
      <div class="footer-row2">
        <input type="text"  name="name"  placeholder="Name" required/>
        <input type="email" name="email" placeholder="Email Address" required/>
      </div>
      <input type="tel" name="phone" placeholder="Phone Number"/>
      <textarea name="message" placeholder="Message" rows="4"></textarea>
      <div style="text-align:right"><button type="submit" class="btn-lav">Submit</button></div>
    </form>` : `<div></div>`;

  document.getElementById("site-footer").innerHTML = `
<div class="container">
  <div class="footer-grid">
    <div style="display:flex;flex-direction:column;gap:18px;">
      <div><p class="footer-label">Phone</p><a href="tel:+15128432197" class="footer-link">(512) 843-2197</a></div>
      <div><p class="footer-label">Email</p><a href="mailto:info@crystalclearwindowsatx.com" class="footer-link">info@crystalclearwindowsatx.com</a></div>
      <div><p class="footer-label">Address</p><p class="footer-val">8200 N Mopac Expy Suite 120<br>Austin, TX 78759</p></div>
      <div><p class="footer-label">Hours</p><p class="footer-val">Mon–Sat: 8:00 AM – 5:00 PM<br>Sunday: Closed</p></div>
      <div class="footer-socials">${socialSVGs}</div>
    </div>
    ${formHTML}
  </div>
  <div class="footer-bottom">
    <span class="footer-copy">&copy; ${year} CrystalClear Window Cleaning. All rights reserved.</span>
    <span class="footer-sf">Website by <a href="https://www.siteforgeonline.com" target="_blank">SiteForge</a></span>
  </div>
</div>`;
}

// ── PHONE BAR ─────────────────────────────────────────────────────────────
function injectPhoneBar() {
  document.getElementById("phone-bar").innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.28-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
    <a href="tel:+15128432197">Call Now — (512) 843-2197</a>`;
}

// ── TESTIMONIAL SLIDER ────────────────────────────────────────────────────
function initSlider(trackId, dotClass) {
  const track = document.getElementById(trackId);
  const dots  = document.querySelectorAll("." + dotClass);
  if (!track || !dots.length) return;
  let cur = 0;
  const go = i => {
    cur = i;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, x) => d.style.background = x === i ? "#6868c0" : "#c8c4e0");
  };
  dots.forEach((d, i) => d.onclick = () => go(i));
  setInterval(() => go((cur + 1) % dots.length), 5500);
}
