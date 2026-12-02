"use strict";

/* ===== غيّر القيم دي بس ===== */
const PASSWORD = "1822024";                 // الباسوورد
const HINT = "Hint: 😉تاريخ أول مرة اتعرفنا"; // تلميح للباسوورد (سيبه "" لو مش عايزه)
const NAME = "منار";                 // اسم صاحب الجواب
const SENDER = "رنا";                    // اسم المرسل
const MESSAGE = "انت قلبك نضيف ويستاهل ال يقدره ويحبه ويعامله بحنية تستاهلي تتعاملي بكل معني الرقة والحنية وكل حاجه حلوة  تستاهلي كل حاجه حلوة ف الدنيا تستاهلي أن الواحد يشيلك كد فوق راسه ويخليكي ملكة، تستاهلي تتحبي بجد، تستاهلي كل حاجه حلوة ف الحياة تستاهلي كل الحلو ال ف الدنيا شكلك حلو وملامحك وكل تفصيلة فيكي محتاج يتكتب عنها كتاب عيونك لوحدها دي حكاية كلك علي بعضك توحفه بحبك اووي ومستعدة اعمل اي حاجه عشانك وانت عارفة كد كويس وانا مقتنعة أن مفيش حد هيحبك زيي مهما كان هو مين حقيقي مكانتك عندي محدش وصلها ولا هيعرف يوصلها  انا محتاجة اقول كلام كتير  ف حقك بجد يعني مهمااا اقول ومهمااا اوصف مش هخلص ولا هوفي حقك برضو  يعني انت اززااي كد بجد حقيقي ازاي حد جدع ونضيف وطيب وحنين ونصوح وفرفوش وعسول وقمور ومسكر وكل حاجه حلوة فيكي حقيقي يبخت اي حد انتي ف حياته انتى رزق يبنتي والله لاي حد انت ف حياته   والنبي يارب م تحرمني منها لاني مش هلاقي زيها تاني ولا هعرف اعمل زيها وهو العمر فيه كام سنة تاني عشان اعمل زيها أو ادور عليها ف حد تاني خليكي عارفه انك غالية اووي وأخيرا بحبك اوووي ي نور عيوني";
/* ============================ */

const $ = (id) => document.getElementById(id);
const lock = $("lock"), lockCard = $("lockCard"), pass = $("pass");
const err = $("err"), stage = $("stage"), envelope = $("envelope"), page = $("page");

$("name").textContent = NAME;
$("sign").textContent = "" + SENDER;
$("hintText").textContent = HINT;

/* ---------- قلوب طايرة في الخلفية ---------- */
const ICONS = ["♡"];
function spawnFloater() {
  const el = document.createElement("span");
  el.className = "floater";
  el.textContent = ICONS[Math.floor(Math.random() * ICONS.length)];
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = 14 + Math.random() * 22 + "px";
  el.style.setProperty("--d", 7 + Math.random() * 6 + "s");
  el.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
  el.style.setProperty("--r", (Math.random() * 120 - 60) + "deg");
  $("floaters").appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}
setInterval(spawnFloater, 700);

/* ---------- انفجار كونفيتي ---------- */
const BURST = ["♡"];
function burst(x, y, count = 28) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fx";
    el.textContent = BURST[Math.floor(Math.random() * BURST.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 230;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.fontSize = 16 + Math.random() * 20 + "px";
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    el.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}
function burstFrom(element, count) {
  const r = element.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, count);
}

/* ---------- الباسوورد ---------- */
function checkPassword() {
  if (pass.value.trim() === PASSWORD) {
    burstFrom($("passBtn"), 24);
    stage.hidden = false;
    setTimeout(() => {
      lock.classList.add("fade-out");
      setTimeout(() => { lock.hidden = true; }, 900);
    }, 500);
  } else {
    err.textContent = "انت نسيت اول مره اتقابلنا كانت امتي ولا ايه🤨";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    pass.select();
  }
}
$("passBtn").addEventListener("click", checkPassword);
pass.addEventListener("keydown", (e) => { if (e.key === "Enter") checkPassword(); });

/* ---------- فتح الجواب ---------- */
let opened = false;
envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");

  const song = $("song");
  song.volume = 0.7;
  song.play().catch(() => {});
  burstFrom(envelope, 34);

  setTimeout(() => {
    burstFrom(envelope, 40);
    stage.classList.add("fade-out");
    page.classList.add("show");
    setTimeout(() => { stage.hidden = true; startTyping(); }, 900);
  }, 1900);
});

/* ---------- كتابة الرسالة ---------- */
function startTyping() {
  const p = $("msg");
  p.classList.add("typing");
  let i = 0;
  const timer = setInterval(() => {
    p.textContent = MESSAGE.slice(0, ++i);
    if (i >= MESSAGE.length) {
      clearInterval(timer);
      p.classList.remove("typing");
    }
  }, 45);
}

/* ---------- ظهور مع الاسكرول ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("in"), idx * 150);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- زرار المفاجأة ---------- */
$("surpriseBtn").addEventListener("click", (e) => {
  burstFrom(e.currentTarget, 60);
  setTimeout(() => burst(window.innerWidth * 0.2, window.innerHeight * 0.4, 30), 250);
  setTimeout(() => burst(window.innerWidth * 0.8, window.innerHeight * 0.4, 30), 450);
});

/* ---------- صور ناقصة تتخبي ---------- */
document.querySelectorAll(".photos img").forEach((img) => {
  img.addEventListener("error", () => { img.closest("figure").style.display = "none"; });
});
