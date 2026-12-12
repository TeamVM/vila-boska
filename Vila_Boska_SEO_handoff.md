# Vila Boška -- SEO i tehnički SEO handoff

**Datum izveštaja:** 20. novembar 2026.\
**Sajt:** https://www.vilaboska.com\
**Repozitorijum:** https://github.com/TeamVM/vila-boska\
**Glavna grana:** `main`

Ovaj dokument je kontekst za nastavak rada u novom ChatGPT razgovoru.
Sadrži dosadašnje SEO radove, poslednju ispravku routinga i favicon-a,
rezultate provera i tačno definisane sledeće korake.

------------------------------------------------------------------------

## 1. Trenutno stanje -- najvažnije

Poslednje izmene su uspešno commitovane i pushovane na `origin/main`.

-   **Commit:** `b22a3c6c92b0e4ed4db7f8a80ab27e5f9df98be5`
-   **Commit poruka:** `Fix favicon and invalid locale routing`
-   **Izmenjeni/dodati fajlovi u commitu:**
    -   `layout.tsx` -- izmena locale routinga / 404 ponašanja (tačna
        putanja fajla je u repozitorijumu; proveriti je po potrebi).
    -   `favicon.ico` -- dodat validan favicon u Next.js App Router
        `app/` root konvenciji.
-   `.vs/` direktorijum nije dodat u commit; ostao je untracked i
    netaknut.
-   Lokalni `main` odgovara `origin/main`.
-   Nema staged ili preostalih tracked izmena.
-   Nije izvršen ručni Vercel deployment.

**Važno:** Push na `main` može automatski pokrenuti Vercel deployment
ako je takva integracija podešena. To još nije potvrđeno. Produkcioni
sajt nije ponovo testiran nakon ovog commita. Nemoj tvrditi da je
ispravka aktivna na produkciji dok se deployment ne potvrdi i live
testovi ne prođu.

------------------------------------------------------------------------

## 2. Početno stanje i domen

Sajt je bio funkcionalan i deployovan na:

-   https://www.vilaboska.com

Prethodni SEO plan je revidiran nakon što su rešeni: - Vercel
deployment; - domen; - SSL; - produkcioni pristup sajtu.

Stari SEO origin `.rs` zamenjen je preferiranim `.com` domenom:

-   Staro: `vilaboskapalic.rs`
-   Novo: `https://www.vilaboska.com`

------------------------------------------------------------------------

## 3. Ranije implementirani SEO radovi

### 3.1 Canonical, hreflang i metadata

Implementirano je: - canonical URL; - hreflang; - page-specific
metadata; - server-side HTML `lang`; - lokalizovani SEO podaci za četiri
podržana jezika: - `sr` - `en` - `hu` - `ru`

### 3.2 Redirecti

Implementirani su redirecti sa alternativnih URL putanja na odgovarajuće
lokalizovane putanje.

Primeri: - `/sr/accommodation` → `/sr/smestaj` - `/hu/accommodation` →
`/hu/szallas`

Redirecti su ranije validirani kao HTTP 308, uz očuvanje query string
parametara.

### 3.3 robots.txt i sitemap.xml

Produkcioni robots.txt koristi:

`https://www.vilaboska.com/sitemap.xml`

Sitemap sadrži ukupno 12 URL-ova: - početne stranice za `sr`, `en`,
`hu`, `ru`; - stranice smeštaja; - stranice galerije.

Sitemap koristi isključivo `.com` host.

### 3.4 Ranija validacija

Pre poslednje routing/favicon ispravke uspešno su provereni: -
`npm run build`; - sitemap; - robots.txt; - canonical; - hreflang; -
redirecti; - HTML lang.

SEO izmene su ranije bile commitovane, pushovane i deployovane na
Vercel.

------------------------------------------------------------------------

## 4. Poslednji problem: favicon HTTP 500 i neispravni 404 odgovori

Tokom istrage primećeno je: - `/favicon.ico` vraća HTTP 500; -
nepostojeće putanje kao `/missing-path` i `/favicon.png` takođe vraćaju
HTTP 500; - problem nije bio samo nedostajući favicon, mobilni meni ili
navbar.

Istraga je ukazala na problem u Next.js dinamičkoj `[locale]` routing
strukturi: nepoznate jednosegmentne putanje mogle su da završe u locale
ruti, a nevažeće locale vrednosti da izazovu runtime grešku tokom
not-found obrade.

### 4.1 Implementirana ispravka

Copilot je: - u `layout.tsx` dodao `dynamicParams = false`; - time
ograničio dinamičke locale segmente na generisane/podržane vrednosti,
tako da nevažeće putanje završe kao 404 pre izvršavanja locale
layout-a; - dodao `favicon.ico` kao validan Next.js App Router favicon
asset.

Review je potvrdio da: - podržani locale-i ostaju tačno `sr`, `en`,
`hu`, `ru`; - postojeći locale guard, metadata i HTML `lang`
renderovanje nisu uklonjeni; - favicon je validan, nije prazan
placeholder; - favicon je 32×32 ICO koji sadrži validne PNG image
podatke; - nema konfliktnih favicon deklaracija.

### 4.2 Validacija nakon implementacije

Copilot je prijavio sledeće rezultate na lokalnom production buildu:

  Provera                                  Rezultat
  ---------------------------------------- --------------------------------------
  `npm run build`                          Passed
  Svih 12 sitemap URL-ova                  HTTP 200
  Canonical na sitemap stranicama          Provereno
  Hreflang                                 Četiri linka po stranici, provereno
  Lokalizovani HTML lang                   Provereno
  Svih 16 alias redirecta                  HTTP 308
  Očuvanje query string parametara         Provereno
  `/missing-path`                          HTTP 404
  `/favicon.png`                           HTTP 404
  `/zz`                                    HTTP 404
  `/fr`                                    HTTP 404
  `/not-a-locale`                          HTTP 404
  Testirane nevažeće putanje -- HTTP 500   Nijedna
  `/favicon.ico`                           HTTP 200, `image/x-icon`
  Browser favicon load                     Uspešno, bez favicon console grešaka
  `robots.txt`                             HTTP 200
  `sitemap.xml`                            HTTP 200
  `/` redirect na `/sr`                    HTTP 307
  `git diff --check`                       Passed

Napomena: finalni code review je ponovio HTTP provere nad postojećim
lokalnim production buildom, ali nije ponovo pokrenuo `npm run build`.
Build je prethodno uspešno prošao nakon implementacije.

### 4.3 Finalni code review

Copilot je izvršio review bez menjanja fajlova i zaključio:

**READY FOR DEPLOYMENT**

Pregledani su: - `layout.tsx`; - `favicon.ico`; - `routing.ts`; -
`locale-paths.ts`; - `next.config.ts`; - `seo-metadata.ts`; -
`robots.ts`; - `sitemap.ts`; - root i localized page fajlovi.

Nisu identifikovani defekti ili regresije.

------------------------------------------------------------------------

## 5. Git commit i push

Nakon odobrenog review-a izvršen je commit i push.

-   **Commit:** `b22a3c6c92b0e4ed4db7f8a80ab27e5f9df98be5`
-   **Branch:** `main`
-   **Remote:** `origin/main`
-   **Commit message:** `Fix favicon and invalid locale routing`
-   **Fajlovi u commitu:** `layout.tsx`, `favicon.ico`
-   **Push:** uspešan
-   **Lokalni HEAD = origin/main:** potvrđeno
-   **Staged izmene nakon push-a:** nema
-   **Tracked izmene nakon push-a:** nema
-   **`.vs/`**: ostao untracked, nije dodat u commit i nije menjan.

Copilot je izričito naveo da nije izvršio ručni Vercel deployment.
Automatski deployment možda je pokrenut push-om, u zavisnosti od Vercel
konfiguracije.

------------------------------------------------------------------------

## 6. Šta još NIJE završeno

### 6.1 Deployment i live produkciona validacija

Ovo je neposredni sledeći zadatak.

Potrebno je: 1. Otvoriti Vercel projekat i proveriti da li je push na
`main` pokrenuo automatski deployment. 2. Ako postoji deployment,
proveriti da li je uspešan i da li odgovara commitu
`b22a3c6c92b0e4ed4db7f8a80ab27e5f9df98be5`. 3. Ako nije automatski
pokrenut, pokrenuti deployment kroz uobičajeni Vercel workflow. 4. Nakon
uspešnog deploymenta testirati produkcioni sajt, ne samo lokalni build.

### 6.2 Obavezne produkcione provere

Na `https://www.vilaboska.com` proveriti:

  URL / funkcionalnost      Očekivani rezultat
  ------------------------- -------------------------------------------
  `/favicon.ico`            HTTP 200, `image/x-icon`
  `/missing-path`           HTTP 404
  `/favicon.png`            HTTP 404
  `/zz`                     HTTP 404
  `/fr`                     HTTP 404
  `/not-a-locale`           HTTP 404
  `/sr`                     HTTP 200
  `/en`                     HTTP 200
  `/hu`                     HTTP 200
  `/ru`                     HTTP 200
  Svih 12 sitemap URL-ova   HTTP 200
  Svih 16 alias redirecta   HTTP 308 i očuvani query string parametri
  `/`                       HTTP 307 ka `/sr`
  `/robots.txt`             HTTP 200
  `/sitemap.xml`            HTTP 200

Dodatno: - proveriti favicon u browseru i konzoli; - proveriti
canonical, hreflang i `html lang` na produkciji; - potvrditi da
robots.txt referencira `.com` sitemap; - potvrditi da sitemap sadrži
samo očekivane `.com` URL-ove.

Tek kada ove provere prođu, može se reći da je ispravka potvrđena i na
produkciji.

------------------------------------------------------------------------

## 7. Google servisi -- naredna SEO faza

Ovi zadaci nisu urađeni i ostaju u planu:

### P1 -- Google Search Console

-   dodati Domain property za `vilaboska.com`;
-   verifikovati domen putem DNS TXT zapisa;
-   submitovati `https://www.vilaboska.com/sitemap.xml`;
-   uraditi URL Inspection za najvažnije URL-ove;
-   pratiti indeksaciju i eventualne probleme.

### P1 -- Google Analytics 4

-   postaviti GA4;
-   proveriti da li se podaci prikupljaju;
-   definisati događaje za poslovno važne akcije, npr. klik na telefon,
    email, WhatsApp i slanje kontakt forme, ako te funkcionalnosti
    postoje.

Search Console i Analytics imaju različite uloge: - Search Console prati
Google Search vidljivost, impresije, klikove i indeksaciju. - Analytics
prati ponašanje posetilaca na sajtu.

### P1 -- Google Business Profile

-   proveriti da li profil već postoji;
-   proveriti verifikaciju, naziv, adresu, kategoriju, telefon i sajt;
-   proveriti fotografije i recenzije;
-   uskladiti poslovne podatke sa sajtom.

### P2 -- sadržaj i lokalni SEO

-   unapređenje sadržaja stranica;
-   lokalne SEO informacije;
-   kvalitet i potpunost stranica smeštajnih jedinica;
-   provera poslovnih činjenica, adrese i udaljenosti od jezera;
-   eventualni structured data / Schema.org review.

### P3 -- dodatni jezici

-   Turkish;
-   German.

Prethodna odluka je da se Turkish i German ne dodaju pre nego što se
završe tehnički SEO, Search Console i analiza stvarnih
podataka/potražnje.

------------------------------------------------------------------------

## 8. Preporučeni redosled rada odavde

1.  **Proveriti Vercel deployment** pokrenut commitom
    `b22a3c6c92b0e4ed4db7f8a80ab27e5f9df98be5`.
2.  Ako deployment nije pokrenut, deployovati `main`.
3.  **Izvršiti sve produkcione HTTP i SEO provere** iz odeljka 6.2.
4.  Ako sve prođe, zatvoriti favicon/404 incident.
5.  Podesiti Google Search Console.
6.  Podesiti Google Analytics 4 i conversion/event tracking.
7.  Proveriti i optimizovati Google Business Profile.
8.  Pratiti rezultate pre dodavanja novih jezika ili većih sadržajnih
    proširenja.

Ne raditi dodatne nepovezane refaktore ili SEO izmene tokom deployment
provere.

------------------------------------------------------------------------

## 9. Uputstvo za nastavak u novom ChatGPT razgovoru

U novi razgovor priložiti ovaj dokument i reći:

„Nastavljamo SEO rad na sajtu Vila Boška. Pročitaj priloženi handoff
dokument i koristi ga kao kontekst. Poslednji commit
`b22a3c6c92b0e4ed4db7f8a80ab27e5f9df98be5` je uspešno pushovan na
`origin/main`. Sledeći korak je da proverimo Vercel deployment i zatim
uradimo produkcionu validaciju favicon-a, 404 ruta, svih 12 sitemap
URL-ova, redirecta i SEO signala. Produkciona validacija nakon ovog
commita još nije potvrđena. Nemoj predlagati nove SEO izmene dok ne
zatvorimo deployment i live proveru."

------------------------------------------------------------------------

## 10. Ključni zaključak

SEO osnova sajta Vila Boška je već implementirana: - preferirani `.com`
domen; - canonical; - hreflang za sr/en/hu/ru; - lokalizovani
metadata; - server-side HTML lang; - robots.txt i sitemap.xml; -
lokalizovano rutiranje i alias redirecti.

Poslednja ispravka favicon-a i nevažećih ruta prošla je lokalnu
build/HTTP validaciju i finalni code review. Commit je uspešno pushovan
na `main`.

**Jedina neposredna otvorena stavka je potvrda Vercel deploymenta i
ponavljanje testova na live produkciji.** Nakon toga prelazi se na
Google Search Console, Analytics i Google Business Profile.
