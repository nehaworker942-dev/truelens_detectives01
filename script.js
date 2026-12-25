
// YAHAN APNA NAAM AUR NUMBER BADLEIN (number 91 ke saath)
const NAME="TrueLens Detectives";
// NUMBER: 91 ke saath likhein, jaise "919812345678"
const PHONE="";
// Apna WhatsApp link ho to yahan paste karein, warna khali chhodein
const WA_LINK="";
const wa=t=>WA_LINK||(PHONE?`https://wa.me/${PHONE}?text=${encodeURIComponent("Hello, "+t)}`:"#");
const S=[["1542042161784-26ab9e041e89","Pre-matrimonial verification","Check the details shared in a proposal, so both families can move ahead with fewer doubts."],
["1742981365880-698cfb84492d","Personal background check","Confirm a person’s claims for a tenancy, domestic hire or other personal decision, with consent where the law needs it."],
["1656221008533-ebae2be98b48","Business due diligence","Look into a candidate, vendor or partner before you sign, and review concerns about workplace fraud."],
["1771244688590-1e481dba1b5a","Matrimonial fact-finding","For people already facing a marital dispute: facts from lawful sources that you can discuss with your lawyer."]];
if(window.cards)cards.innerHTML=S.map(([i,t,d])=>`<article class="card"><div class="pic"><img loading="lazy" src="https://images.unsplash.com/photo-${i}?auto=format&fit=crop&w=800&h=480&q=80" alt="${t}"></div><div><h3>${t}</h3><p>${d}</p><p class="tag">${({"Pre":"Identity, education, employment, residence","Per":"Address, references, public records","Bus":"Company records, work history, reputation","Mat":"Documented facts, public sources"})[t.slice(0,3)]}</p><a href="${wa("I need help with "+t)}">Enquire on WhatsApp</a></div></article>`).join("");
document.querySelectorAll(".wl").forEach(a=>a.href=wa("I would like a confidential consultation."));
document.querySelectorAll(".tel").forEach(a=>a.href=PHONE?"tel:+"+PHONE:"#");
document.querySelectorAll(".brand").forEach(e=>e.textContent=NAME);
document.querySelectorAll("[data-s]").forEach(a=>a.href=wa("I need help with "+a.dataset.s));
mb.onclick=()=>nv.classList.toggle("on");nv.onclick=()=>nv.classList.remove("on");
px.onclick=()=>pop.classList.remove("on");setTimeout(()=>pop.classList.add("on"),6000);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll("h2,.card,li.s,.box").forEach(e=>{e.classList.add("rv");io.observe(e)});
document.querySelectorAll(".num").forEach(e=>e.textContent=PHONE?"+"+PHONE:"+91 XXXXX XXXXX");
window.go&&(go.onclick=()=>{location.href=wa(`I am ${fn.value||"interested"}. Service: ${fs.value}. City: ${fc.value}. ${fm.value}`)});
