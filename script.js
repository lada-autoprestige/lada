const PHONE = "79224094488";
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const money = n => new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}).format(Math.round(n)) + " ₽";
$("#year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = $("#menuToggle"), mainNav = $("#mainNav");
menuToggle.addEventListener("click",()=>{const opened=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(opened));menuToggle.textContent=opened?"×":"☰";});
$$(".nav a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));

// Catalog filters
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  $$(".car-card").forEach(card=>card.hidden=btn.dataset.filter!=="all" && card.dataset.type!==btn.dataset.filter);
}));

// Credit calculator — standard annuity calculation
const price=$("#carPrice"), priceRange=$("#priceRange"), down=$("#downPayment"), downRange=$("#downRange"), years=$("#loanYears"), rate=$("#rate");
function calculate(){
  let p=Math.max(100000,Number(price.value)||0), d=Math.max(0,Math.min(p,Number(down.value)||0)), r=Math.max(0,Math.min(60,Number(rate.value)||0))/1200, n=Number(years.value)*12, loan=p-d;
  const payment = loan<=0?0:(r===0?loan/n:loan*r/(1-Math.pow(1+r,-n)));
  $("#downPercent").textContent=Math.round(d/p*100)+"%";
  $("#monthlyPayment").textContent=money(payment);
  $("#loanAmount").textContent="Сумма кредита: "+money(loan)+" · Срок: "+years.value+" лет";
  priceRange.value=Math.min(Number(priceRange.max),Math.max(Number(priceRange.min),p));
  downRange.value=Math.round(d/p*100);
}
price.addEventListener("input",()=>{down.max=price.value;downRange.max=80;calculate();});
priceRange.addEventListener("input",()=>{price.value=priceRange.value;down.max=price.value;calculate();});
down.addEventListener("input",()=>{calculate();});
downRange.addEventListener("input",()=>{down.value=Math.round(Number(price.value)*Number(downRange.value)/100);calculate();});
[years,rate].forEach(el=>el.addEventListener("input",calculate));
calculate();

// WhatsApp handoff: GitHub Pages is static and cannot securely send Telegram messages itself.
function sendWhatsApp(text){const url="https://wa.me/"+PHONE+"?text="+encodeURIComponent(text);window.open(url,"_blank","noopener");}
function formToText(form,title){
  const data=new FormData(form);let lines=[title];
  for(const [key,value] of data.entries()){if(key!=="consent" && String(value).trim())lines.push(key+": "+value);}
  lines.push("Источник: сайт Амир LADA");return lines.join("\n");
}
$("#leadForm").addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;sendWhatsApp(formToText(e.currentTarget,"Здравствуйте, Амир! Хочу оставить заявку."));});
$("#tradeForm").addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;sendWhatsApp(formToText(e.currentTarget,"Здравствуйте, Амир! Интересует Trade-in."));});
$("#calcRequest").addEventListener("click",()=>{sendWhatsApp("Здравствуйте, Амир! Хочу получить персональный расчёт LADA.\nСтоимость автомобиля: "+money(Number(price.value))+"\nПервоначальный взнос: "+money(Number(down.value))+"\nСрок: "+years.value+" лет\nСтавка для предварительного расчёта: "+rate.value+"%\nОриентировочный платёж: "+$("#monthlyPayment").textContent);});

// Model inquiry modal
const modal=$("#requestModal"), modalForm=$("#modalForm");
function openModal(model){modal.classList.add("open");modal.setAttribute("aria-hidden","false");modalForm.elements.model.value=model;$("#modalTitle").textContent=model;$("#modalDescription").textContent="Оставьте номер — уточню актуальные цены, комплектации и наличие.";modalForm.elements.name.focus();}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
$$(".car-cta").forEach(btn=>btn.addEventListener("click",()=>openModal(btn.dataset.model)));
$$("[data-close]").forEach(el=>el.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
modalForm.addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;sendWhatsApp(formToText(e.currentTarget,"Здравствуйте, Амир! Интересует автомобиль."));closeModal();});

// Gentle reveal on scroll
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
$$(".car-card,.service-card,.about-copy,.calculator,.contact-form").forEach(el=>{el.classList.add("reveal");observer.observe(el);});
