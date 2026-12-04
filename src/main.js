import { createClient } from "@supabase/supabase-js";
import { createAppointmentWhatsAppUrl, createEnquiryWhatsAppUrl } from "./whatsapp.js";
import "./style.css";
const env = import.meta.env;
const configured = Boolean(env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY);
const supabase = configured ? createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY) : null;
const BASE_URL = import.meta.env.BASE_URL;
const routeUrl = (pathname = "/") => `${BASE_URL}${String(pathname).replace(/^\/+/, "")}`;
const BUSINESS_NAME = "SAWARIYA CAR SERVICE HUB";
const S = [
  ["AUTOMATIC CAR WASHING", "Fast, careful exterior cleaning with a fresh finish for your everyday drive.", "\u2733", "photo-1769641156620-48f014424c4f", ["Exterior wash", "Wheel and glass clean", "Quick turnaround"]],
  ["DETAILING STUDIO (Ceramic / Graphene / PPF)", "Premium surface care with ceramic, graphene and paint protection film options.", "\u2727", "photo-1780558852669-1bd1ae615506", ["Ceramic coating", "Graphene protection", "Paint protection film"]],
  ["COATING & PROTECTION (Underbody, Silencer, Headlight)", "Targeted protection and restoration for your car\u2019s exposed and high-use surfaces.", "\u25C9", "photo-1569929712408-ed9914033d52", ["Underbody coating", "Silencer coating", "Headlight restoration"]],
  ["TYRE & WHEEL CARE", "Tyre and wheel services to help keep your car road-ready and looking sharp.", "\u25CC", "photo-1642075191572-9992f5f290c2", ["Tyre support", "Wheel care", "Fitting assistance"]],
  ["CAR ACCESSORIES & DECORATION", "Thoughtful upgrades and decorative details to make your car feel more personal.", "\u25C7", "photo-1667893505867-c8bafac79dfc", ["Car accessories", "Interior upgrades", "Decorative details"]],
  ["SPARE PARTS SHOP", "Automotive parts support to help you find the right fit for your vehicle.", "\u2301", "photo-1766650189458-bb0e7969ba5d", ["Parts assistance", "Vehicle-fit guidance", "Helpful service"]],
  ["DENTING & PAINTING", "Bodywork and paint care to refresh your car\u2019s appearance with a considered finish.", "\u25C8", "photo-1786489785813-8057d678d91e", ["Denting work", "Paint care", "Finish restoration"]],
  ["BATTERY & ELECTRICAL HUB", "Battery and electrical support to help keep your vehicle powered and dependable.", "\u2661", "photo-1764122623556-90a7d480df53", ["Battery support", "Electrical checks", "Helpful guidance"]]
].map((x, i) => ({ id: String(i + 1), title: x[0], description: x[1], icon: x[2], image: `https://images.unsplash.com/${x[3]}?auto=format&fit=crop&w=1200&q=78`, features: x[4] }));
const defaultsFaq = [["Which services do you offer?", "From automatic washing and detailing to coatings, tyre care, accessories, spare parts, bodywork and electrical support, we are here for your car."], ["How do I request an appointment?", "Choose Book an appointment and share your details and preferred time. Your request is not confirmed until our team gets back to you."], ["Can I enquire before visiting?", "Absolutely. Send us a message through the contact form and our team will follow up using the details you share."], ["Where are you located?", "We are in Sagwara, Rajasthan. Contact us for directions and visit information."]];
let settings = { business_name: BUSINESS_NAME, contact_number: "+919929937260", whatsapp_number: "919929937260", email: "", address: "Sagwara Banswara Road, Near Gandhi Power Station Petrol Pump, Sagwara.", opening_hours: "8:00 AM \u2013 8:00 PM", instagram_url: "https://www.instagram.com/sawariyacarservicehub?avpt=dzh2dzR5d3RqcHhw", facebook_url: "", maps_url: "", logo_url: "" };
let services = S, faqs = defaultsFaq.map((f, i) => ({ id: i + 1, question: f[0], answer: f[1] })), gallery = [], reviews = [];
const app = document.querySelector("#app");
const path = () => {
  const pathname = location.pathname;
  const prefix = BASE_URL.replace(/\/$/, "");
  const route = prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))
    ? pathname.slice(prefix.length) || "/"
    : pathname;
  return route.replace(/\/$/, "") || "/";
};
const redirectedRoute = new URLSearchParams(location.search).get("__gh_route");
if (redirectedRoute) history.replaceState({}, "", routeUrl(redirectedRoute));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const img = (url, alt, cls = "") => `<img class="${cls}" src="${esc(url)}" alt="${esc(alt)}" loading="lazy" decoding="async"/>`;
const phoneHref = () => `tel:${(settings.contact_number || "+919929937260").replace(/[^+\d]/g, "")}`;
const waHref = () => `https://wa.me/${(settings.whatsapp_number || "919929937260").replace(/\D/g, "") || "919929937260"}`;
const customerWaHref = (phone) => {
  let digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`;
  return `https://wa.me/${digits}`;
};
const phoneDisplay = () => {
  const digits = (settings.contact_number || "+919929937260").replace(/\D/g, "").replace(/^91/, "");
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
};
const safeExternalUrl = (value, fallback) => {
  try {
    const url = new URL(String(value || ""));
    return ["https:", "http:"].includes(url.protocol) ? url.href : fallback;
  } catch {
    return fallback;
  }
};
const mapHref = () => safeExternalUrl(settings.maps_url, `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(settings.address)}`);
const instagramHref = () => safeExternalUrl(settings.instagram_url, "https://www.instagram.com/sawariyacarservicehub?avpt=dzh2dzR5d3RqcHhw");
const businessHours = () => {
  const range = settings.opening_hours || "8:00 AM \u2013 8:00 PM";
  const parts = range.split(/\s+[–-]\s+/);
  return { open: parts[0] || range, close: parts[1] || range, range };
};
const localToday = () => {
  const date = /* @__PURE__ */ new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
};
const serviceWaHref = (s) => `${waHref()}?text=${encodeURIComponent(`Hello, I\u2019m interested in ${s.title}. Please share more details.`)}`;
const instagramIcon = () => '<svg class="instagram-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>';
const brandMark = () => `<span class="brand-logo-container"><img class="brand-logo" src="${esc(settings.logo_url || "/sawariya-logo.png")}" alt="${esc(settings.business_name || BUSINESS_NAME)} logo"/></span>`;
const contactIcon = (type) => type === "location" ? '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>' : type === "phone" ? '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3.5-1.3-5.7-3.5-7-7l2-2-2-5Z"/></svg>' : '<svg class="contact-icon whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.6 8.6 0 0 1-12.7 7.6L3 20.5l1.3-4.6a8.6 8.6 0 1 1 16.2-4.2Z"/><path d="M8.2 7.7c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.7 1.2 1.7 2.2 3 2.8.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.7 1.4-.5.4-1.1.6-1.7.5-1.1-.1-2.7-.8-4.3-2.2-1.4-1.2-2.4-2.8-2.6-3.9-.2-.9.1-1.7.6-2.3Z"/></svg>';
const link = (url, label, cls = "") => `<a class="${cls}" href="${url}">${label}</a>`;
const btn = (url, label, cls = "btn") => link(url, `${label}<span aria-hidden="true"> \u2197</span>`, cls);
const svcUrl = (s) => `/services/${encodeURIComponent(s.id)}`;
const photo = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
let contentLoadPromise;
async function loadContent() {
  if (!supabase) return;
  if (contentLoadPromise) return contentLoadPromise;
  contentLoadPromise = (async () => {
    let timeoutId;
    try {
      const reads = Promise.all([supabase.from("services").select("*").eq("is_published", true).order("sort_order"), supabase.from("gallery").select("*").eq("is_published", true).order("sort_order"), supabase.from("faqs").select("*").eq("is_published", true).order("sort_order"), supabase.from("business_settings").select("key,value"), supabase.from("reviews").select("*").eq("is_published", true).order("sort_order").order("created_at", { ascending: false })]);
      const timeout = new Promise((_, reject) => {
        timeoutId = window.setTimeout(() => reject(new Error("Content request took too long. Showing the saved website content instead.")), 6500);
      });
      const [sv, g, f, se, rv] = await Promise.race([reads, timeout]);
      if (sv.data?.length) services = sv.data.map((x) => ({ ...x, subtitle: x.subtitle || "", icon: x.icon || "\u2727", features: x.features || ["Care from experienced hands", "Clear, helpful guidance", "A finish you can feel good about"] }));
      if (g.data) gallery = g.data;
      if (f.data?.length) faqs = f.data;
      if (rv.data) reviews = rv.data;
      if (se.data) se.data.forEach((x) => {
        settings[x.key] = x.value;
      });
    } catch (e) {
      console.warn("Using saved website content:", e.message);
    } finally {
      window.clearTimeout(timeoutId);
    }
  })();
  return contentLoadPromise;
}
function header() {
  return `<div class="topline"><strong>SAGWARA BRANCH</strong><span>OPENING ${businessHours().open} \xB7 CLOSING ${businessHours().close}</span></div><header class="header"><a href="/" class="brand header-brand" aria-label="${BUSINESS_NAME} home"><span class="header-logo-frame"><img class="header-logo" src="/new.png" alt="${esc(settings.business_name || BUSINESS_NAME)} logo"/></span></a><button class="menu-toggle" aria-label="Toggle navigation">\u2630</button><nav class="nav"><a href="/about">Our story</a><a href="/services">Services</a><a href="/gallery">Gallery</a><a href="/contact">Contact</a><a class="nav-call" href="${phoneHref()}">Call Now</a><a class="btn btn-small nav-whatsapp" href="${waHref()}" target="_blank" rel="noreferrer">WhatsApp Us <span>\u2197</span></a></nav></header>`;
}
let motionObserver;
function setupMotion() {
  motionObserver?.disconnect();
  const nodes = app.querySelectorAll("main>.section,main>.story-band,main>.cta-band,main>.values,.service-card,.gallery-item,.gallery-figure,.contact-details>div,.story-image img,.service-image img,.gallery-item img,.gallery-figure img,.detail-photo img,footer.footer>.footer-top>div,footer.footer>.footer-bottom");
  if (!nodes.length) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduced) {
    nodes.forEach((node) => {
      node.classList.add("is-visible");
      if (node.matches("img")) node.classList.add("image-reveal");
    });
    return;
  }
  motionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      motionObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  nodes.forEach((node, index) => {
    if (node.matches("img")) node.classList.add("image-reveal");
    else {
      node.classList.add("reveal-on-scroll");
      if (node.matches(".service-card")) node.style.setProperty("--reveal-delay", `${index % 4 * 65}ms`);
      if (node.matches(".gallery-item,footer.footer>.footer-top>div")) node.style.setProperty("--reveal-delay", `${index % 3 * 75}ms`);
    }
    motionObserver.observe(node);
  });
}
function footer() {
  return `<footer id="contact" class="footer"><div class="footer-top"><div><a href="/" class="brand light" aria-label="${BUSINESS_NAME} home">${brandMark()}<span><b>SAWARIYA</b><small>CAR SERVICE HUB</small></span></a><p>Premium car care on Sagwara Banswara Road.<br/>Here for every road ahead.</p><a class="social-link" href="${esc(instagramHref())}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${instagramIcon()}</span> Follow us on Instagram \u2197</a></div><div><h4>Explore</h4><a href="/about">Our story</a><a href="/services">Services</a><a href="/gallery">Gallery</a><a href="/book">Book an appointment</a></div><div><h4>Get in touch</h4><span>${esc(settings.address)}</span><a href="${phoneHref()}">${phoneDisplay()} \xB7 Call Now</a><a href="${waHref()}" target="_blank" rel="noreferrer">WhatsApp Us \u2197</a><a href="${esc(mapHref())}" target="_blank" rel="noopener noreferrer">Google Maps directions \u2197</a></div><div><h4>VISIT US</h4><span>OPENING TIME \xB7 ${esc(businessHours().open)}</span><span>CLOSING TIME \xB7 ${esc(businessHours().close)}</span><span>Working hours \xB7 ${esc(businessHours().range)}</span><a href="/privacy">Privacy policy</a><a href="/terms">Terms & conditions</a></div></div><div class="footer-bottom"><span>\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${BUSINESS_NAME}. Made with care.</span><span>Sagwara \xB7 Rajasthan \xB7 India</span></div></footer>`;
}
function layout(content) {
  const page = `${header()}<main class="page-transition">${content}</main>${footer()}<div class="floating-contact"><a href="${phoneHref()}" class="float-call">\u260E <span>Call Now</span></a><a href="${waHref()}" class="float-whatsapp" target="_blank" rel="noreferrer">\u25C9 <span>WhatsApp Us</span></a></div>`;
  app.innerHTML = BASE_URL === "/"
    ? page
    : page.replace(/((?:href|src)=")\/(?!\/)/g, `$1${BASE_URL}`);
  app.querySelectorAll("img").forEach((image) => image.addEventListener("error", () => {
    image.classList.add("image-load-error");
    image.alt = "";
  }, { once: true }));
  setupMotion();
  hideLoadingIntro();
  app.querySelector(".menu-toggle")?.addEventListener("click", () => app.querySelector(".nav").classList.toggle("open"));
  app.querySelectorAll('a[href^="/"]').forEach((a) => a.addEventListener("click", (e) => {
    const u = new URL(a.href);
    if (u.origin === location.origin) {
      e.preventDefault();
      history.pushState({}, "", u.pathname);
      renderSafely();
    }
  }));
}
function card(s, i) {
  return `<article class="service-card"><a href="${svcUrl(s)}" class="service-image">${img(s.image || photo("photo-1503376780353-7e6692767b70", 800), s.title)}<span class="service-number">0${i + 1}</span></a><div class="service-copy"><div class="icon">${esc(s.icon || "\u2727")}</div><h3>${esc(s.title)}</h3><p>${esc(s.description || "Professional automotive care for your vehicle.")}</p>${s.price_label ? `<div class="service-price">${esc(s.price_label)}</div>` : ""}<a href="${svcUrl(s)}" class="text-link">Service details <span>\u2197</span></a></div></article>`;
}
function reviewsBlock() {
  if (!reviews.length) return "";
  return `<section class="section reviews-section"><div class="section-head"><div><div class="eyebrow">CUSTOMER NOTES</div><h2>Kind words,<br/><em>shared with care.</em></h2></div></div><div class="review-grid">${reviews.slice(0, 6).map((r) => `<article class="review-card"><div class="review-stars" aria-label="${r.rating ? `${r.rating} out of 5 stars` : "Customer review"}">${r.rating ? "\u2605".repeat(r.rating) : "\u201C"}</div><blockquote>${esc(r.content)}</blockquote><div class="review-author"><b>${esc(r.customer_name)}</b>${r.customer_label ? `<span>${esc(r.customer_label)}</span>` : ""}${r.service ? `<small>${esc(r.service)}</small>` : ""}</div></article>`).join("")}</div></section>`;
}
function faqBlock() {
  return `<div class="faq-list">${faqs.map((f, i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(f.question)}<span>+</span></summary><p>${esc(f.answer)}</p></details>`).join("")}</div>`;
}
function form(kind) {
  const appointment = kind === "appointment";
  return `<form class="contact-form" id="${kind}-form"><div class="form-grid"><label>Your name<input name="name" required maxlength="100" autocomplete="name" placeholder="How should we address you?"/></label><label>Mobile number<input name="phone" required type="tel" pattern="([+]91[ -]?)?[6-9][0-9]{9}" title="Enter a valid Indian mobile number" maxlength="16" autocomplete="tel" placeholder="Your contact number"/></label>${appointment ? `<label>Car brand<input name="car_brand" required maxlength="60" placeholder="e.g. Maruti Suzuki"/></label>` : ""}<label>Car model<input name="car_model" required maxlength="60" placeholder="e.g. Swift"/></label><label class="${appointment ? "" : "full"}">Service you need<select name="service" required><option value="">Choose a service</option>${services.map((s) => `<option value="${esc(s.title)}">${esc(s.title)}</option>`).join("")}<option value="Other">Other / not sure yet</option></select></label>${appointment ? `<label>Preferred date<input name="preferred_date" required type="date" min="${localToday()}"/></label><label>Preferred time<input name="preferred_time" required type="time"/></label>` : ""}<label class="full">${appointment ? "Anything else we should know?" : "Your message"}<textarea name="message" rows="4" maxlength="2000" required placeholder="Tell us a little more\u2026"></textarea></label></div><button class="btn" type="submit">${appointment ? "Request Appointment on WhatsApp" : "Send Enquiry on WhatsApp"} <span>\u2197</span></button><p class="form-note">${appointment ? "WhatsApp opens with your appointment details ready. Review them and press Send in WhatsApp." : "WhatsApp opens with your details ready. Review the message and press Send in WhatsApp."}</p><div class="form-result" role="status"></div></form>`;
}
function home() {
  return `<section class="hero"><div class="hero-photo"></div><div class="hero-shade"></div><div class="hero-content"><span class="eyebrow light-eyebrow">SAGWARA BRANCH</span><h1>SAWARIYA CAR<br/>SERVICE HUB</h1><p>Automatic washing, detailing, protection and complete automotive care in Sagwara.</p><div class="hero-actions">${btn("/book", "Book an appointment")}${btn("/services", "Explore our services", "btn btn-ghost")}${settings.whatsapp_number ? btn(waHref(), "WhatsApp us", "hero-link") : ""}</div><div class="hero-caption"><span>01 \u2014 A warm welcome awaits</span><span>Scroll to explore \u2193</span></div></div><div class="hero-side">A BETTER KIND OF CAR CARE</div></section><section class="intro section"><div class="eyebrow">THE SAWARIYA DIFFERENCE</div><div class="intro-grid"><h2>Good care is felt<br/>long after <em>you leave.</em></h2><div><p>We believe looking after your car should feel as good as driving it. A friendly team, considered workmanship and the little details done well \u2014 that is the Sawariya way.</p>${btn("/about", "Get to know us", "text-link")}</div></div></section><section class="section services-section"><div class="section-head"><div><div class="eyebrow">WHAT WE DO</div><h2>Care for every<br/><em>part of the journey.</em></h2></div>${btn("/services", "All services", "btn btn-outline")}</div><div class="service-grid">${services.map(card).join("")}</div></section><section class="story-band"><div class="story-image">${img(photo("photo-1489824904134-891ab64532f1"), "A car ready for the road")}</div><div class="story-copy"><div class="eyebrow light-eyebrow">A PLACE THAT FEELS DIFFERENT</div><h2>Personal service.<br/>A better <em>drive.</em></h2><p>Every car is different. Every owner has a story. We take time to listen, explain your options and care for your car with the attention it deserves.</p>${btn("/about", "Why Sawariya", "btn btn-ghost")}</div></section><section class="section gallery-peek"><div class="section-head"><div><div class="eyebrow">THE LITTLE DETAILS</div><h2>Care you can <em>see.</em></h2></div>${btn("/gallery", "Visit the gallery", "text-link")}</div><div class="gallery-grid">${[0, 1, 2].map((n) => {
    let g = gallery[n];
    return `<a class="gallery-item g${n + 1}" href="/gallery">${img(g?.image_url || photo(["photo-1503376780353-7e6692767b70", "photo-1607860108855-64acf2078ed9", "photo-1492144534655-ae79c964c9d7"][n], 900), g?.title || "Automotive care detail")}<span>${esc(g?.title || ["A clean start", "The finishing touch", "Made road-ready"][n])} \u2197</span></a>`;
  }).join("")}</div></section><section class="section faq-preview"><div class="faq-title"><div class="eyebrow">HERE TO HELP</div><h2>Good to <em>know.</em></h2><p>A few things you might be wondering.</p>${btn("/contact", "Still have a question?", "text-link")}</div>${faqBlock()}</section><section class="cta-band"><div class="eyebrow light-eyebrow">YOUR NEXT VISIT STARTS HERE</div><h2>Let's make your car<br/><em>feel like yours again.</em></h2>${btn("/book", "Request an appointment")}</section>`;
}
function pageHero(tag, title, desc, imgid = "photo-1486262715619-67b85e0b08d3") {
  return `<section class="page-hero" style="--page-image:url('${photo(imgid, 1800)}')"><div class="eyebrow light-eyebrow">${tag}</div><h1>${title}</h1><p>${desc}</p></section>`;
}
function about() {
  return `${pageHero("A WARM WELCOME TO SAWARIYA", "Care that starts\nwith listening.", "Here in Sagwara, we think great car care begins with treating people as well as we treat their cars.", "photo-1492144534655-ae79c964c9d7")}<section class="section about-split"><div><div class="eyebrow">OUR APPROACH</div><h2>Good work.<br/>Good people.<br/><em>No fuss.</em></h2></div><div><p class="lead">A car is part of everyday life. It gets you to work, carries your family and takes you places worth remembering.</p><p>That is why we keep things personal. We ask, we listen and we explain the work clearly. Whether your car needs a fresh wash or a little extra attention, our goal is to leave you feeling looked after.</p><p>We are proud to serve Sagwara and the surrounding community with thoughtful, reliable automotive care.</p>${btn("/services", "How we can help", "btn")}</div></section><section class="values"><div><span>01</span><h3>Care in the details</h3><p>We take a considered approach to every visit, from the first hello to the finishing touches.</p></div><div><span>02</span><h3>Clear conversations</h3><p>Helpful guidance and straightforward communication help you choose what suits your car.</p></div><div><span>03</span><h3>People come first</h3><p>A welcoming, respectful experience matters as much as the work we do.</p></div></section>`;
}
function serviceList() {
  return `${pageHero("A MORE THOUGHTFUL KIND OF CAR CARE", "The right care\nfor every mile.", "From keeping things fresh to finding the perfect finish, find the service that fits your car.", "photo-1607860108855-64acf2078ed9")}<section class="section"><div class="service-grid full-services">${services.map(card).join("")}</div></section><section class="cta-band"><div class="eyebrow light-eyebrow">NOT SURE WHAT YOU NEED?</div><h2>Tell us a little<br/><em>about your car.</em></h2>${btn("/contact", "Talk to our team")}</section>`;
}
function serviceDetail(id) {
  const s = services.find((x) => String(x.id) === String(id));
  if (!s) return notFound();
  return `<section class="detail-hero"><div class="detail-photo">${img(s.image || photo("photo-1503376780353-7e6692767b70"), s.title)}</div><div class="detail-info"><div class="eyebrow">${BUSINESS_NAME} \xB7 SAGWARA BRANCH</div><div class="icon big-icon">${esc(s.icon || "\u2727")}</div><h1>${esc(s.title)}</h1><p class="lead">${esc(s.description)}</p>${s.price_label ? `<p class="service-price">${esc(s.price_label)}</p>` : ""}<ul>${(s.features || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p>Message our team for service details and availability.</p>${btn(serviceWaHref(s), "WhatsApp enquiry", "btn")}${btn("/book", "Request an appointment", "text-link")}</div></section>`;
}
function galleryPage() {
  const items = gallery.length ? gallery : [0, 1, 2, 3, 4, 5].map((n) => ({ id: n, title: ["Care in every detail", "Ready for the road", "A fresh perspective", "The finishing touch", "Made with care", "Everyday, elevated"][n], category: "Car care", image_url: photo(["photo-1503376780353-7e6692767b70", "photo-1607860108855-64acf2078ed9", "photo-1489824904134-891ab64532f1", "photo-1492144534655-ae79c964c9d7", "photo-1486262715619-67b85e0b08d3", "photo-1519641471654-76ce0107ad1b"][n], 900) }));
  return `${pageHero("A FEW THINGS WE LOVE", "A closer look\nat car care.", "Every clean line, every careful finish. A glimpse into the care we put into every visit.", "photo-1503376780353-7e6692767b70")}<section class="section gallery-page-grid">${items.map((g, i) => `<figure class="gallery-figure ${i % 4 === 1 ? "tall" : ""}">${img(g.image_url, g.alt_text || g.title || "Automotive service gallery photo")}<figcaption>${g.category ? `<small>${esc(g.category)}</small>` : ""}${esc(g.title || "Care in every detail")}</figcaption></figure>`).join("")}</section>`;
}
function contactPage() {
  return `${pageHero("SAGWARA BRANCH", "Let\u2019s talk\nabout your car.", "Premium car wash, detailing and automotive care. Call or WhatsApp our team, or find us on the Sagwara Banswara Road.", "photo-1489824904134-891ab64532f1")}<section class="section contact-layout contact-section"><div><div class="eyebrow">VISIT SAWARIYA</div><h2>Care for your car,<br/><em>close to home.</em></h2><div class="contact-details"><div class="contact-wide"><small>FIND US</small><a class="contact-value contact-address" href="${esc(mapHref())}" target="_blank" rel="noopener noreferrer"><span class="contact-icon-wrap">${contactIcon("location")}</span><span>${esc(settings.address)}</span></a><a href="${esc(mapHref())}" target="_blank" rel="noopener noreferrer">Get Google Maps directions \u2197</a></div><div><small>CALL NOW</small><p class="contact-value"><span class="contact-icon-wrap">${contactIcon("phone")}</span><a href="${phoneHref()}">${phoneDisplay()}</a></p></div><div><small>WHATSAPP US</small><p class="contact-value"><span class="contact-icon-wrap">${contactIcon("whatsapp")}</span><a href="${waHref()}" target="_blank" rel="noreferrer">${phoneDisplay()}</a></p></div><div><small>OPENING TIME</small><p>${esc(businessHours().open)}</p></div><div><small>CLOSING TIME</small><p>${esc(businessHours().close)}</p></div><div><small>FOLLOW US</small><p><a class="contact-social" href="${esc(instagramHref())}" target="_blank" rel="noopener noreferrer"><span class="contact-icon-wrap">${instagramIcon()}</span><span>Instagram \xB7 Follow Us \u2197</span></a></p></div></div><div class="contact-actions"><a class="btn" href="${phoneHref()}">\u260E Call Now</a><a class="btn btn-outline" href="${waHref()}" target="_blank" rel="noreferrer">WhatsApp Us \u2197</a><a class="social-button" href="${esc(instagramHref())}" target="_blank" rel="noopener noreferrer">${instagramIcon()} Follow Us on Instagram</a></div></div><div>${form("enquiry")}</div></section>`;
}
function bookPage() {
  return `${pageHero("LET\u2019S FIND A TIME THAT WORKS", "Your next visit,\nmade simple.", "Tell us what your car needs and when you would like to come in. Review your request in WhatsApp and press Send.", "photo-1607860108855-64acf2078ed9")}<section class="section booking-layout"><div><div class="eyebrow">A NOTE BEFORE WE BEGIN</div><h2>We look forward<br/><em>to welcoming you.</em></h2><p>The form opens a prefilled WhatsApp message for our team. Review your details and press Send; our team will reply to confirm your visit.</p><div class="booking-tip"><span>\u2733</span><div><b>Need help choosing?</b><p>Tell us a little about your car and we will point you in the right direction.</p></div></div></div><div class="form-card">${form("appointment")}</div></section>`;
}
function legal(type) {
  const privacy = type === "privacy", title = privacy ? "Privacy policy" : "Terms & conditions";
  return `${pageHero("A FEW USEFUL DETAILS", title + ".", "Plain language information about using our website and getting in touch.", "photo-1492144534655-ae79c964c9d7")}<article class="section legal"><div class="eyebrow">LAST UPDATED \xB7 ${(/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</div>${privacy ? `<h2>Your information,<br/><em>treated with care.</em></h2><h3>Information you share</h3><p>When you prepare an appointment request or enquiry, the website places the details you entered into a WhatsApp message addressed to our business. The message is sent only if you press Send in WhatsApp. This website does not store appointment or enquiry form submissions.</p><h3>How information is handled</h3><p>WhatsApp appointment requests and enquiries are not stored by this website. WhatsApp\u2019s own privacy practices apply after you open the chat. We do not sell your personal information.</p><h3>Contact</h3><p>For questions about your information, call +91 99299 37260, message us on WhatsApp, or follow our Instagram profile.</p>` : `<h2>Clear terms,<br/><em>good service.</em></h2><h3>Website information</h3><p>This website shares general information about our automotive services. Service details and availability may change. Please contact our team to discuss your specific vehicle and requirements.</p><h3>Appointment requests</h3><p>The form opens a prefilled WhatsApp message. A request is sent only after you press Send in WhatsApp. Submitting a request is not a confirmed booking; our team will contact you to confirm availability.</p><h3>Using this website</h3><p>Please provide accurate information when contacting us and use this site lawfully. For questions, send an enquiry through the contact page.</p>`}</article>`;
}
function notFound() {
  return `${pageHero("PAGE NOT FOUND", "This road\nends here.", "The page you were looking for has taken another turn. Let\u2019s get you back on track.")}<section class="section center">${btn("/", "Back to home")}</section>`;
}
function updateBusinessSchema() {
  let node = document.querySelector("#business-schema");
  if (!node) {
    node = document.createElement("script");
    node.id = "business-schema";
    node.type = "application/ld+json";
    document.head.append(node);
  }
  const data = { "@context": "https://schema.org", "@type": "AutoRepair", "name": BUSINESS_NAME, "telephone": settings.contact_number || "+919929937260", "address": { "@type": "PostalAddress", "streetAddress": settings.address, "addressLocality": "Sagwara", "addressRegion": "Rajasthan", "addressCountry": "IN" }, "sameAs": [settings.instagram_url] };
  if (settings.email) data.email = settings.email;
  node.textContent = JSON.stringify(data);
}
function adminLogin() {
  return `<section class="admin-login"><a href="/" class="brand" aria-label="${BUSINESS_NAME} home">${brandMark()}<span><b>SAWARIYA</b><small>CAR SERVICE HUB</small></span></a><div class="admin-box"><div class="eyebrow">TEAM ACCESS \xB7 ${BUSINESS_NAME}</div><h1>Welcome<br/><em>back.</em></h1><p>Sign in to manage your website and customer requests.</p>${configured ? `<form id="login-form"><label>Email address<input type="email" name="email" required autocomplete="username" placeholder="you@business.com"/></label><label>Password<input type="password" name="password" required autocomplete="current-password" placeholder="Your password"/></label><button type="button" class="forgot-password" id="forgot-password">Forgot password?</button><button type="submit" class="btn">Sign in <span>\u2197</span></button><div class="form-result" role="status"></div></form>` : `<div class="setup-notice"><b>Database setup required</b><p>Add your Supabase project URL and publishable key to <code>.env</code>, then restart the app. See README.md for setup instructions.</p></div>`}</div><a class="back-link" href="/">\u2190 Back to website</a></section>`;
}
function adminPasswordResetPage() {
  return `<section class="admin-login"><div class="admin-box"><div class="eyebrow">SECURE ACCOUNT</div><h1>Set a new<br/><em>password.</em></h1><p>Choose a password with at least eight characters.</p><form id="password-reset-form"><label>New password<input type="password" name="password" required minlength="8" autocomplete="new-password"/></label><label>Confirm password<input type="password" name="confirm_password" required minlength="8" autocomplete="new-password"/></label><button type="submit" class="btn">Update password</button><div class="form-result" role="status"></div></form><a class="back-link" href="/admin">\u2190 Back to admin sign in</a></div></section>`;
}
async function adminDashboard(session) {
  let profileResult;
  try {
    profileResult = await supabase.from("admin_users").select("role").eq("id", session.user.id).maybeSingle();
  } catch (error) {
    console.error("Admin profile check failed:", error);
    app.innerHTML = `<section class="admin-login"><div class="admin-box"><div class="eyebrow">ADMIN ACCESS</div><h1>Could not verify<br/><em>access.</em></h1><p>The admin service is temporarily unavailable. Check your connection and try again.</p><button class="btn" id="retry-admin" type="button">Try again</button></div></section>`;
    document.querySelector("#retry-admin").onclick = renderSafely;
    return;
  }
  const { data: profile, error: profileError } = profileResult;
  if (profileError) {
    app.innerHTML = `<section class="admin-login"><div class="admin-box"><div class="eyebrow">ADMIN ACCESS</div><h1>Could not verify<br/><em>access.</em></h1><p>The admin service is temporarily unavailable. Check your connection and try again.</p><button class="btn" id="retry-admin" type="button">Try again</button></div></section>`;
    document.querySelector("#retry-admin").onclick = renderSafely;
    return;
  }
  if (!profile) {
    app.innerHTML = `<section class="admin-login"><div class="admin-box"><div class="eyebrow">ADMIN ACCESS</div><h1>Access not<br/><em>authorized.</em></h1><p>This signed-in account does not have an administrator profile. Ask the site owner to grant access.</p><button class="btn" id="signout">Sign out</button></div></section>`;
    document.querySelector("#signout").onclick = () => supabase.auth.signOut().then(renderSafely).catch((error) => {
      console.error("Sign-out failed:", error);
      app.querySelector(".admin-box p").textContent = "Sign-out is temporarily unavailable. Check your connection and try again.";
    });
    return;
  }
  const tables = ["services", "gallery", "faqs", "business_settings", "reviews"];
  const settled = await Promise.allSettled(tables.map((t) => supabase.from(t).select("*").order("created_at", { ascending: false }).limit(500)));
  const results = settled.map((result) => result.status === "fulfilled" ? result.value : { data: null, error: result.reason });
  const data = Object.fromEntries(tables.map((t, i) => [t, results[i].data || []]));
  data.business_settings.forEach((item) => {
    settings[item.key] = item.value;
  });
  const loadErrors = results.map((r, i) => r.error ? `${tables[i]}: ${r.error.message}` : "").filter(Boolean);
  const tabParam = new URLSearchParams(location.search).get("tab") || "overview";
  const tabs = ["overview", "services", "gallery", "reviews", "faqs", "settings", "profile"];
  const tab = tabs.includes(tabParam) ? tabParam : "overview";
  const labels = { overview: "Dashboard Overview", services: "Manage Services", gallery: "Manage Gallery", reviews: "Manage Reviews", faqs: "FAQs", settings: "Website Settings", profile: "Admin Profile" };
  const nav = tabs.map((id) => `<a class="side-link ${tab === id ? "active" : ""}" href="?tab=${id}">${labels[id]}</a>`).join("");
  const counts = `<div class="dash-stats"><div><small>TOTAL SERVICES</small><b>${data.services.length}</b><span>Website services</span></div><div><small>ENQUIRY ROUTE</small><b>WhatsApp</b><span>Customer presses Send</span></div><div><small>GALLERY IMAGES</small><b>${data.gallery.length}</b><span>Published and draft</span></div><div><small>TOTAL REVIEWS</small><b>${data.reviews.length}</b><span>Customer testimonials</span></div></div>`;
  const filters = (table) => `<div class="admin-filters"><label>Search<input type="search" class="admin-search" placeholder="Search ${table}\u2026"/></label><label>Status<select class="admin-status-filter"><option value="">All statuses</option>${["Published", "Draft"].map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("")}</select></label></div>`;
  let body = "";
  if (tab === "overview") body = `<div class="dash-heading"><div><div class="eyebrow">YOUR BUSINESS AT A GLANCE</div><h1>Welcome back.</h1></div><span class="live-pill">\u25CF Connected \xB7 ${esc(profile.role)}</span></div>${counts}<div class="dash-columns"><section class="dash-panel"><h2>Direct WhatsApp enquiries</h2><p>Enquiries open directly in WhatsApp. Customers review their details and press Send there; the website does not store enquiry submissions.</p><a class="btn" href="${waHref()}" target="_blank" rel="noreferrer">Open WhatsApp \u2197</a></section><section class="dash-panel"><h2>Appointment requests via WhatsApp</h2><p>Appointment details are prepared in a WhatsApp chat. Customers review them and press Send there; the website does not store appointment submissions.</p><a class="btn" href="${waHref()}" target="_blank" rel="noreferrer">Open WhatsApp \u2197</a></section></div>`;
  else if (tab === "services") body = `<div class="dash-heading"><div><div class="eyebrow">YOUR OFFERING</div><h1>Services</h1></div><button class="btn" data-action="add-service">+ Add service</button></div><section class="dash-panel">${adminTable(data.services, "services", 500, true)}</section>`;
  else if (tab === "gallery") body = `<div class="dash-heading"><div><div class="eyebrow">SHOW YOUR WORK</div><h1>Gallery</h1></div><button class="btn" data-action="add-gallery">+ Upload photos</button></div><section class="dash-panel">${adminTable(data.gallery, "gallery", 500, true)}</section>`;
  else if (tab === "reviews") body = `<div class="dash-heading"><div><div class="eyebrow">CUSTOMER STORIES</div><h1>Reviews</h1><p>Only publish real customer feedback you have permission to share.</p></div><button class="btn" data-action="add-review">+ Add review</button></div><section class="dash-panel">${adminTable(data.reviews, "reviews", 500, true)}</section>`;
  else if (tab === "faqs") body = `<div class="dash-heading"><div><div class="eyebrow">HELPFUL ANSWERS</div><h1>FAQs</h1></div><button class="btn" data-action="add-faq">+ Add FAQ</button></div><section class="dash-panel">${adminTable(data.faqs, "faqs", 500, true)}</section>`;
  else if (tab === "settings") body = `<div class="dash-heading"><div><div class="eyebrow">YOUR PUBLIC PROFILE</div><h1>Website settings</h1></div></div><section class="dash-panel"><form id="settings-form" class="form-grid">${[["business_name", "Business name"], ["contact_number", "Phone number"], ["whatsapp_number", "WhatsApp number"], ["email", "Business email"], ["address", "Business address"], ["maps_url", "Google Maps URL (optional)"], ["opening_hours", "Opening hours"], ["instagram_url", "Instagram profile URL"], ["facebook_url", "Facebook URL (optional)"], ["logo_url", "Logo image URL (optional)"]].map(([key, label]) => `<label>${label}<input name="${key}" value="${esc(data.business_settings.find((x) => x.key === key)?.value ?? settings[key] ?? "")}" ${key.endsWith("_url") ? 'type="url"' : ""}/></label>`).join("")}<label>Upload a logo (optional)<input type="file" name="logo_upload" accept="image/png,image/jpeg,image/webp,image/avif"/></label><button class="btn">Save settings</button><div class="form-result" role="status"></div></form></section>`;
  else if (tab === "profile") body = `<div class="dash-heading"><div><div class="eyebrow">SECURE ACCOUNT</div><h1>Admin profile</h1></div></div><section class="dash-panel profile-panel"><p><b>Email</b><span>${esc(session.user.email || "")}</span></p><p><b>Access role</b><span>${esc(profile.role)}</span></p><form id="profile-password-form" class="profile-password-form"><h2>Change password</h2><label>New password<input type="password" name="password" minlength="8" required autocomplete="new-password"/></label><label>Confirm new password<input type="password" name="confirm_password" minlength="8" required autocomplete="new-password"/></label><button type="submit" class="btn">Update password</button><div class="form-result" role="status"></div></form></section>`;
  app.innerHTML = `<div class="admin-shell"><aside class="admin-sidebar"><a href="/" class="brand" aria-label="${BUSINESS_NAME} home">${brandMark()}<span><b>SAWARIYA</b><small>ADMIN STUDIO</small></span></a><div class="sidebar-label">WORKSPACE</div>${nav}<div class="sidebar-bottom"><a href="/" class="side-link">\u2197 View website</a><button id="signout" class="side-link">Sign out</button></div></aside><main class="admin-main"><div class="admin-topbar"><span>${BUSINESS_NAME}</span><div class="admin-user-tools"><span>${esc(session.user.email || "")}</span></div></div>${loadErrors.length ? `<div class="admin-warning" role="status">Some dashboard data did not load. Check the latest Supabase migration and permissions.<details><summary>Details</summary><p>${esc(loadErrors.join(" \xB7 "))}</p></details></div>` : ""}${body}<div class="form-result" id="admin-result" role="status"></div></main></div>`;
  document.querySelectorAll('.side-link[href^="?"]').forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    history.pushState({}, "", routeUrl(`/admin?tab=${a.getAttribute("href").slice(5)}`));
    render();
  });
  document.querySelector("#signout").onclick = async () => {
    const button = document.querySelector("#signout");
    button.disabled = true;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      history.pushState({}, "", routeUrl("/admin"));
      await renderSafely();
    } catch (error) {
      console.error("Sign-out failed:", error);
      button.disabled = false;
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "Sign-out is temporarily unavailable. Check your connection and try again.";
    }
  };
  document.querySelectorAll("[data-action]").forEach((b) => b.onclick = () => adminDialog(b.dataset.action));
  const search = document.querySelector(".admin-search"), statusFilter = document.querySelector(".admin-status-filter");
  const filterRows = () => {
    const q = (search?.value || "").trim().toLowerCase(), status = statusFilter?.value || "";
    document.querySelectorAll(".admin-data-table tbody tr").forEach((row) => {
      const rowStatus = row.dataset.status || "";
      row.hidden = q && !row.textContent.toLowerCase().includes(q) || status && rowStatus !== status;
    });
  };
  search?.addEventListener("input", filterRows);
  statusFilter?.addEventListener("change", filterRows);
}
function adminTable(rows, table, limit, full = false) {
  if (!rows?.length) return `<div class="empty-state"><span>\u2733</span><b>Nothing here just yet</b><p>${table === "reviews" ? "Approved reviews will appear on the public homepage." : `New ${esc(table)} will show up here.`}</p></div>`;
  const fields = table === "appointments" ? ["name", "phone", "service", "preferred_date", "preferred_time", "status", "created_at"] : table === "enquiries" ? ["name", "phone", "service", "message", "status", "created_at"] : table === "services" ? ["title", "price_label", "sort_order", "is_published"] : table === "gallery" ? ["title", "category", "sort_order", "is_published"] : table === "reviews" ? ["customer_name", "service", "rating", "content", "is_published", "created_at"] : ["question", "answer", "is_published"];
  const statuses = table === "appointments" ? ["pending", "confirmed", "completed", "cancelled"] : table === "enquiries" ? ["pending", "completed", "new", "read", "replied", "closed"] : [];
  return `<div class="table-wrap"><table class="admin-data-table"><thead><tr>${fields.map((x) => `<th>${esc(x.replaceAll("_", " "))}</th>`).join("")}${full ? "<th>Actions</th>" : ""}</tr></thead><tbody>${rows.slice(0, limit).map((row) => `<tr data-status="${esc(row.status || (row.is_published ? "Published" : "Draft"))}">${fields.map((f) => `<td>${f === "phone" ? `<a href="tel:${esc((row.phone || "").replace(/[^+\d]/g, ""))}">${esc(row.phone || "\u2014")}</a>${row.phone ? `<span class="table-contact-links"><a href="${esc(customerWaHref(row.phone))}" target="_blank" rel="noreferrer">WhatsApp</a></span>` : ""}` : f === "created_at" ? esc(row.created_at ? new Date(row.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "\u2014") : f === "image_url" ? `<a href="${esc(row[f])}" target="_blank" rel="noreferrer">View image \u2197</a>` : f === "message" || f === "content" ? esc(String(row[f] || "\u2014").slice(0, 110)) : f === "is_published" && full ? `<select data-publish="${esc(table)}:${esc(row.id)}"><option value="true" ${row.is_published ? "selected" : ""}>Published</option><option value="false" ${!row.is_published ? "selected" : ""}>Draft</option></select>` : f === "status" && full ? `<select data-status="${esc(row.id)}" data-status-table="${esc(table)}">${statuses.map((s) => `<option ${row.status === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>` : esc(row[f] ?? "\u2014")}</td>`).join("")}${full ? `<td class="actions">${["services", "gallery", "reviews", "faqs"].includes(table) ? `<button data-edit="${table}:${esc(row.id)}">Edit</button>` : ""}<button data-delete="${table}:${esc(row.id)}">Delete</button></td>` : ""}</tr>`).join("")}</tbody></table></div>`;
}
function adminFilters(table) {
  return `<div class="admin-filters"><label>Search<input type="search" class="admin-search" placeholder="Search ${esc(table)}\u2026"/></label><label>Status<select class="admin-status-filter"><option value="">All statuses</option>${(table === "appointments" ? ["pending", "confirmed", "completed", "cancelled"] : ["pending", "completed", "new", "read", "replied", "closed"]).map((s) => `<option value="${s}">${s}</option>`).join("")}</select></label></div>`;
}
async function uploadAdminImage(file, folder) {
  if (file.size > 10 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) throw new Error("Choose a JPG, PNG, WebP or AVIF image under 10 MB.");
  const key = `${folder}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const { error } = await supabase.storage.from("site-media").upload(key, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  return supabase.storage.from("site-media").getPublicUrl(key).data.publicUrl;
}
async function saveSettings(e) {
  e.preventDefault();
  const form2 = e.currentTarget, result = form2.querySelector(".form-result"), button = form2.querySelector('button[type="submit"]') || form2.querySelector(".btn");
  button.disabled = true;
  result.textContent = "Saving settings\u2026";
  try {
    const values = Object.fromEntries(new FormData(form2));
    values.business_name = BUSINESS_NAME;
    const file = form2.elements.logo_upload.files[0];
    delete values.logo_upload;
    if (file) values.logo_url = await uploadAdminImage(file, "brand");
    const rows = Object.entries(values).map(([key, value]) => ({ key, value }));
    const { error } = await supabase.from("business_settings").upsert(rows, { onConflict: "key" });
    if (error) throw error;
    Object.assign(settings, values);
    await loadContent();
    result.textContent = "Settings saved. Your public website is updated.";
    setTimeout(render, 800);
  } catch (error) {
    result.textContent = error.message || "Settings could not be saved. Please try again.";
  } finally {
    button.disabled = false;
  }
}
async function adminDialog(type) {
  const config = {
    "add-service": { title: "Add service", table: "services", fields: ["title", "subtitle", "description", "price_label", "sort_order", "image", "features"], published: true },
    "add-gallery": { title: "Upload gallery photos", table: "gallery", fields: ["title", "category", "sort_order", "alt_text", "image_url"], published: true, multiple: true },
    "add-review": { title: "Add customer review", table: "reviews", fields: ["customer_name", "customer_label", "service", "content", "rating", "sort_order"], published: false },
    "add-faq": { title: "Add FAQ", table: "faqs", fields: ["question", "answer"], published: true }
  }[type];
  if (!config) return;
  const labels = { customer_name: "Customer name", customer_label: "Customer label (optional)", price_label: "Price or price note (optional)", sort_order: "Display order", image: "Service photo URL (or upload below)", image_url: "Gallery photo URL (or upload files below)", alt_text: "Image description (optional)", content: "Customer review", rating: "Rating from 1 to 5 (optional)", features: "Features, separated by commas" };
  const fileLabel = config.multiple ? "Upload photos (multiple allowed)" : "Upload a photo (optional)";
  const fields = config.fields.map((f) => `<label>${labels[f] || f.replaceAll("_", " ")}${["description", "answer", "content"].includes(f) ? `<textarea name="${f}" rows="4" ${["description", "answer", "content", "title", "question", "customer_name"].includes(f) ? "required" : ""}></textarea>` : `<input name="${f}" ${["rating", "sort_order"].includes(f) ? 'type="number"' : ""} ${f === "rating" ? 'min="1" max="5"' : ""} ${f === "sort_order" ? 'step="1" value="0"' : ""} ${["title", "question", "customer_name"].includes(f) ? "required" : ""} ${f === "image" || f === "image_url" ? 'placeholder="https://\u2026"' : ""}/>`}</label>`).join("");
  const dlg = document.createElement("dialog");
  dlg.className = "admin-dialog";
  dlg.innerHTML = `<form class="admin-edit-form"><button type="button" class="dialog-close" aria-label="Close">\xD7</button><div class="eyebrow">WEBSITE CONTENT</div><h2>${config.title}</h2>${fields}<label>${fileLabel}<input type="file" name="upload" ${config.multiple ? "multiple" : ""} accept="image/jpeg,image/png,image/webp,image/avif"/></label>${config.published ? `<label class="check-label"><input name="is_published" type="checkbox" checked/> Visible on the public website</label>` : `<label class="check-label"><input name="is_published" type="checkbox"/> Approved and visible publicly</label>`}<div class="dialog-actions"><button type="button" class="btn btn-outline dialog-cancel">Cancel</button><button class="btn" type="submit">Save</button></div><div class="form-result" role="status"></div></form>`;
  document.body.append(dlg);
  dlg.showModal();
  dlg.querySelectorAll(".dialog-close,.dialog-cancel").forEach((b) => b.onclick = () => dlg.close());
  dlg.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    const form2 = e.currentTarget, result = form2.querySelector(".form-result"), button = form2.querySelector('[type="submit"]'), fd = new FormData(form2), data = Object.fromEntries(fd), files = Array.from(form2.elements.upload.files);
    delete data.upload;
    button.disabled = true;
    result.textContent = "Saving\u2026";
    try {
      if (config.multiple && files.length) {
        const baseOrder = Number(data.sort_order || 0);
        for (let i = 0; i < files.length; i++) {
          const file = files[i], image_url = await uploadAdminImage(file, "gallery"), title = files.length === 1 && data.title ? data.title : file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
          const row = { title, category: data.category || "General", sort_order: baseOrder + i, image_url, alt_text: data.alt_text || title, is_published: fd.has("is_published") };
          const { error } = await supabase.from("gallery").insert(row);
          if (error) throw error;
        }
      } else {
        if (type === "add-service" && !files.length && !data.image) throw new Error("Add a service image URL or upload a photograph.");
        if (files.length) {
          const image = await uploadAdminImage(files[0], config.table);
          if (type === "add-service") data.image = image;
          else data.image_url = image;
        }
        data.is_published = fd.has("is_published");
        if (config.table === "services") data.features = (data.features || "").split(",").map((s) => s.trim()).filter(Boolean);
        if (data.sort_order !== "") data.sort_order = Number(data.sort_order);
        if (data.rating === "") data.rating = null;
        else if (data.rating) data.rating = Number(data.rating);
        if (type === "add-gallery") {
          data.category = data.category || "General";
          data.alt_text = data.alt_text || data.title;
        }
        const { error } = await supabase.from(config.table).insert(data);
        if (error) throw error;
      }
      dlg.close();
      await render();
    } catch (error) {
      result.textContent = error.message || "The item could not be saved.";
      button.disabled = false;
    }
  };
  dlg.onclose = () => dlg.remove();
}
function bindWhatsAppForm(form2, urlBuilder, kind) {
  if (!form2) return;
  form2.onsubmit = (e) => {
    e.preventDefault();
    if (form2.dataset.submitting === "true") return;
    form2.querySelectorAll("[required]").forEach((field) => {
      if (typeof field.value === "string") field.value = field.value.trim();
    });
    if (!form2.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form2)), out = form2.querySelector(".form-result"), button = form2.querySelector('button[type="submit"]');
    let url;
    try {
      url = urlBuilder(data);
    } catch (error) {
      out.textContent = error.message || "Check the appointment date and time, then try again.";
      return;
    }
    form2.dataset.submitting = "true";
    if (button) button.disabled = true;
    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
    }
    out.replaceChildren(document.createTextNode(`Your ${kind} details are ready in WhatsApp. Review the message and press Send there. If WhatsApp did not open, use this link: `));
    const fallback = document.createElement("a");
    fallback.href = url;
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    fallback.textContent = "Open WhatsApp";
    out.append(fallback);
    window.setTimeout(() => {
      form2.dataset.submitting = "false";
      if (button?.isConnected) button.disabled = false;
    }, 1500);
  };
}
async function bindForms() {
  bindWhatsAppForm(document.querySelector("#enquiry-form"), createEnquiryWhatsAppUrl, "enquiry");
  bindWhatsAppForm(document.querySelector("#appointment-form"), createAppointmentWhatsAppUrl, "appointment");
  const login = document.querySelector("#login-form");
  if (login) login.onsubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(login)), out = login.querySelector(".form-result"), button = login.querySelector('button[type="submit"]');
    button.disabled = true;
    out.textContent = "Signing in\u2026";
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: data.email, password: data.password });
      if (error) out.textContent = "Unable to sign in. Check your email and password.";
      else {
        history.pushState({}, "", routeUrl("/admin"));
        await render();
      }
    } catch (error) {
      console.error("Admin sign-in request failed:", error);
      out.textContent = "Sign-in is temporarily unavailable. Check your connection and try again.";
    } finally {
      button.disabled = false;
    }
  };
  const forgot = document.querySelector("#forgot-password");
  if (forgot) forgot.onclick = async () => {
    const email = document.querySelector('#login-form [name="email"]'), out = document.querySelector("#login-form .form-result");
    if (!email.reportValidity()) return;
    forgot.disabled = true;
    out.textContent = "Sending reset instructions\u2026";
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.value.trim(), { redirectTo: `${location.origin}${routeUrl("/admin/reset-password")}` });
      out.textContent = error ? "Could not send a reset email. Check the address and Supabase redirect URL settings." : "If that address belongs to an admin account, password reset instructions have been sent.";
    } catch (error) {
      console.error("Password reset request failed:", error);
      out.textContent = "Password reset is temporarily unavailable. Check your connection and try again.";
    } finally {
      forgot.disabled = false;
    }
  };
  for (const id of ["password-reset-form", "profile-password-form"]) {
    const form2 = document.querySelector(`#${id}`);
    if (!form2) continue;
    form2.onsubmit = async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form2)), out = form2.querySelector(".form-result"), button = form2.querySelector('button[type="submit"]');
      if (data.password !== data.confirm_password) {
        out.textContent = "The passwords do not match.";
        return;
      }
      button.disabled = true;
      out.textContent = "Updating password\u2026";
      try {
        const { error } = await supabase.auth.updateUser({ password: data.password });
        if (error) out.textContent = "Password could not be updated. Check the link and try again.";
        else {
          out.textContent = "Password updated successfully.";
          form2.reset();
          if (id === "password-reset-form") setTimeout(() => {
            history.pushState({}, "", routeUrl("/admin"));
            renderSafely();
          }, 900);
        }
      } catch (error) {
        console.error("Password update failed:", error);
        out.textContent = "Password update is temporarily unavailable. Check your connection and try again.";
      } finally {
        button.disabled = false;
      }
    };
  }
  document.querySelectorAll("[data-delete]").forEach((button) => button.onclick = async () => {
    const [table, id] = button.dataset.delete.split(":");
    if (!confirm("Delete this item? This cannot be undone.")) return;
    button.disabled = true;
    try {
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) throw error;
      await renderSafely();
    } catch (error) {
      console.error("Admin delete failed:", error);
      button.disabled = false;
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "The item could not be deleted. Check your connection and permissions.";
    }
  });
  document.querySelectorAll("[data-edit]").forEach((button) => button.onclick = async () => {
    const [table, id] = button.dataset.edit.split(":");
    button.disabled = true;
    try {
      const { data, error } = await supabase.from(table).select("*").eq("id", id).single();
      if (error) throw error;
      editDialog(table, data);
    } catch (error) {
      console.error("Admin item load failed:", error);
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "The item could not be loaded. Check your connection and permissions.";
    } finally {
      button.disabled = false;
    }
  });
  document.querySelectorAll("[data-status]").forEach((select) => select.onchange = async () => {
    const previous = select.dataset.previousStatus || "";
    const table = select.dataset.statusTable;
    select.disabled = true;
    try {
      const { error } = await supabase.from(table).update({ status: select.value }).eq("id", select.dataset.status);
      if (error) throw error;
      await renderSafely();
    } catch (error) {
      console.error("Admin status update failed:", error);
      select.value = previous;
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "The status could not be updated. Check your connection and permissions.";
    } finally {
      select.disabled = false;
    }
  });
  document.querySelectorAll("[data-publish]").forEach((select) => select.onchange = async () => {
    const previous = select.dataset.previousPublished || "false";
    const [table, id] = select.dataset.publish.split(":");
    select.disabled = true;
    try {
      const { error } = await supabase.from(table).update({ is_published: select.value === "true" }).eq("id", id);
      if (error) throw error;
      await renderSafely();
    } catch (error) {
      console.error("Admin publish update failed:", error);
      select.value = previous;
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "The visibility setting could not be updated. Check your connection and permissions.";
    } finally {
      select.disabled = false;
    }
  });
  const settingsForm = document.querySelector("#settings-form");
  if (settingsForm) settingsForm.onsubmit = saveSettings;
}
async function editDialog(table, row) {
  const allowed = ["services", "gallery", "reviews", "faqs"];
  if (!allowed.includes(table) || !row) return;
  const fields = table === "services" ? ["title", "subtitle", "description", "price_label", "sort_order", "image", "features"] : table === "gallery" ? ["title", "category", "sort_order", "image_url", "alt_text"] : table === "reviews" ? ["customer_name", "customer_label", "service", "content", "rating", "sort_order"] : ["question", "answer"];
  const labels = { customer_name: "Customer name", customer_label: "Customer label (optional)", price_label: "Price or price note (optional)", sort_order: "Display order", image: "Service photo URL", image_url: "Gallery photo URL", alt_text: "Image description", content: "Customer review", rating: "Rating from 1 to 5 (optional)", features: "Features, separated by commas" };
  const fieldsHtml = fields.map((f) => `<label>${labels[f] || f.replaceAll("_", " ")}${["description", "answer", "content"].includes(f) ? `<textarea name="${f}" rows="4">${esc(row[f] || "")}</textarea>` : `<input name="${f}" value="${esc(Array.isArray(row[f]) ? row[f].join(", ") : row[f] ?? "")}" ${f === "sort_order" || f === "rating" ? 'type="number"' : ""} ${f === "sort_order" ? 'step="1"' : ""} ${f === "rating" ? 'min="1" max="5"' : ""}/>`}</label>`).join("");
  const dlg = document.createElement("dialog");
  dlg.className = "admin-dialog";
  dlg.innerHTML = `<form class="admin-edit-form"><button type="button" class="dialog-close" aria-label="Close">\xD7</button><div class="eyebrow">EDIT CONTENT</div><h2>Update ${table === "faqs" ? "FAQ" : table.slice(0, -1)}</h2>${fieldsHtml}<label>Replace image (optional)<input type="file" name="upload" accept="image/jpeg,image/png,image/webp,image/avif"/></label><label class="check-label"><input name="is_published" type="checkbox" ${row.is_published ? "checked" : ""}/> ${table === "reviews" ? "Approved and visible publicly" : "Visible on public website"}</label><div class="dialog-actions"><button type="button" class="btn btn-outline cancel">Cancel</button><button class="btn" type="submit">Save changes</button></div><div class="form-result" role="status"></div></form>`;
  document.body.append(dlg);
  dlg.showModal();
  dlg.querySelectorAll(".dialog-close,.cancel").forEach((b) => b.onclick = () => dlg.close());
  dlg.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    const form2 = e.currentTarget, fd = new FormData(form2), data = Object.fromEntries(fd), file = form2.elements.upload.files[0], out = form2.querySelector(".form-result"), button = form2.querySelector('[type="submit"]');
    delete data.upload;
    data.is_published = fd.has("is_published");
    if (data.sort_order !== "") data.sort_order = Number(data.sort_order);
    if (data.rating === "") data.rating = null;
    else if (data.rating) data.rating = Number(data.rating);
    if (table === "services") data.features = (data.features || "").split(",").map((s) => s.trim()).filter(Boolean);
    button.disabled = true;
    out.textContent = "Saving\u2026";
    try {
      if (file) {
        if (table === "services") data.image = await uploadAdminImage(file, table);
        else if (table === "gallery") data.image_url = await uploadAdminImage(file, table);
      }
      const { error } = await supabase.from(table).update(data).eq("id", row.id);
      if (error) throw error;
      dlg.close();
      await render();
    } catch (error) {
      out.textContent = error.message || "Changes could not be saved.";
      button.disabled = false;
    }
  };
  dlg.onclose = () => dlg.remove();
}
async function render() {
  if (path().startsWith("/admin")) {
    document.querySelector("#business-schema")?.remove();
    if (!configured) {
      app.innerHTML = adminLogin();
      hideLoadingIntro();
      return;
    }
    const { data: { session } } = await supabase.auth.getSession();
    if (path() === "/admin/reset-password") {
      if (!session) {
        app.innerHTML = `<section class="admin-login"><div class="admin-box"><div class="eyebrow">PASSWORD RESET</div><h1>Reset link<br/><em>expired.</em></h1><p>Request a new password reset email and open the latest link.</p><a class="btn" href="/admin">Return to admin sign in</a></div></section>`;
      } else {
        const { data: profile } = await supabase.from("admin_users").select("role").eq("id", session.user.id).maybeSingle();
        app.innerHTML = profile ? adminPasswordResetPage() : `<section class="admin-login"><div class="admin-box"><h1>Access not<br/><em>authorized.</em></h1><p>This account does not have an administrator profile.</p></div></section>`;
      }
      await bindForms();
      hideLoadingIntro();
      return;
    }
    if (!session) {
      app.innerHTML = adminLogin();
      await bindForms();
      hideLoadingIntro();
      return;
    }
    await adminDashboard(session);
    await bindForms();
    hideLoadingIntro();
    return;
  }
  await loadContent();
  updateBusinessSchema();
  const p = path();
  let content = p === "/" ? home() : p === "/about" ? about() : p === "/why-choose-us" ? about() : p === "/services" ? serviceList() : p.startsWith("/services/") ? serviceDetail(decodeURIComponent(p.split("/")[2])) : p === "/gallery" ? galleryPage() : p === "/contact" ? contactPage() : p === "/book" ? bookPage() : p === "/privacy" ? legal("privacy") : p === "/terms" ? legal("terms") : notFound();
  if (p === "/") content = content.replace('<section class="cta-band">', `${reviewsBlock()}<section class="cta-band">`);
  layout(content);
  await bindForms();
  window.scrollTo({ top: 0, behavior: "instant" });
  document.title = `${p === "/services" || p.startsWith("/services/") ? "Services" : p === "/about" || p === "/why-choose-us" ? "Our story" : p === "/gallery" ? "Gallery" : p === "/contact" ? "Contact" : p === "/book" ? "Book an appointment" : p === "/privacy" ? "Privacy policy" : p === "/terms" ? "Terms & conditions" : "Care in every detail"} | ${BUSINESS_NAME}`;
}
async function renderSafely() {
  try {
    await render();
  } catch (error) {
    console.error("Website page failed to render:", error);
    app.innerHTML = `<section class="load-error" role="alert"><div class="eyebrow">${BUSINESS_NAME}</div><h1>This page could not load.</h1><p>Please try again. Your saved website content and contact links are still available.</p><button class="btn" id="retry-page" type="button">Try again</button></section>`;
    app.querySelector("#retry-page")?.addEventListener("click", renderSafely);
    hideLoadingIntro();
  }
}
const introStartedAt = performance.now();
const introLoader = document.createElement("div");
introLoader.className = "loading-intro";
introLoader.setAttribute("role", "status");
introLoader.setAttribute("aria-label", `Loading ${BUSINESS_NAME}`);
introLoader.innerHTML = `<div class="intro-orbit"><span class="speed-line line-one"></span><span class="speed-line line-two"></span><svg class="intro-car" viewBox="0 0 220 92" fill="none" aria-hidden="true"><path d="M22 57h18l17-26c4-7 11-11 20-11h58c8 0 15 3 21 9l24 28h16c8 0 14 6 14 14v8h-12a21 21 0 0 0-42 0H82a21 21 0 0 0-42 0H22V57Z"/><path d="m61 55 13-21c1-2 3-3 6-3h25v24H61Zm51 0V31h22c4 0 7 1 10 4l18 20h-50Z"/><circle cx="61" cy="79" r="13"/><circle cx="155" cy="79" r="13"/><path d="M22 66h11m160 0h9"/></svg></div><div class="intro-brand"><span>SAWARIYA CAR SERVICE HUB</span><small>SAGWARA BRANCH</small></div><div class="intro-progress"><i></i></div>`;
document.body.append(introLoader);
function hideLoadingIntro() {
  if (!introLoader?.isConnected || introLoader.dataset.closing) return;
  introLoader.dataset.closing = "true";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const delay = reduced ? 0 : Math.max(0, 800 - (performance.now() - introStartedAt));
  window.setTimeout(() => {
    introLoader.classList.add("is-leaving");
    window.setTimeout(() => introLoader?.remove(), reduced ? 30 : 460);
  }, delay);
}
window.setTimeout(hideLoadingIntro, 7e3);
window.addEventListener("popstate", renderSafely);
renderSafely();
