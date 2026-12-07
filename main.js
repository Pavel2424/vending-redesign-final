const $ = (s) => document.querySelectorAll(s);
addEventListener(
  "scroll",
  () => {
    document.getElementById("bar").style.width =
      (scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100 +
      "%";
  },
  { passive: true },
);
const io = new IntersectionObserver(
  (e) =>
    e.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        io.unobserve(x.target);
        x.target.querySelectorAll("[data-n]").forEach((c) => {
          const t = +c.dataset.n,
            s = performance.now();
          (function f(n) {
            const p = Math.min((n - s) / 1400, 1);
            c.textContent = Math.round(
              1990 + (t - 1990) * (1 - Math.pow(1 - p, 3)),
            );
            if (p < 1) requestAnimationFrame(f);
          })(s);
        });
      }
    }),
  { threshold: 0.15 },
);
$(".rv").forEach((e) => io.observe(e));
const ids = ["home", "about", "expertise", "products", "contact"],
  lk = [...$("nav a")];
new IntersectionObserver(
  (e) =>
    e.forEach((x) => {
      if (x.isIntersecting)
        lk.forEach((a) =>
          a.classList.toggle("on", a.hash === "#" + x.target.id),
        );
    }),
  { rootMargin: "-45% 0px -50% 0px" },
).observe &&
  ids.forEach((i) =>
    new IntersectionObserver(
      (e) =>
        e.forEach((x) => {
          if (x.isIntersecting)
            lk.forEach((a) => a.classList.toggle("on", a.hash === "#" + i));
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    ).observe(document.getElementById(i)),
  );
const sp = document.getElementById("sp");
for (let i = 0; i < 22; i++) {
  const s = document.createElement("i");
  s.className = "sp";
  const z = 2 + Math.random() * 4;
  s.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 15}s`;
  sp.appendChild(s);
}
const st = document.getElementById("stage");
addEventListener("mousemove", (e) => {
  const x = e.clientX / innerWidth - 0.5,
    y = e.clientY / innerHeight - 0.5;
  st.querySelectorAll(".bag").forEach(
    (b, i) => (b.style.translate = `${x * (14 + i * 8)}px ${y * 10}px`),
  );
});
$(".card").forEach((c) => {
  c.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
  });
  c.addEventListener("mouseleave", () => (c.style.transform = ""));
});
$(".box").forEach((b) =>
  b.addEventListener("mousemove", (e) => {
    const r = b.getBoundingClientRect();
    b.style.setProperty("--mx", e.clientX - r.left + "px");
    b.style.setProperty("--my", e.clientY - r.top + "px");
  }),
);
const mb = document.getElementById("menu"),
  nv = document.getElementById("nav");
mb.onclick = () => {
  const o = nv.classList.toggle("open");
  mb.classList.toggle("open", o);
  mb.setAttribute("aria-expanded", o);
};
nv.querySelectorAll("a").forEach(
  (a) =>
    (a.onclick = () => {
      nv.classList.remove("open");
      mb.classList.remove("open");
    }),
);
const dl = document.getElementById("dlcat");
dl.addEventListener("click", (e) => {
  try {
    const s = atob(document.getElementById("pdfdata").textContent.trim()),
      u = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    const url = URL.createObjectURL(
        new Blob([u], { type: "application/octet-stream" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = "ICKO-Product-Catalogue.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    e.preventDefault();
  } catch (_) {}
});
const cf = document.getElementById("cf");
cf.addEventListener("submit", async (e) => {
  e.preventDefault();
  const bt = cf.querySelector("button"),
    st = document.getElementById("fs");
  bt.disabled = true;
  bt.textContent = "Sending…";
  st.className = "";
  st.textContent = "";
  try {
    const r = await fetch("https://formsubmit.co/ajax/info@vending.mk", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(Object.fromEntries(new FormData(cf))),
    });
    const j = await r.json();
    if (r.ok && String(j.success) === "true") {
      st.className = "ok";
      st.textContent =
        "Thank you! Your message has been sent. We’ll get back to you soon.";
      cf.reset();
    } else throw 0;
  } catch (_) {
    st.className = "er";
    st.textContent =
      "Something went wrong. Please try again or email us directly at info@vending.mk.";
  }
  bt.disabled = false;
  bt.textContent = "Send Message";
});
$("[data-r]").forEach((a) =>
  a.addEventListener(
    "click",
    () => (document.getElementById("reason").value = a.dataset.r),
  ),
);
