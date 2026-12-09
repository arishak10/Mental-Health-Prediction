const API_URL = "https://mental-health-prediction-tpvn.onrender.com/";
const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Score bands: display only. The 0-100 scale and these cut-offs are ASSUMPTIONS
   (the model's real range/direction is not verified). Edit to match your dataset. */
const SCALE_MAX = 100;
const BANDS = [
  { max: 40, label: "Lower range", text: "The score sits in the lower part of the assumed 0 to 100 scale." },
  { max: 70, label: "Middle range", text: "The score sits in the middle part of the assumed 0 to 100 scale." },
  { max: Infinity, label: "Upper range", text: "The score sits in the upper part of the assumed 0 to 100 scale." },
];
s
const PLATFORMS = ["Facebook","LinkedIn","Instagram","Snapchat","Twitter","YouTube","TikTok","LINE","KakaoTalk","VKontakte","WhatsApp","WeChat"];
const COUNTRIES = ["Afghanistan","Albania","Algeria","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahrain","Bangladesh","Belarus","Belgium","Bhutan","Bolivia","Bosnia and Herzegovina","Brazil","Bulgaria","Cambodia","Canada","Chile","China","Colombia","Costa Rica","Croatia","Cyprus","Czech Republic","Denmark","Ecuador","Egypt","Estonia","Ethiopia","Finland","France","Georgia","Germany","Ghana","Greece","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kuwait","Latvia","Lebanon","Lithuania","Luxembourg","Malaysia","Maldives","Malta","Mexico","Moldova","Monaco","Mongolia","Montenegro","Morocco","Nepal","Netherlands","New Zealand","Nigeria","North Macedonia","Norway","Oman","Pakistan","Palestine","Panama","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Saudi Arabia","Serbia","Singapore","Slovakia","Slovenia","South Africa","South Korea","Spain","Sri Lanka","Sweden","Switzerland","Syria","Taiwan","Thailand","Trinidad and Tobago","Turkey","UAE","UK","USA","Ukraine","Uruguay","Uzbekistan","Venezuela","Vietnam","Yemen","Other"];

COUNTRIES.sort((a,b)=>a==="Other"?1:b==="Other"?-1:a==="India"?-1:b==="India"?1:a.localeCompare(b));
$("countries").innerHTML = COUNTRIES.map((c) => `<option value="${c}">`).join("");
$("most_used_platform").insertAdjacentHTML("beforeend", PLATFORMS.map((p) => `<option>${p}</option>`).join(""));

/* Quick country picks, India suggested first */
["India","USA","UK","Canada","Australia"].forEach((c)=>{
  const b=document.createElement("button");
  b.type="button"; b.className="chip-btn"+(c==="India"?" hot":""); b.textContent=c+(c==="India"?"  · suggested":"");
  b.addEventListener("click",()=>{const i=$("country");i.value=c;i.dispatchEvent(new Event("input"));setError("country","");});
  $("chips").appendChild(b);
});

/* Cursor spotlight on cards */
document.querySelectorAll(".card").forEach((c)=>c.addEventListener("pointermove",(e)=>{
  const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px");
}));
/* Scroll reveal for form sections */
const io=new IntersectionObserver((es)=>es.forEach((e)=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.1});
document.querySelectorAll("fieldset.card").forEach((el,i)=>{el.classList.add("rv");el.style.setProperty("--d",i*.07+"s");io.observe(el);});

/* Keys are the exact FastAPI field names */
const FIELDS = [
  { key: "age", type: "int", min: 10, max: 100 },
  { key: "gender", type: "select" },
  { key: "country", type: "country" },
  { key: "academic_level", type: "select" },
  { key: "most_used_platform", type: "select" },
  { key: "purpose_of_use", type: "select" },
  { key: "avg_daily_usage_hours", type: "float", min: 0, max: 24 },
  { key: "daily_unlocks", type: "int", min: 0 },
  { key: "study_hours", type: "float", min: 0, max: 24 },
  { key: "physical_activity_hours", type: "float", min: 0, max: 24 },
  { key: "sleep_hours_per_night", type: "float", min: 0, max: 24 },
  { key: "stress_level", type: "select" },
];

/* ---------- Stress segmented control ---------- */
const segBtns = [...document.querySelectorAll("#seg button")];
function selectStress(btn) {
  const i = segBtns.indexOf(btn);
  segBtns.forEach((b) => { b.setAttribute("aria-checked", String(b === btn)); b.tabIndex = b === btn ? 0 : -1; });
  $("stress_level").value = btn.dataset.v;
  const t = $("thumb");
  t.style.opacity = 1;
  t.style.transform = `translateX(${i * 100}%)`;
  $("seg").classList.remove("bad");
  setError("stress_level", "");
  updateProgress();
}
segBtns.forEach((b, i) => {
  b.tabIndex = i === 0 ? 0 : -1;
  b.addEventListener("click", () => selectStress(b));
  b.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = segBtns[(i + d + segBtns.length) % segBtns.length];
    n.focus(); selectStress(n);
  });
});

/* ---------- API status ---------- */
async function checkApi() {
  const box = $("apiStatus");
  try {
    const r = await fetch(API_URL + "/", { cache: "no-store" });
    if (!r.ok) throw new Error();
    box.className = "api ok"; $("apiText").textContent = "API online";
  } catch {
    box.className = "api off"; $("apiText").textContent = "API offline";
  }
}

/* ---------- Validation ---------- */
function setError(key, msg) {
  const wrap = $(key).closest(".f");
  wrap.classList.toggle("bad", !!msg);
  if (key === "stress_level") $("seg").classList.toggle("bad", !!msg);
  wrap.querySelector(".err").textContent = msg || "";
}
function readValue(f) {
  const raw = $(f.key).value.trim();
  if (raw === "") return { error: f.key === "stress_level" ? "Select a stress level." : "This field is required." };
  if (f.type === "select") return { value: raw };
  if (f.type === "country") return COUNTRIES.includes(raw) ? { value: raw } : { error: "Choose a country from the list." };
  const n = Number(raw);
  if (!Number.isFinite(n)) return { error: "Enter a valid number." };
  if (f.type === "int" && !Number.isInteger(n)) return { error: "Enter a whole number." };
  if (f.min !== undefined && n < f.min) return { error: `Must be at least ${f.min}.` };
  if (f.max !== undefined && n > f.max) return { error: `Must be at most ${f.max}.` };
  return { value: n };
}
function validateAll() {
  const payload = {}; let ok = true;
  FIELDS.forEach((f) => {
    const r = readValue(f);
    setError(f.key, r.error);
    if (r.error) ok = false; else payload[f.key] = r.value;
  });
  return ok ? payload : null;
}
function updateProgress() {
  const done = FIELDS.filter((f) => !readValue(f).error).length;
  $("progBar").style.width = (done / FIELDS.length) * 100 + "%";
  $("progText").textContent = `${done} / ${FIELDS.length}`;
}
FIELDS.filter((f) => f.key !== "stress_level").forEach((f) => {
  const input = $(f.key);
  input.addEventListener("input", updateProgress);
  input.addEventListener("change", updateProgress);
  input.addEventListener("blur", () => { if (input.value !== "") setError(f.key, readValue(f).error); });
});

/* ---------- Result panel states ---------- */
const STATES = ["stIdle", "stLoading", "stError", "stResult"];
function setState(id) {
  STATES.forEach((s) => { $(s).hidden = s !== id; });
  $("result").classList.toggle("loading", id === "stLoading");
}
function resetGauge() {
  const arc = $("arc");
  arc.style.transition = "none";
  arc.style.strokeDashoffset = 282.74;
  void arc.getBoundingClientRect();
  arc.style.transition = "";
  $("scoreNum").textContent = "--";
}
function showAlert(title, details) {
  const box = $("alertBox");
  box.innerHTML = `<b>${title}</b>` + (details && details.length ? `<ul>${details.map((d) => `<li>${d}</li>`).join("")}</ul>` : "");
  box.hidden = false;
}
function showError(msg) { $("errMsg").textContent = msg; setState("stError"); }

function setLoading(on) {
  const b = $("submitBtn");
  b.disabled = on; b.classList.toggle("loading", on);
  $("submitText").textContent = on ? "Analysing…" : "Predict score";
}

function showResult(score) {
  const band = BANDS.find((b) => score <= b.max);
  $("band").textContent = band.label;
  $("bandText").textContent = band.text + " Band cut-offs are display assumptions, not model output.";
  setState("stResult");
  const fill = Math.min(Math.max(score / SCALE_MAX, 0), 1); /* visual only */
  requestAnimationFrame(() => { $("arc").style.strokeDashoffset = 282.74 * (1 - fill); });
  countUp($("scoreNum"), score, reduceMotion ? 0 : 1500);
  if (window.innerWidth <= 960) $("result").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
}
function countUp(node, target, duration) {
  if (!duration) { node.textContent = target.toFixed(2); return; }
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    node.textContent = (target * (1 - Math.pow(1 - t, 3))).toFixed(2);
    if (t < 1) requestAnimationFrame(tick); else node.textContent = target.toFixed(2);
  };
  requestAnimationFrame(tick);
}

/* ---------- Submit ---------- */
$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("alertBox").hidden = true;
  const payload = validateAll();
  if (!payload) {
    showAlert("Please fix the highlighted fields.");
    const first = document.querySelector(".f.bad");
    if (first) first.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    return;
  }
  setLoading(true); resetGauge(); setState("stLoading");
  try {
    const res = await fetch(API_URL + "/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.status === 422) {
      const body = await res.json().catch(() => ({}));
      const items = Array.isArray(body.detail) ? body.detail.map((d) => `${(d.loc || []).slice(1).join(".") || "input"}: ${d.msg}`) : [];
      showAlert("The server rejected some values (422).", items);
      showError("Some values were not accepted. See the details above the form.");
      return;
    }
    if (!res.ok) { showError(`The server returned HTTP ${res.status}. Check the FastAPI terminal for details.`); return; }
    const data = await res.json();
    const score = data.predicted_mental_health_score;
    if (typeof score !== "number") { showError("The response did not include predicted_mental_health_score."); return; }
    showResult(score);
  } catch {
    showError(`Could not reach the backend at ${API_URL}. Make sure FastAPI is running, then try again.`);
    $("apiStatus").className = "api off"; $("apiText").textContent = "API offline";
  } finally {
    setLoading(false);
  }
});

/* ---------- Reset ---------- */
function resetAll() {
  $("form").reset();
  $("stress_level").value = "";
  segBtns.forEach((b) => b.setAttribute("aria-checked", "false"));
  $("thumb").style.opacity = 0;
  FIELDS.forEach((f) => setError(f.key, ""));
  $("alertBox").hidden = true;
  resetGauge(); setState("stIdle"); updateProgress();
}
$("resetBtn").addEventListener("click", resetAll);
$("againBtn").addEventListener("click", () => { resetAll(); window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
$("retryBtn").addEventListener("click", () => { resetGauge(); setState("stIdle"); });

/* ---------- Init ---------- */
updateProgress();
checkApi();
setInterval(checkApi, 15000);


/* ---------- Animated background: connected particle network ---------- */
(function(){
  const cv=$("bg"),ctx=cv.getContext("2d");
  let w,h,pts=[],mouse={x:-999,y:-999},raf,dpr=Math.min(window.devicePixelRatio||1,2);
  const COLORS=["165,216,255","165,216,255","37,99,235","255,194,122"];
  function size(){
    w=window.innerWidth;h=window.innerHeight;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.min(80,Math.floor(w*h/18000));
    pts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.6,c:COLORS[Math.floor(Math.random()*COLORS.length)],p:Math.random()*6.28}));
  }
  function draw(t){
    ctx.clearRect(0,0,w,h);
    for(const a of pts){
      a.x+=a.vx;a.y+=a.vy;
      if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;
      const dx=mouse.x-a.x,dy=mouse.y-a.y,d=Math.hypot(dx,dy);
      if(d<160){a.x-=dx/d*.6;a.y-=dy/d*.6;}
      const glow=.55+.35*Math.sin(t/900+a.p);
      ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.28);ctx.fillStyle=`rgba(${a.c},${glow})`;ctx.fill();
    }
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<130){ctx.strokeStyle=`rgba(165,216,255,${.16*(1-d/130)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
    }
    raf=requestAnimationFrame(draw);
  }
  size();
  window.addEventListener("resize",size);
  window.addEventListener("pointermove",(e)=>{mouse.x=e.clientX;mouse.y=e.clientY;});
  document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden&&!reduceMotion)raf=requestAnimationFrame(draw);});
  if(reduceMotion){draw(0);cancelAnimationFrame(raf);}else raf=requestAnimationFrame(draw);
})();