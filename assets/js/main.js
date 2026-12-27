(function () {
  "use strict";

  // An curent în footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Meniu mobil
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Animații la scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Formular ofertă -> WhatsApp cu mesaj precompletat
  var form = document.getElementById("oferta-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var nume = (data.get("nume") || "").toString().trim();
      var interes = (data.get("interes") || "").toString().trim();
      var localitate = (data.get("localitate") || "").toString().trim();
      var mesaj = (data.get("mesaj") || "").toString().trim();

      var linii = ["Bună ziua! Vreau o ofertă personalizată."];
      if (nume) linii.push("Nume: " + nume);
      if (interes) linii.push("Mă interesează: " + interes);
      if (localitate) linii.push("Localitate: " + localitate);
      if (mesaj) linii.push("Detalii: " + mesaj);

      var url = "https://wa.me/40775602083?text=" + encodeURIComponent(linii.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }



  // ===== Catalog, configurator & detalii produs =====
  var PRODUCTS = [{"id": "termostat", "cat": "climatizare", "name": "Termostat inteligent pentru centrală", "icon": "🌡️", "img": "termostat", "device": 380, "labor": 170, "total": 550, "short": "Temperatura casei din telefon, de oriunde, cu programe pe ore și zile.", "desc": "Termostatul inteligent înlocuiește termostatul clasic și comandă centrala termică din aplicația de pe telefon. Poți seta programe diferite pentru dimineață, zi, seară și noapte, porni încălzirea înainte să ajungi acasă și vedea istoricul de consum.", "benefits": ["Economii la încălzire prin programe inteligente", "Control de oriunde, din telefon", "Alertă dacă temperatura scade anormal (risc de îngheț)"], "needs": "Centrală termică compatibilă cu termostat de cameră (verificăm modelul la consultație) și Wi-Fi acasă.", "includes": "Montaj, legare la centrală, configurare aplicație, programe de bază și instruire.", "catLabel": "Climatizare"}, {"id": "cap-termostatic", "cat": "climatizare", "name": "Cap termostatic smart pentru calorifer", "icon": "♨️", "img": "termostat", "device": 180, "labor": 60, "total": 240, "short": "Temperatură diferită în fiecare cameră, direct de pe calorifer.", "desc": "Capul termostatic smart se montează pe robinetul caloriferului și reglează temperatura camerei după program sau din telefon. Ideal pentru dormitoare mai răcoroase și living mai cald, fără să încălzești toată casa la fel.", "benefits": ["Confort pe camere, nu pe toată casa", "Economii: încălzești doar unde stai", "Detectează geamul deschis și oprește încălzirea"], "needs": "Calorifer cu robinet termostatic compatibil (M30×1,5 cel mai des) și, de regulă, hub Zigbee sau termostat compatibil.", "includes": "Montaj pe calorifer, calibrare, configurare în aplicație și programe pe cameră.", "catLabel": "Climatizare"}, {"id": "senzor-temp", "cat": "climatizare", "name": "Senzor temperatură & umiditate", "icon": "🌡️", "img": "termostat", "device": 90, "labor": 40, "total": 130, "short": "Vezi temperatura și umiditatea din fiecare cameră, cu istoric și alerte.", "desc": "Senzorul măsoară temperatura și umiditatea și le trimite în aplicație. Poți primi alertă la umiditate prea mare (risc de mucegai) sau temperatură prea mică și îl poți lega de scenarii: dezumidificator, încălzire sau aer condiționat.", "benefits": ["Alertă la mucegai și îngheț", "Istoric zilnic în aplicație", "Declanșează automat alte dispozitive"], "needs": "Wi-Fi sau hub Zigbee, în funcție de model; se lipește pe perete, fără fire.", "includes": "Amplasare corectă, configurare, alerte și scenarii de bază.", "catLabel": "Climatizare"}, {"id": "control-ac", "cat": "climatizare", "name": "Control aer condiționat (infraroșu)", "icon": "❄️", "img": "alexa", "device": 150, "labor": 60, "total": 210, "short": "Pornești aerul condiționat din telefon, înainte să ajungi acasă.", "desc": "Controlerul IR învață telecomanda aparatului de aer condiționat și îl comandă din aplicație sau vocal. Poți răci sau încălzi casa din drum spre casă și seta programe de noapte.", "benefits": ["Casa răcoroasă la sosire", "Programe și control vocal", "Merge cu majoritatea aparatelor cu telecomandă IR"], "needs": "Aer condiționat cu telecomandă infraroșu și Wi-Fi în aceeași cameră.", "includes": "Configurare coduri IR, testare funcții, scenarii și control vocal dacă ai asistent.", "catLabel": "Climatizare"}, {"id": "camera-interior", "cat": "securitate", "name": "Cameră Wi-Fi interior 360°", "icon": "📷", "img": "camera", "device": 90, "labor": 60, "total": 150, "short": "Vezi casa în timp real, cu rotire 360°, alertă la mișcare și vorbire bidirecțională.", "desc": "Camera de interior se rotește și urmărește mișcarea, filmează noaptea în infraroșu și te anunță pe telefon când detectează persoane. Poți vorbi prin cameră cu copiii sau animalele, de oriunde.", "benefits": ["Monitorizare copii, animale, bunici", "Alertă instant la mișcare", "Înregistrare pe card sau cloud (opțional)"], "needs": "Wi-Fi acasă și o priză în apropiere; card microSD dacă vrei înregistrări locale.", "includes": "Montaj, configurare aplicație, zone de detecție, alerte și instruire.", "catLabel": "Securitate"}, {"id": "camera-exterior", "cat": "securitate", "name": "Cameră Wi-Fi exterior", "icon": "🎥", "img": "camera", "device": 220, "labor": 90, "total": 310, "short": "Supraveghere curte și intrare, zi și noapte, cu alertă pe telefon.", "desc": "Camera de exterior rezistă la ploaie și frig, are vedere nocturnă color sau infraroșu și detectează persoane, nu doar mișcare. Vezi cine a venit la poartă și primești alertă în timp real.", "benefits": ["Protecție curte, garaj, intrare", "Vedere nocturnă clară", "Alertă doar la persoane (modele cu AI local)"], "needs": "Wi-Fi cu semnal bun în locul de montaj și alimentare (priză sau cablu). Verificăm semnalul la consultație.", "includes": "Montaj pe perete, orientare, configurare alerte și înregistrare.", "catLabel": "Securitate"}, {"id": "videointerfon", "cat": "securitate", "name": "Videointerfon smart", "icon": "🔔", "img": "camera", "device": 650, "labor": 200, "total": 850, "short": "Vezi și vorbești cu vizitatorii din telefon, chiar dacă nu ești acasă.", "desc": "Videointerfonul smart îți arată pe telefon cine sună la ușă sau la poartă, înregistrează vizitatorii și poate deschide yala electrică din aplicație. Ideal pentru curier, oaspeți și cazări.", "benefits": ["Răspunzi la ușă de oriunde", "Istoric vizitatori cu poze/video", "Deschidere yală din aplicație (unde e cazul)"], "needs": "Alimentare la ușă/poartă (cablu existent de interfon sau priză) și Wi-Fi cu semnal bun.", "includes": "Montaj unitate exterior/interior, configurare aplicație și testare deschidere.", "catLabel": "Securitate"}, {"id": "senzor-miscare", "cat": "securitate", "name": "Senzor de mișcare", "icon": "👁️", "img": "usi-miscare", "device": 80, "labor": 40, "total": 120, "short": "Detectează mișcarea și aprinde lumina sau trimite alertă.", "desc": "Senzorul de mișcare poate aprinde automat lumina pe hol sau în baie noaptea, porni camera sau trimite alertă când nu ești acasă. Mic, pe baterie, se montează în câteva minute.", "benefits": ["Lumină automată noaptea", "Alertă la intruși", "Scenarii de prezență"], "needs": "Hub Zigbee sau Wi-Fi, după model; baterie inclusă de regulă.", "includes": "Amplasare, configurare sensibilitate, scenarii și alerte.", "catLabel": "Securitate"}, {"id": "senzor-usa", "cat": "securitate", "name": "Senzor ușă / fereastră", "icon": "🚪", "img": "usi-miscare", "device": 70, "labor": 35, "total": 105, "short": "Știi imediat dacă se deschide o ușă sau un geam.", "desc": "Senzorul magnetic anunță pe telefon deschiderea ușilor și ferestrelor, ține istoricul și poate opri încălzirea când aerisești sau porni sirena în modul plecat.", "benefits": ["Alertă la deschidere neautorizată", "Oprește căldura la geam deschis", "Istoric intrare/ieșire"], "needs": "Hub Zigbee sau Wi-Fi, după model; montaj cu adeziv, fără găuri.", "includes": "Montaj, calibrare distanță magnet, alerte și scenarii.", "catLabel": "Securitate"}, {"id": "sirena", "cat": "securitate", "name": "Sirenă smart", "icon": "🚨", "img": "usi-miscare", "device": 180, "labor": 60, "total": 240, "short": "Alarmă sonoră și lumină, declanșată de senzori sau din aplicație.", "desc": "Sirena smart se leagă de senzorii de ușă, mișcare sau fum și sună puternic la eveniment, cu notificare simultană pe telefon. Poate fi armată/dezarmată din aplicație, pe program sau la plecare.", "benefits": ["Descurajează intrușii", "Funcționează cu senzorii existenți", "Armare automată la plecare"], "needs": "Wi-Fi sau hub compatibil și priză; baterie de rezervă la unele modele.", "includes": "Montaj, legare cu senzorii, moduri armat/plecat și testare.", "catLabel": "Securitate"}, {"id": "senzor-inundatie", "cat": "siguranta", "name": "Senzor de inundație", "icon": "💧", "img": "inundatie", "device": 70, "labor": 50, "total": 120, "short": "Alertă instant la prima picătură de apă, oriunde ai fi.", "desc": "Senzorul de inundație stă sub chiuvetă, lângă mașina de spălat sau centrală și te anunță imediat ce detectează apă. Împreună cu o electrovalvă, poate opri automat apa și preveni pagube mari.", "benefits": ["Previne pagube de mii de lei", "Alertă în câteva secunde", "Se poate lega de electrovalvă"], "needs": "Wi-Fi sau hub Zigbee; baterie de lungă durată, fără fire.", "includes": "Amplasare în punctele critice, configurare alerte și testare.", "catLabel": "Siguranță"}, {"id": "electrovalva", "cat": "siguranta", "name": "Electrovalvă apă smart", "icon": "🚰", "img": "inundatie", "device": 350, "labor": 180, "total": 530, "short": "Oprește automat apa la inundație, din aplicație sau la alertă de senzor.", "desc": "Electrovalva se montează pe conducta principală și închide apa automat când senzorul de inundație detectează apă, sau manual din telefon când pleci în vacanță. Protecție completă pentru casă și vecini.", "benefits": ["Oprire automată a apei la scurgeri", "Închidere din telefon în vacanță", "Ideală pentru cazări și apartamente"], "needs": "Acces la conducta principală de apă și robinet compatibil; montajul sanitar se confirmă la consultație.", "includes": "Montaj pe conductă, legare cu senzorii, configurare și testare completă.", "catLabel": "Siguranță"}, {"id": "senzor-fum", "cat": "siguranta", "name": "Senzor de fum smart", "icon": "🔥", "img": "fum-gaz", "device": 80, "labor": 50, "total": 130, "short": "Detectează fumul și te anunță pe telefon, chiar dacă nu ești acasă.", "desc": "Senzorul de fum smart sună local și trimite alertă pe telefon la detectarea fumului. Poate aprinde luminile și opri ventilația prin scenarii, pentru evacuare mai sigură.", "benefits": ["Alertă oriunde, nu doar acasă", "Testare și baterie monitorizate în aplicație", "Scenarii de siguranță automate"], "needs": "Montaj pe tavan, baterie inclusă; Wi-Fi sau hub, după model.", "includes": "Amplasare corectă, configurare alerte și testare.", "catLabel": "Siguranță"}, {"id": "senzor-gaz", "cat": "siguranta", "name": "Senzor gaz / monoxid de carbon (CO)", "icon": "⚠️", "img": "fum-gaz", "device": 200, "labor": 70, "total": 270, "short": "Alertă la scăpări de gaz metan și la monoxid de carbon, gazul invizibil.", "desc": "Senzorul detectează gazul metan (scăpări la aragaz sau centrală) și/sau monoxidul de carbon produs de arderea incompletă, sună local și te anunță pe telefon. Esențial în bucătărie și camera centralei.", "benefits": ["Protecție la gaz și CO", "Alertă pe telefon + sirenă locală", "Poate comanda electrovalva de gaz (modele compatibile)"], "needs": "Priză în bucătărie/camera centralei și Wi-Fi; amplasarea se face după tipul de gaz.", "includes": "Amplasare conform recomandărilor, configurare alerte și testare.", "catLabel": "Siguranță"}, {"id": "bec-smart", "cat": "iluminat", "name": "Bec smart (alb + culoare)", "icon": "💡", "img": "iluminat", "device": 60, "labor": 25, "total": 85, "short": "Lumină reglabilă din telefon: intensitate, alb cald/rece și culori.", "desc": "Becul smart se înfiletează ca unul obișnuit și se controlează din aplicație sau vocal: intensitate, temperatură de culoare, culori pentru atmosferă, programări și simulare de prezență.", "benefits": ["Scene de seară și film", "Programări dimineața/seara", "Control vocal"], "needs": "Dulie E27/E14 compatibilă și Wi-Fi; întrerupătorul rămâne pornit.", "includes": "Montaj, configurare aplicație, scene și control vocal dacă ai asistent.", "catLabel": "Iluminat"}, {"id": "banda-led", "cat": "iluminat", "name": "Bandă LED smart", "icon": "🌈", "img": "iluminat", "device": 150, "labor": 80, "total": 230, "short": "Lumină ambientală sub mobilier, în spatele TV-ului sau pe tavan.", "desc": "Banda LED smart aduce lumină ambientală colorată, controlată din telefon: culori, efecte, sincronizare cu muzica la unele modele și programări. Transformă livingul sau dormitorul în câteva minute.", "benefits": ["Atmosferă de cinema acasă", "Lumină de noapte discretă", "Efecte și culori din aplicație"], "needs": "Priză în apropiere și suprafață curată pentru lipire; lungimea se stabilește la consultație.", "includes": "Montaj discret, tăiere la măsură, configurare scene și efecte.", "catLabel": "Iluminat"}, {"id": "intrerupator-smart", "cat": "iluminat", "name": "Întrerupător smart (tactil)", "icon": "👆", "img": "iluminat", "device": 130, "labor": 70, "total": 200, "short": "Controlezi lumina existentă din telefon, fără să schimbi becurile.", "desc": "Întrerupătorul smart înlocuiește întrerupătorul clasic, arată modern (sticlă tactilă) și adaugă control din telefon, programări și scenarii. Merge cu becurile LED obișnuite, pe 1–3 circuite.", "benefits": ["Păstrezi becurile actuale", "Programări și simulare prezență", "Aspect modern, tactil"], "needs": "Doză standard în perete; verificăm dacă ai fir de nul — există modele și fără nul.", "includes": "Demontare vechi, montaj, configurare circuite și scenarii.", "catLabel": "Iluminat"}, {"id": "dimmer-smart", "cat": "iluminat", "name": "Dimmer smart (variator lumină)", "icon": "🔅", "img": "iluminat", "device": 160, "labor": 70, "total": 230, "short": "Reglezi intensitatea luminii din telefon, vocal sau de la perete.", "desc": "Dimmerul smart variază lin intensitatea becurilor dimabile: lumină puternică ziua, caldă și slabă seara. Cu programări, trezirea se face cu lumină crescândă, ca răsăritul.", "benefits": ["Atmosferă reglabilă fin", "Trezire cu lumină treptată", "Control vocal și din aplicație"], "needs": "Becuri LED dimabile și doză standard; verificăm compatibilitatea la consultație.", "includes": "Montaj, calibrare nivel minim, configurare scene și programări.", "catLabel": "Iluminat"}, {"id": "priza-smart", "cat": "prize", "name": "Priză smart cu măsurare consum", "icon": "🔌", "img": "usi-miscare", "device": 45, "labor": 35, "total": 80, "short": "Pornești/oprești orice aparat din telefon și vezi cât consumă.", "desc": "Priza smart se bagă în priza existentă și controlează aparatul conectat: cafetieră, boiler, aer condiționat, lumini de sărbători. Măsoară consumul și poate opri automat aparatele uitate pornite.", "benefits": ["Control și programări pentru orice aparat", "Vezi consumul real, în kWh", "Oprire automată la consum anormal"], "needs": "Priză Schuko obișnuită și Wi-Fi; respectă puterea maximă a modelului.", "includes": "Configurare aplicație, programări, alerte de consum și instruire.", "catLabel": "Prize & control"}, {"id": "releu-smart", "cat": "prize", "name": "Releu smart (modul ascuns)", "icon": "⚙️", "img": "usi-miscare", "device": 110, "labor": 70, "total": 180, "short": "Face smart circuite existente: lumini, boiler, poartă, fără schimbări vizibile.", "desc": "Releul smart se montează ascuns în doză sau tablou și comandă circuite existente din telefon: iluminat, boiler, pompă, poartă. Păstrezi întrerupătoarele clasice și adaugi inteligența în spate.", "benefits": ["Invizibil, fără modificări estetice", "Control circuite mari din telefon", "Scenarii și programări"], "needs": "Spațiu în doză/tablou și acces la circuit; verificăm instalația la consultație.", "includes": "Montaj în doză/tablou, configurare, scenarii și testare.", "catLabel": "Prize & control"}, {"id": "hub-zigbee", "cat": "prize", "name": "Hub / bridge Zigbee", "icon": "📡", "img": "alexa", "device": 200, "labor": 60, "total": 260, "short": "Creierul casei smart: leagă senzorii și dispozitivele Zigbee, stabil și rapid.", "desc": "Hub-ul Zigbee conectează senzori, capete termostatice, becuri și întrerupătoare Zigbee într-o rețea stabilă, cu consum mic de baterie pentru senzori și răspuns instant, chiar și cu internetul picat pentru scenarii locale.", "benefits": ["Rețea stabilă pentru mulți senzori", "Baterii care țin 1–2 ani la senzori", "Scenarii locale, fără cloud"], "needs": "Priză și cablu de rețea sau Wi-Fi, lângă router de preferință.", "includes": "Instalare, adăugare dispozitive, scenarii și instruire.", "catLabel": "Prize & control"}, {"id": "incuietoare-smart", "cat": "acces", "name": "Încuietoare smart ușă", "icon": "🔐", "img": "poarta", "device": 750, "labor": 200, "total": 950, "short": "Deschizi ușa cu telefonul, cod, amprentă sau card — fără chei.", "desc": "Încuietoarea smart înlocuiește sau completează butucul existent și permite acces cu amprentă, cod PIN, card sau aplicație. Dai coduri temporare oaspeților și vezi istoricul intrărilor. Ideală pentru cazări.", "benefits": ["Fără chei, coduri temporare pentru oaspeți", "Istoric intrări în aplicație", "Alertă la ușă rămasă deschisă"], "needs": "Ușă compatibilă cu modelul ales (verificăm grosimea și broasca la consultație).", "includes": "Montaj, calibrare, configurare utilizatori/coduri și instruire.", "catLabel": "Acces & automatizări"}, {"id": "automatizare-poarta", "cat": "acces", "name": "Automatizare poartă", "icon": "🚗", "img": "poarta", "device": 1450, "labor": 350, "total": 1800, "short": "Deschizi poarta din telefon sau telecomandă, fără să cobori din mașină.", "desc": "Automatizarea de poartă (batantă sau culisantă) adaugă motor, telecomenzi și control din telefon. Poți deschide pentru familie, curier sau oaspeți de oriunde și primi alertă dacă poarta rămâne deschisă.", "benefits": ["Acces din mașină, pe ploaie sau ger", "Control din telefon de oriunde", "Siguranță: fotocelule anti-strivire"], "needs": "Poartă în stare bună mecanic și alimentare electrică la poartă; verificăm la consultație.", "includes": "Montaj motor și accesorii, reglaje, telecomenzi, aplicație și instruire.", "catLabel": "Acces & automatizări"}, {"id": "automatizare-garaj", "cat": "acces", "name": "Automatizare ușă garaj", "icon": "🏡", "img": "poarta", "device": 900, "labor": 300, "total": 1200, "short": "Ușa de garaj se deschide din telefon, cu alertă dacă rămâne deschisă.", "desc": "Motorul de garaj cu control smart deschide ușa secțională din telefon sau telecomandă, te anunță dacă ai uitat-o deschisă și o poți închide de oriunde. Scenarii: lumină aprinsă automat la sosire.", "benefits": ["Nu mai cobori din mașină", "Alertă ușă uitată deschisă", "Scenarii la sosire/plecare"], "needs": "Ușă de garaj secțională/basculantă compatibilă și priză în garaj.", "includes": "Montaj motor, reglaj curse, telecomenzi, aplicație și testare siguranță.", "catLabel": "Acces & automatizări"}, {"id": "jaluzele-smart", "cat": "acces", "name": "Jaluzele / rulouri smart", "icon": "🪟", "img": "iluminat", "device": 600, "labor": 180, "total": 780, "short": "Rulourile se ridică dimineața și se lasă seara, singure sau din telefon.", "desc": "Motorul smart pentru rulouri/jaluzele aduce trezire cu lumină naturală, protecție solară automată vara și intimitate seara, pe program sau vocal. Se poate monta pe rulouri existente, după verificare.", "benefits": ["Trezire naturală, cu lumină", "Protecție de soare și căldură", "Programări pe ore și anotimp"], "needs": "Rulou/jaluzea compatibilă cu motorul sau rulou nou; alimentare sau baterie reîncărcabilă.", "includes": "Montaj motor, calibrare curse, programări și control vocal dacă ai asistent.", "catLabel": "Acces & automatizări"}, {"id": "aspirator-robot", "cat": "casa", "name": "Aspirator robot smart", "icon": "🤖", "img": "robot", "device": 1200, "labor": 80, "total": 1280, "short": "Aspiră și spală singur, pe program, cu hartă a casei în aplicație.", "desc": "Aspiratorul robot cartografiază casa, aspiră pe camere și program, evită obstacolele și se întoarce singur la stație. Îl pornești din telefon când pleci și găsești casa curată la întoarcere.", "benefits": ["Curățenie automată zilnică", "Hartă și zone interzise în aplicație", "Ideal cu animale de companie"], "needs": "Wi-Fi acasă și spațiu pentru stația de încărcare; praguri joase între camere ajută.", "includes": "Configurare hartă, zone, programări și instruire completă.", "catLabel": "Casă & confort"}, {"id": "purificator-aer", "cat": "casa", "name": "Purificator de aer smart", "icon": "🌬️", "img": "robot", "device": 700, "labor": 60, "total": 760, "short": "Aer curat automat: pornește singur când calitatea aerului scade.", "desc": "Purificatorul smart măsoară praful fin (PM2.5) și ajustează automat viteza, cu control din telefon și program de noapte silențios. Ajută la alergii, praf și mirosuri.", "benefits": ["Aer mai curat, mai ales la alergii", "Mod automat după senzori", "Control și istoric în aplicație"], "needs": "Priză și spațiu de circulație a aerului; filtrele se schimbă periodic.", "includes": "Amplasare, configurare aplicație, moduri auto/noapte și instruire.", "catLabel": "Casă & confort"}, {"id": "control-vocal", "cat": "casa", "name": "Control vocal (Alexa / Google)", "icon": "🎙️", "img": "alexa", "device": 250, "labor": 60, "total": 310, "short": "„Aprinde lumina”, „Pune 22 de grade” — casa răspunde vocal.", "desc": "Boxa smart cu asistent vocal (Amazon Alexa sau Google Assistant) comandă luminile, termostatul, prizele și scenariile casei, plus muzică, memento-uri și întrebări generale. Configurăm rutinele în română/engleză, după asistent.", "benefits": ["Control fără telefon, cu mâinile ocupate", "Rutine: dimineață, seară, plecare", "Muzică și informații la comandă"], "needs": "Wi-Fi acasă și cont Amazon/Google; dispozitivele comandate trebuie să fie compatibile.", "includes": "Configurare cont, legare dispozitive, rutine vocale și instruire.", "catLabel": "Casă & confort"}, {"id": "senzor-aer", "cat": "casa", "name": "Senzor calitate aer (CO₂, VOC)", "icon": "🍃", "img": "alexa", "device": 250, "labor": 50, "total": 300, "short": "Măsoară CO₂, compuși volatili, temperatură și umiditate, cu alerte.", "desc": "Senzorul de calitate a aerului arată când trebuie aerisit (CO₂ ridicat = somnolență și dureri de cap) și poate porni automat purificatorul sau ventilația. Util în dormitor, birou și camere de copii.", "benefits": ["Alertă când trebuie aerisit", "Somn și concentrare mai bune", "Pornește automat purificatorul"], "needs": "Priză sau baterie, după model; Wi-Fi sau hub compatibil.", "includes": "Amplasare, configurare alerte, scenarii cu purificator/ventilație.", "catLabel": "Casă & confort"}];
  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });
  var cart = {}; // id -> {qty, own}

  function fmt(n) { return n.toLocaleString("ro-RO") + " RON"; }
  function lineSum(p, item) { return (item.own ? p.labor : p.total) * item.qty; }
  function cartTotals() {
    var dev = 0, lab = 0, count = 0;
    Object.keys(cart).forEach(function (id) {
      var p = byId[id], it = cart[id];
      if (!it.own) dev += p.device * it.qty;
      lab += p.labor * it.qty;
      count += it.qty;
    });
    return { device: dev, labor: lab, total: dev + lab, count: count };
  }

  function renderCart() {
    var lines = document.getElementById("cart-lines");
    var empty = document.getElementById("cart-empty");
    var summary = document.getElementById("cart-summary");
    var fab = document.getElementById("cart-fab");
    if (!lines) return;
    var ids = Object.keys(cart);
    lines.innerHTML = "";
    ids.forEach(function (id) {
      var p = byId[id], it = cart[id];
      var row = document.createElement("div");
      row.className = "cart-line";
      row.innerHTML =
        '<div class="cart-line-main"><strong></strong><small></small></div>' +
        '<div class="qty"><button data-dec aria-label="Scade cantitatea">−</button><span></span><button data-inc aria-label="Crește cantitatea">+</button></div>' +
        '<label class="own-toggle"><input type="checkbox" data-own> Am deja dispozitivul — doar instalare</label>' +
        '<span class="cart-line-sum"></span>' +
        '<button class="cart-remove" data-remove>Șterge</button>';
      row.querySelector("strong").textContent = p.icon + " " + p.name;
      row.querySelector("small").textContent = it.own
        ? "Doar instalare: manoperă " + fmt(p.labor) + " / buc."
        : "Dispozitiv ~" + fmt(p.device) + " + manoperă " + fmt(p.labor) + " / buc.";
      row.querySelector(".qty span").textContent = it.qty;
      row.querySelector("[data-own]").checked = it.own;
      row.querySelector(".cart-line-sum").textContent = (it.own ? "" : "~") + fmt(lineSum(p, it));
      row.querySelector("[data-inc]").addEventListener("click", function () { it.qty = Math.min(99, it.qty + 1); renderCart(); });
      row.querySelector("[data-dec]").addEventListener("click", function () {
        it.qty -= 1; if (it.qty <= 0) delete cart[id]; renderCart();
      });
      row.querySelector("[data-own]").addEventListener("change", function (e) { it.own = e.target.checked; renderCart(); });
      row.querySelector("[data-remove]").addEventListener("click", function () { delete cart[id]; renderCart(); });
      lines.appendChild(row);
    });
    var t = cartTotals();
    empty.hidden = ids.length > 0;
    summary.hidden = ids.length === 0;
    document.getElementById("sum-device").textContent = "~" + fmt(t.device);
    document.getElementById("sum-labor").textContent = fmt(t.labor);
    document.getElementById("sum-total").textContent = "~" + fmt(t.total);
    fab.hidden = ids.length === 0;
    document.getElementById("cart-fab-count").textContent = t.count + (t.count === 1 ? " produs" : " produse");
    document.getElementById("cart-fab-total").textContent = "~" + fmt(t.total);
  }

  function addToCart(id, qty, own) {
    if (!cart[id]) cart[id] = { qty: 0, own: !!own };
    cart[id].qty = Math.min(99, cart[id].qty + (qty || 1));
    if (own) cart[id].own = true;
    renderCart();
  }

  function buildWhatsAppMessage() {
    var linii = ["Bună ziua! Am ales de pe site următoarele dispozitive smart:", ""];
    Object.keys(cart).forEach(function (id) {
      var p = byId[id], it = cart[id];
      linii.push("• " + p.name + " × " + it.qty + (it.own
        ? " — DOAR MONTAJ/INSTALARE (am deja dispozitivul; manoperă " + fmt(p.labor) + "/buc.)"
        : " — DISPOZITIV + MONTAJ (dispozitiv ~" + fmt(p.device) + " + manoperă " + fmt(p.labor) + "/buc.)")
        + " = " + (it.own ? "" : "~") + fmt(lineSum(p, it)));
    });
    var t = cartTotals();
    linii.push("", "Total estimativ: ~" + fmt(t.total) + " (dispozitive ~" + fmt(t.device) + " + manoperă " + fmt(t.labor) + ")");
    linii.push("Știu că prețul e mediu orientativ și oferta finală se confirmă înainte de instalare.");
    var numeEl = document.getElementById("cart-name");
    var locEl = document.getElementById("cart-city");
    var nume = numeEl ? numeEl.value.trim() : "";
    var loc = locEl ? locEl.value.trim() : "";
    if (nume) linii.push("Nume: " + nume);
    if (loc) linii.push("Localitate: " + loc);
    return linii.join("\n");
  }

  var sendBtn = document.getElementById("cart-send");
  if (sendBtn) sendBtn.addEventListener("click", function () {
    if (!Object.keys(cart).length) return;
    window.open("https://wa.me/40775602083?text=" + encodeURIComponent(buildWhatsAppMessage()), "_blank", "noopener");
  });
  var fabBtn = document.getElementById("cart-fab");
  if (fabBtn) fabBtn.addEventListener("click", function () {
    document.getElementById("lista-mea").scrollIntoView({ behavior: "smooth" });
  });

  // Filtre categorii
  var chips = document.querySelectorAll("#catalog-chips .chip");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      var f = chip.getAttribute("data-filter");
      document.querySelectorAll("#catalog-grid .prod").forEach(function (card) {
        card.hidden = !(f === "all" || card.getAttribute("data-cat") === f);
      });
    });
  });

  // Modal detalii produs
  var modal = document.getElementById("prod-modal");
  var modalId = null, modalQty = 1;
  function openModal(id) {
    var p = byId[id]; if (!p || !modal) return;
    modalId = id; modalQty = 1;
    var img = document.getElementById("modal-img");
    img.setAttribute("data-img", p.img);
    img.src = (window.__IMG__ && window.__IMG__[p.img]) || ("assets/img/" + p.img + ".webp");
    img.alt = p.name;
    document.getElementById("modal-cat").textContent = p.icon + " " + p.catLabel;
    document.getElementById("modal-title").textContent = p.name;
    document.getElementById("modal-desc").textContent = p.desc;
    document.getElementById("modal-benefits").innerHTML = p.benefits.map(function (b) {
      var li = document.createElement("li"); li.textContent = b; return li.outerHTML;
    }).join("");
    document.getElementById("modal-needs").textContent = p.needs;
    document.getElementById("modal-includes").textContent = p.includes;
    document.getElementById("modal-price").innerHTML =
      "<span>Dispozitiv (preț mediu orientativ) <strong>~" + fmt(p.device) + "</strong></span>" +
      "<span>Manoperă instalare + configurare <strong>" + fmt(p.labor) + "</strong></span>" +
      '<span class="prod-total">Total orientativ <strong>~' + fmt(p.total) + "</strong></span>";
    document.getElementById("modal-own").checked = false;
    document.getElementById("modal-qty").textContent = modalQty;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() { if (modal) modal.hidden = true; document.body.style.overflow = ""; }
  if (modal) {
    modal.querySelectorAll("[data-close]").forEach(function (el) { el.addEventListener("click", closeModal); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
    document.getElementById("modal-plus").addEventListener("click", function () {
      modalQty = Math.min(99, modalQty + 1); document.getElementById("modal-qty").textContent = modalQty;
    });
    document.getElementById("modal-minus").addEventListener("click", function () {
      modalQty = Math.max(1, modalQty - 1); document.getElementById("modal-qty").textContent = modalQty;
    });
    document.getElementById("modal-add").addEventListener("click", function () {
      addToCart(modalId, modalQty, document.getElementById("modal-own").checked);
      closeModal();
      document.getElementById("lista-mea").scrollIntoView({ behavior: "smooth" });
    });
  }

  document.querySelectorAll("[data-detail]").forEach(function (el) {
    el.addEventListener("click", function () { openModal(el.getAttribute("data-detail")); });
  });
  document.querySelectorAll("[data-add]").forEach(function (el) {
    el.addEventListener("click", function () {
      addToCart(el.getAttribute("data-add"), 1, false);
      var old = el.textContent; el.textContent = "✓ Adăugat";
      setTimeout(function () { el.textContent = old; }, 1200);
    });
  });
  renderCart();
})();
