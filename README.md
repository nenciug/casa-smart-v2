# Casa Smart Brașov — site nou (v2)

Site static profesional, HTML/CSS/JS vanilla, fără framework și fără costuri de platformă.
Construit local pentru aprobarea lui Gabriel. **Nu este încă publicat** — după aprobare se încarcă
pe repo-ul original `casa-smart`, păstrând același link.

## Fișiere
- `index.html` — pagina principală completă (hero, servicii, scenarii, pachete, cum lucrăm,
  zonă acoperită, întrebări frecvente, contact cu formular WhatsApp)
- `assets/css/style.css` — design dark navy + accent cald (amber), responsive
- `assets/js/main.js` — meniu mobil, animații la scroll, formular → WhatsApp precompletat
- `assets/img/` — imagini optimizate WebP (decupate din imaginile existente, fără prețuri pe ele)
- `previzualizare.html` — fișier autonom (467 KB) cu tot inclus, pentru previzualizare pe telefon

## Reguli respectate
- Fără prețuri afișate — peste tot „Cere ofertă personalizată" (decizia lui Gabriel, 27 dec 2026)
- Fără recenzii, clienți, certificări sau cifre inventate
- Telefon/WhatsApp: 0775 602 083 · Zonă: Brașov, Sânpetru, Cristian, Râșnov, Codlea, Ghimbav,
  Hărman, Prejmer, Săcele, Bran, Moieciu
- SEO local: title/meta/OG + schema.org LocalBusiness (doar zonă de servicii, fără adresă de domiciliu)

## Previzualizare locală
Deschide `previzualizare.html` direct în browser (telefon sau calculator) — nu are nevoie de server.
Sau, pentru varianta de producție: `python3 -m http.server` în acest folder, apoi http://localhost:8000

## După aprobarea designului (rămâne de făcut)
1. Repo nou `casa-smart-v2` pe GitHub (în paralel, cum a cerut Gabriel)
2. La aprobarea finală: încărcare pe repo-ul original `casa-smart`, același link
3. Finisaje SEO: sitemap.xml, robots.txt, canonical cu domeniul real, verificare OG pe domeniul live
4. Opțional: pagini separate pe servicii, galerie lucrări reale, recenzii reale (doar cu acordul clienților)

## Catalog extins (27 dec 2026, cererea lui Gabriel)
- 66 dispozitive/servicii în tab-ul „Toate dispozitivele smart”, pe 7 categorii.
- Pe site apare UN SINGUR preț orientativ per produs (dispozitiv la preț mediu eMag verificat 27 dec 2026 + montaj/configurare incluse). Defalcarea dispozitiv/manoperă NU apare pe site, în modal sau în mesajul WhatsApp.
- „Doar montaj” rămâne pentru clienții care au deja dispozitivul, cu prețul de montaj ca preț unic al serviciului.
- Banner: „Nu găsești dispozitivul în listă? Instalăm și configurăm orice dispozitiv smart”.
- Excepții preț dispozitiv estimat, neverificat pe eMag: UPS casnic, automatizare piscină rezidențială.

## Site multi-pagină (27 dec 2026, cererea lui Gabriel)
- `index.html` Acasă · `dispozitive.html` catalog 66 + configurator · `servicii.html` ·
  `cum-lucram.html` · `intrebari.html` · `contact.html`
- Meniu comun cu tab-uri, footer comun, butoane fixe Sună/WhatsApp pe mobil.
- Lista selectată persistă între pagini (localStorage `casaSmartCart`); butonul flotant
  „Lista mea” apare pe toate paginile și duce la configurator.
- SEO per pagină (title/meta proprii, termeni locali Brașov), `sitemap.xml` + `robots.txt`
  cu domeniul de completat la publicare; canonical comentat în fiecare pagină.
- `previzualizare.html` (1,3 MB): un singur fișier autonom cu navigare între cele 6 pagini,
  pentru test pe telefon fără server. În producție paginile sunt fișiere separate reale.
