# Lost Colony: izrada modova

Mod je obična JSON datoteka. Njome dodaješ predmete, oružja, građevine, recepte, istraživanja, usjeve, životinje, likove, događaje i početke igre ili mijenjaš postojeće. Programiranje nije potrebno: mod sadrži samo podatke i ne može pokretati kod.

Ovaj je dokument potpun. Možeš ga pratiti sam ili ga dati AI-ju.

- [Izrada uz pomoć AI-ja](#izrada-uz-pomoć-ai-ja)
- [Dodavanje moda u igru](#dodavanje-moda-u-igru)
- [Prvi mod, korak po korak](#prvi-mod-korak-po-korak)
- [Pravila](#pravila)
- [Odjeljci moda](#odjeljci-moda)
- [Cijeli primjer](#cijeli-primjer)
- [Popis postojećeg sadržaja](#popis-postojećeg-sadržaja)
- [Kad nešto ne radi](#kad-nešto-ne-radi)

## Izrada uz pomoć AI-ja

1. Ubaci ovu datoteku u bilo koji AI chat (Claude, ChatGPT, Gemini i drugi). Ako chat ne prima datoteke, zalijepi njezin tekst.
2. Opiši mod koji želiš. Možeš krenuti od ovoga:

   ```text
   U privitku su upute za izradu modova za igru Lost Colony.
   Napravi mod prema tim uputama: [opiši što želiš].
   Vrati cijeli mod kao jedan ispravan JSON u bloku koda.
   ```

3. Kopiraj JSON iz odgovora i dodaj ga u igru.
4. Ako igra prijavi pogrešku ili upozorenje, pošalji njezin tekst AI-ju i zatraži ispravljen cijeli mod.

Primjeri zahtjeva:

- „Dodaj pčele koje daju med, košnicu i dva jela od meda.”
- „Napravi teži početak: jedan čovjek, zima, bez oružja.”
- „Dodaj novu granu istraživanja Alkemija s četiri znanja i napitcima.”

### Upute za AI

Ako si AI koji na temelju ovog dokumenta izrađuje mod, drži se ovoga:

1. Vrati **jedan cijeli JSON objekt** u jednom bloku koda. JSON ne smije imati komentare, zareze viška ni izostavljene dijelove poput `...`.
2. Koristi samo odjeljke i polja iz ovog dokumenta. Nepoznata polja igra zanemaruje, pa ne obećavaj ponašanje koje ovdje nije opisano.
3. Nazive polja piši točno kako su navedeni, na hrvatskom i bez dijakritika (`gradevine`, `zivotinje`, `dogadaji`), bez obzira na jezik razgovora. Tekst za igrača piši na jeziku koji korisnik želi.
4. U `cijena`, `ulaz`, `izlaz`, `daje`, `istrazivanje`, `radionica` i sličnim poljima koristi samo ključeve iz [popisa](#popis-postojećeg-sadržaja) ili `kljuc` definiran u istom modu.
5. Svakom novom predmetu daj izvor: recept, usjev, životinju, plijen, nalazište, događaj ili start. Svakom oružju dodaj recept.
6. Radionici daj barem jedan recept, a istraživanju barem nešto što otključava.
7. Vrijednosti uskladi s postojećim sadržajem u tablicama i drži ih unutar raspona.
8. Ne izmišljaj `slika` podatke. Koristi `izgled` i `boja`.
9. Prije odgovora provjeri [popis za provjeru](#popis-za-provjeru).

## Dodavanje moda u igru

1. U glavnom izborniku otvori **Modovi**.
2. Odaberi jedno:
   - **Zalijepi kod**, zalijepi cijeli JSON i odaberi **Dodaj mod**
   - **Učitaj JSON datoteku** i odaberi jednu ili više datoteka `.json` ili `.txt`
3. Provjeri ima li pokraj moda natpis **Upozorenja**. Ondje piše što je igra preskočila i zašto.
4. Pokreni novu igru ili učitaj postojeću.

Prekidač uključuje i isključuje mod. **Kod** otvara njegov JSON za kopiranje i uređivanje, a ✕ ga briše.

Mod s istim `id` zamjenjuje stariju inačicu. Jedna datoteka može sadržavati i popis modova: `[ { ... }, { ... } ]`.

## Prvi mod, korak po korak

Napravit ćemo juhu koja se kuha na štednjaku.

**1. Osnovni podaci.** Svaki mod treba `id` i `naziv`.

```json
{
  "id": "juha",
  "naziv": "Topla juha",
  "verzija": "1.0",
  "autor": "Tvoje ime",
  "opis": "Jednostavna juha od povrća."
}
```

**2. Predmet.** `kljuc` je kratko ime kojim se na predmet pozivaš u ostatku moda. `hrana` 0.5 zasiti kao običan obrok.

```json
"predmeti": [
  { "kljuc": "juha", "naziv": "Juha", "genitiv": "juhe", "hrana": 0.4, "kvariSe": 4, "vrijednost": 5, "izgled": "obrok", "boja": "#f0a35e" }
]
```

**3. Recept.** Povezuje štednjak, povrće i juhu.

```json
"recepti": [
  { "kljuc": "juha", "radionica": "stednjak", "ulaz": { "povrce": 7 }, "izlaz": { "juha": 1 }, "rad": 5 }
]
```

**4. Sve zajedno.** Ovo je gotov mod koji možeš zalijepiti u igru:

```json
{
  "id": "juha",
  "naziv": "Topla juha",
  "verzija": "1.0",
  "autor": "Tvoje ime",
  "opis": "Jednostavna juha od povrća.",
  "predmeti": [
    { "kljuc": "juha", "naziv": "Juha", "genitiv": "juhe", "hrana": 0.4, "kvariSe": 4, "vrijednost": 5, "izgled": "obrok", "boja": "#f0a35e" }
  ],
  "recepti": [
    { "kljuc": "juha", "radionica": "stednjak", "ulaz": { "povrce": 7 }, "izlaz": { "juha": 1 }, "rad": 5 }
  ]
}
```

**5. Isprobaj.** U igri sagradi štednjak, pod **Upravljanje → Nalozi** povećaj zalihu juhe i pričekaj kuhara.

## Pravila

### Građa moda

| Polje | Opis |
|---|---|
| `id` | Jedinstvena oznaka: mala slova, brojke i `_`, najviše 40 znakova. Ako je nema, nastaje iz naziva. |
| `naziv` | Ime koje igrač vidi. |
| `verzija`, `autor`, `opis` | Neobavezno, vidi se u izborniku. |

Svi odjeljci su neobavezni. `postavke` su objekt `{ }`, a svi ostali odjeljci popisi `[ ]`.

### Ključevi

- Svaka nova stavka treba `kljuc`: slova, brojke i `_`. Iznimka su `pripovjedaci`, koji ključ ne trebaju, i `imena`.
- Na vlastiti sadržaj pozivaš se njegovim ključem, a na postojeći ključem iz popisa. Mod ne može koristiti sadržaj drugog moda.
- Nemoj uzimati ključ koji igra već ima za istu vrstu stavke (npr. predmet `sir` je u redu, a `mlijeko` nije). Postojeći ključ ima prednost.
- Kad objaviš mod, ne mijenjaj njegov `id` ni ključeve. Inače u spremljenim igrama nestaje stari sadržaj.

### Izmjena postojećeg sadržaja

Umjesto `kljuc` napiši `mijenja` i ključ onoga što mijenjaš. Navedi samo polja koja su drukčija:

```json
"gradevine": [
  { "mijenja": "lezaj", "cijena": { "drvo": 5 } }
]
```

Radi za predmete, oružja, građevine, recepte, istraživanja, usjeve i životinje. Kod građevina se tako ne mogu promijeniti `opis`, `kartica` ni `izdrzljivost`, a kod životinja `vrijednost` ni `hladnoca`.

### Tekst i brojevi

- Tekst može imati najviše 400 znakova. Znakovi `<`, `>`, `&`, `"`, `'` i `` ` `` se uklanjaju, a navodnici „ ” ostaju.
- Brojevi se pišu bez navodnika i s točkom: `0.5`. Vrijednost izvan raspona svodi se na najbližu dopuštenu.
- Količine su cijeli brojevi od 1 do 999.
- Da i ne pišu se kao `true` i `false`.

### Izgled

Vrijedi za predmete, oružja, građevine, usjeve i životinje.

| Polje | Opis |
|---|---|
| `izgled` | Postojeći crtež iz [popisa izgleda](#izgledi). Kod usjeva je to ključ usjeva. |
| `boja` | `"#rrggbb"`, prebojava odabrani crtež. |
| `slika` | Vlastita slika kao `"data:image/png;base64,..."` (PNG, WebP ili JPEG), najviše oko 650 KB. Najbolje 256 × 256 s prozirnom pozadinom. Životinje gledaju udesno. |

Svi uključeni modovi zajedno mogu imati oko 60 prebojenih crteža.

## Odjeljci moda

U tablicama je u zagradi raspon, a zatim uobičajena vrijednost ako polje izostaviš.

### postavke

Pravila cijele igre. Množitelji: 1 je bez promjene, 2 dvostruko, 0.5 upola.

| Polje | Opis |
|---|---|
| `glad`, `umor` | Brzina gladi i umora (0.1 do 5) |
| `brzinaRada` | Brzina svih poslova (0.1 do 20) |
| `brzinaHodanja` | (0.3 do 4) |
| `rastUsjeva` | (0.1 do 20) |
| `stetaNeprijatelja` | (0 do 5) |
| `kvarenje` | Brzina kvarenja hrane (0 do 10) |
| `hrpa` | Najviše komada na jednom polju (10 do 999), 75 |
| `nosivost` | Koliko kolonist nosi odjednom (5 do 500), 40 |
| `danMinuta` | Trajanje dana u minutama (2 do 60), 10 |

```json
"postavke": { "glad": 0.8, "brzinaRada": 1.5, "danMinuta": 15 }
```

### predmeti

| Polje | Opis |
|---|---|
| `naziv` | Npr. `"Sir"` |
| `genitiv` | Oblik uz količinu, npr. `"sira"` (12 sira) |
| `hrana` | Sitost (0 do 1). Obrok ima 0.5. |
| `kvariSe` | Dana do kvarenja (0.2 do 999). 0 ili izostavljeno znači nikad. |
| `vrijednost` | Cijena u srebrnjacima (0.1 do 9999), 2 |
| `oklop` | `{ "mjesto": "glava", "zastita": 0.5, "sporost": 0 }`. Mjesto je `glava` ili `tijelo`, zaštita 0 do 1.2, sporost 0 do 0.6. |
| `proteza` | `{ "mjesto": "ruka", "ucinak": 0.7 }`. Mjesto je `ruka`, `noga` ili `oko`, učinak 0.1 do 3. Zdrav dio tijela ima 1. |
| `nalaziste` | Skener predmet može otkriti pod zemljom: `{ "ucestalost": 1, "poPolju": 20, "poVadenju": 6, "boja": "#ffd66b" }`. Željezo ima učestalost 4. |

### oruzja

Oružje je ujedno i predmet, pa vrijede i `genitiv`, `vrijednost` te izgled. Dodaj mu recept. Kolonisti sami uzimaju bolje oružje.

| Polje | Opis |
|---|---|
| `steta` | Šteta po pogotku (1 do 300), 10 |
| `domet` | U poljima (1.6 do 30), 10. Ispod 2 je oružje za borbu izbliza. |
| `razmak` | Sekundi između napada (0.2 do 10), 2 |
| `bojaHica` | `"#rrggbb"` |
| `eksplozija` | Polumjer eksplozije (0.5 do 3). Takvo oružje igrač bira ručno. |

### gradevine

Svaka nova građevina zauzima jedno polje.

| Polje | Opis |
|---|---|
| `naziv`, `opis` | Naziv i kratko objašnjenje pri gradnji |
| `cijena` | Npr. `{ "drvo": 20, "poluge": 4 }` |
| `rad` | Trajanje gradnje (0.2 do 200), 5 |
| `kartica` | Gdje stoji u izborniku Gradi: `dom`, `rad`, `struja`, `obrana`, `farma` ili `ukras` |
| `istrazivanje` | Ključ znanja koje je otključava |
| `izdrzljivost` | (1 do 9999), 60 |
| `radionica` | `true` ako se na njoj izrađuju recepti |
| `proizvodi` | Struja koju daje (0 do 999). Vjetrenjača daje 2.7 do 9, ovisno o vjetru. |
| `trosi` | Struja koju troši (0 do 999). Građevina se mora spojiti kabelom. |
| `grije` | Toplina (0 do 2000). Ognjište ima 230. |
| `svjetlo` | `true` osvjetljava okolinu |
| `ljepota` | (−50 do 200). Cvjetnjak ima 4. |
| `ukras` | `true` računa se kao ukras sobe |
| `udobnost` | Čini je sjedalom (0.1 do 1) |
| `pod` | Čini je podom, a broj je ljepota poda (0.1 do 50) |
| `zabava`, `igraca` | Brzina zabave (0.1 do 5) i broj igrača (1 do 10). Šah ima 1.1. |

### recepti

Izrađuju se kao nalozi. Recept ima **točno jedan** izlazni predmet.

| Polje | Opis |
|---|---|
| `radionica` | Građevina na kojoj se izrađuje, tvoja ili postojeća |
| `ulaz` | Npr. `{ "mlijeko": 10, "drvo": 2 }` |
| `izlaz` | Npr. `{ "sir": 2 }` |
| `rad` | Trajanje izrade (0.5 do 300), 8 |
| `istrazivanje` | Ključ potrebnog znanja |
| `korak` | Koliko + i − mijenjaju traženu zalihu (1 do 100) |
| `vjestina` | Najmanja razina (0 do 10). Na štednjaku i u pivovari vrijedi Kuhanje, drugdje Obrt. |
| `naziv` | Neobavezno. Inače vrijedi naziv izlaznog predmeta. |

Obavezni su `radionica`, `ulaz` i `izlaz`.

### istrazivanja

| Polje | Opis |
|---|---|
| `naziv`, `opis` | Opis kratko kaže što znanje donosi |
| `bodovi` | (1 do 99999), 200 |
| `preduvjet` | Ključ jednog znanja koje mora biti istraženo prije |
| `grana` | `zivot`, `obrt`, `energija`, `oruzje` ili `obrana`. Drugi naziv, npr. `"Alkemija"`, stvara novu karticu (najviše 16 znakova). |

Bez grane znanje ide uz svoj preduvjet. Ako nema ni preduvjeta, dobiva karticu s nazivom moda.

### usjevi

| Polje | Opis |
|---|---|
| `naziv`, `opis` | |
| `daje` | Ključ predmeta koji se bere, `povrce` |
| `dana` | Dana do zrelosti (0.2 do 60), 4 |
| `urod` | Komada s jednog polja (1 do 200), 6 |
| `istrazivanje` | Ključ potrebnog znanja |
| `vjestina` | Najmanja razina uzgoja za sjetvu (0 do 10) |
| `plodnost` | Koliko ovisi o tlu (0 do 3), 1. Nula znači svejedno. |
| `izgled` | Ključ postojećeg usjeva |

### zivotinje

| Polje | Opis |
|---|---|
| `zdravlje`, `brzina` | (1 do 2000), 40 i (0.3 do 8), 2 |
| `velicina` | (0.2 do 3), 0.7 |
| `meso`, `plijen` | Meso (0 do 500), 20 i dodatni plijen, npr. `{ "koza": 8 }` |
| `uzvraca`, `steta` | `true` ako se brani i šteta po napadu (1 do 200) |
| `pitomost` | Koliko se lako pripitomi (0 do 1), 0.4 |
| `mesojed` | `true` ako ne pase |
| `obor` | `true` ako kao stoka treba obor. Nova životinja ga treba, osim ako napišeš `false`. |
| `dresura` | `true` ako može učiti naredbe |
| `daje`, `svakih` | Proizvod pitome životinje, npr. `{ "vuna": 10 }` svakih 5 dana (0.2 do 60), 3 |
| `odrasta`, `mladi` | Dana do odrasle dobi (0.5 do 60) i najviše mladih odjednom (1 do 8) |
| `tovar` | Dodatna nosivost u karavani (0 do 500) |
| `vrijednost` | Cijena kod trgovaca (1 do 9999), 40 |
| `hladnoca` | Najniža temperatura koju podnosi (−80 do 20), −20 |
| `biomi` | Gdje živi, npr. `["stepa", "savana"]`. Bez toga živi posvuda. |

### osobine

Osobine koje kolonisti mogu imati: `naziv`, `opis`, `raspolozenje` (−40 do 40) te množitelji `rad` (0.2 do 5), `hod` (0.3 do 3), `glad` i `umor` (0.2 do 4).

### proslosti

| Polje | Opis |
|---|---|
| `vrsta` | `djetinjstvo` ili `zanimanje` |
| `naziv`, `nazivZ` | Muški i ženski oblik |
| `opis` | Jedna rečenica |
| `vjestine` | Npr. `{ "Znanost": 5, "Borba": -2 }` (−5 do 9) |
| `neRadi` | Poslovi kojih se ne prihvaća, npr. `["borba", "Rudarenje"]` |

Vještine: `Gradnja`, `Kuhanje`, `Uzgoj`, `Sječa`, `Rudarenje`, `Obrt`, `Znanost`, `Borba`, `Medicina`, `Razgovor`, `Životinje`, `Umjetnost`.

Poslovi: `borba` (borba i lov), `Liječenje`, `Čuvanje`, `Gradnja`, `Kuhanje`, `Obrt`, `Umjetnost`, `Uzgoj`, `Životinje`, `Berba`, `Lov`, `Sječa`, `Rudarenje`, `Nošenje`, `Čišćenje`, `Istraživanje`.

### dogadaji

| Polje | Opis |
|---|---|
| `poruka` | Tekst koji igrač vidi |
| `tezina` | Koliko je čest (0 do 20), 1. Obični događaji su oko 1. |
| `odDana` | Najraniji dan (1 do 999), 1 |
| `raspolozenje`, `misao`, `sati` | Neobavezna misao svih kolonista: učinak (−30 do 30), tekst i trajanje (1 do 200), 12 |
| `ucinci` | Popis učinaka, može ih biti više odjednom |

```json
"ucinci": [
  { "predmet": "drvo", "kolicina": 30 },
  { "zivotinja": "runjak", "broj": 3, "razjarena": false },
  { "napad": 2 },
  { "temperatura": -8, "sati": 20 },
  { "kisa": 8 },
  { "kolonist": 1 },
  { "zadatak": 1 }
]
```

`napad` je broj napadača (1 do 30), `temperatura` promjena u °C (−60 do 60), a `kisa` trajanje u satima. `kolonist` dovodi pridošlicu, a `zadatak` donosi novi zadatak.

### pripovjedaci

| Polje | Opis |
|---|---|
| `naziv`, `oznaka` | Ime i kratka oznaka težine, npr. `"Nemilosrdan"` |
| `opis`, `citat`, `boja` | |
| `ucestalost` | Učestalost događaja (0.2 do 5), 1 |
| `prijetnja` | Jačina napada (0 do 5), 1 |
| `mirnihDana` | Dana prije prvih nevolja (0 do 60), 6 |
| `steta` | Šteta koju neprijatelji nanose (0.05 do 3), 0.62 |
| `omjeri` | Koliko su česti pojedini događaji (0 do 20), 1. Nula ih isključuje. |

Događaji za `omjeri`: `napad`, `copor`, `pozar`, `hladnoca`, `vrucina`, `plijesan`, `kisa`, `krdo`, `oprema`, `kolonist`, `trgovci`, `zivotinje`, `bolest`, `zadatak`, `pomrcina`, `sunceva_oluja`, `magla`, `polarna_svjetlost`, `dusevni_sum`, `meteorit`, `kratki_spoj`, `zlatorog`, `nalaziste`, `najezda`, `ranjenik`, `bjegunac` ili ključ tvojeg događaja.

### startovi

| Polje | Opis |
|---|---|
| `naziv`, `oznaka`, `opis` | Oznaka je težina, npr. `"Težak"` |
| `popis` | Tekst koji objašnjava što igrač dobiva |
| `ljudi` | Preporučen broj (1 do 5), 3 |
| `hranaPoOsobi` | Suhih obroka po osobi (0 do 75), 10 |
| `predmeti` | Npr. `{ "drvo": 50, "povoji": 4 }` |
| `oruzja` | Redom po ljudima, npr. `["luk", "sake"]`. `sake` znači bez oružja. |
| `znanja` | Već istražena znanja, npr. `["taljenje"]` |
| `istrazivanje` | Množitelj brzine istraživanja (0.1 do 5), 1 |
| `modul` | `false` znači bez modula i sanduka s opremom |
| `bezOdjece`, `ranjeni`, `rasuto` | `true` za bez odjeće, lakše ozljede i razbacan teret |

### imena

Dodatna imena kolonista, najviše 14 znakova: `"imena": ["Medo", "Ljuba"]`.

## Cijeli primjer

Mod **Planinska sirana** koristi većinu odjeljaka: novu životinju, proizvodnju sira, oružje, osobinu, prošlost, događaj i početak igre. Ispitan je u igri i može se zalijepiti kakav jest.

```json
{
  "id": "planinska_sirana",
  "naziv": "Planinska sirana",
  "verzija": "1.0",
  "autor": "Ivan",
  "opis": "Planinske koze, sir, sirarstvo i novi početak sa stadom.",
  "istrazivanja": [
    { "kljuc": "sirarstvo", "naziv": "Sirarstvo", "bodovi": 180, "opis": "Preša za sir i dugotrajna hrana", "grana": "zivot" }
  ],
  "predmeti": [
    { "kljuc": "sir", "naziv": "Planinski sir", "genitiv": "sira", "hrana": 0.45, "kvariSe": 30, "vrijednost": 9, "izgled": "obrok", "boja": "#ffd970" }
  ],
  "oruzja": [
    { "kljuc": "pastirski_stap", "naziv": "Pastirski štap", "genitiv": "pastirskog štapa", "steta": 11, "domet": 1.9, "razmak": 1.5, "vrijednost": 12, "izgled": "koplje", "boja": "#b98a5a" }
  ],
  "gradevine": [
    { "kljuc": "presa", "naziv": "Preša za sir", "opis": "Pretvara mlijeko u sir", "cijena": { "drvo": 24, "kamen": 8 }, "rad": 9, "kartica": "rad", "radionica": true, "istrazivanje": "sirarstvo", "izdrzljivost": 90, "izgled": "bacva", "boja": "#f3e3b5" }
  ],
  "recepti": [
    { "kljuc": "sir", "radionica": "presa", "ulaz": { "mlijeko": 10 }, "izlaz": { "sir": 2 }, "rad": 9, "istrazivanje": "sirarstvo", "korak": 2 },
    { "kljuc": "pastirski_stap", "radionica": "radni_stol", "ulaz": { "drvo": 14 }, "izlaz": { "pastirski_stap": 1 }, "rad": 7 }
  ],
  "zivotinje": [
    { "kljuc": "koza", "naziv": "Planinska koza", "zdravlje": 48, "brzina": 2.4, "meso": 30, "velicina": 0.7, "pitomost": 0.75, "obor": true, "daje": { "mlijeko": 8 }, "svakih": 2, "odrasta": 5, "mladi": 2, "vrijednost": 65, "hladnoca": -35, "biomi": ["tundra", "jelova_suma", "blaga_suma"], "izgled": "vitorog", "boja": "#e9e4dc" }
  ],
  "osobine": [
    { "kljuc": "gorstak", "naziv": "Gorštak", "opis": "Hoda brže i manje se umara", "hod": 1.1, "umor": 0.9 }
  ],
  "proslosti": [
    { "kljuc": "sirar", "vrsta": "zanimanje", "naziv": "Sirar", "nazivZ": "Sirarica", "opis": "Po mirisu zna kad je sir zreo.", "vjestine": { "Životinje": 4, "Obrt": 2 }, "neRadi": ["Istraživanje"] }
  ],
  "dogadaji": [
    { "kljuc": "stado", "poruka": "Planinske koze spustile su se u dolinu.", "tezina": 0.8, "odDana": 4, "raspolozenje": 4, "misao": "Stado u dolini", "sati": 24, "ucinci": [ { "zivotinja": "koza", "broj": 3 } ] }
  ],
  "startovi": [
    { "kljuc": "stocari", "naziv": "Planinski stočari", "oznaka": "Srednji", "opis": "Sišli ste s planine sa sirom, štapovima i znanjem predaka.", "popis": "Štapovi, sir, drvo i poznato sirarstvo", "ljudi": 3, "hranaPoOsobi": 6, "predmeti": { "drvo": 60, "sir": 12, "mlijeko": 20 }, "oruzja": ["pastirski_stap", "luk"], "znanja": ["sirarstvo"], "modul": false }
  ]
}
```

Kako je povezan: koza daje `mlijeko`, `presa` ga pretvara u `sir`, a obje stvari otključava `sirarstvo`. Početak „Planinski stočari” to znanje već ima, pa se odmah može graditi preša.

## Popis postojećeg sadržaja

Vrijednosti služe i kao mjerilo za ravnotežu tvojeg moda.

### Predmeti

| Ključ | Naziv | Vrijednost | Hrana | Kvari se (dana) |
|---|---|---|---|---|
| `drvo` | Drvo | 0.6 |  |  |
| `kamen` | Kamen | 0.5 |  |  |
| `zeljezo` | Željezo | 2 |  |  |
| `bakar` | Bakar | 2 |  |  |
| `lumenit` | Lumenit | 9 |  |  |
| `obrok` | Obrok | 5 | 0.5 | 5 |
| `bobice` | Bobice | 0.5 | 0.06 | 6 |
| `povrce` | Povrće | 0.6 | 0.05 | 14 |
| `poluge` | Željezne poluge | 4 |  |  |
| `zica` | Bakrena žica | 2.5 |  |  |
| `sklop` | Sklopovi | 22 |  |  |
| `vlakno` | Laneno vlakno | 1.5 |  |  |
| `ogrtac` | Topli ogrtač | 34 |  |  |
| `suhi_obrok` | Suhi obroci | 6 | 0.5 |  |
| `meso` | Meso | 0.6 | 0.05 | 3.5 |
| `povoji` | Povoji | 8 |  |  |
| `luk` | Luk | 18 |  |  |
| `iskrometac` | Iskrometač | 70 |  |  |
| `srebrnjak` | Srebrnjaci | 1 |  |  |
| `kaciga` | Kovana kaciga | 34 |  |  |
| `prsluk` | Pločasti prsluk | 46 |  |  |
| `teski_oklop` | Teški oklop | 105 |  |  |
| `sjecivo` | Sječivo | 30 |  |  |
| `koplje` | Koplje | 20 |  |  |
| `samostrel` | Samostrel | 28 |  |  |
| `rasprsivac` | Raspršivač | 44 |  |  |
| `dalekometac` | Dalekometac | 95 |  |  |
| `brzopalac` | Brzopalac | 62 |  |  |
| `prasak_boce` | Prasak-boce | 26 |  |  |
| `granate` | Granate | 9 |  |  |
| `koza` | Koža | 1.6 |  |  |
| `odjeca` | Jednostavna odjeća | 16 |  |  |
| `sijeno` | Sijeno | 0.4 |  |  |
| `hmelj` | Hmelj | 1.3 |  |  |
| `pivo` | Pivo | 9 |  |  |
| `ljekovito_bilje` | Ljekovito bilje | 7 |  |  |
| `mlijeko` | Mlijeko | 1.2 | 0.05 | 4 |
| `vuna` | Vuna | 2.4 |  |  |
| `jaja` | Jaja | 1.6 | 0.06 | 12 |
| `fini_obrok` | Fini obrok | 12 | 0.5 | 5 |
| `raskosni_obrok` | Raskošni obrok | 22 | 0.6 | 5 |
| `stocna_smjesa` | Stočna smjesa | 0.9 |  |  |
| `sladovina` | Sladovina | 3 |  |  |
| `drvena_noga` | Drvena noga | 8 |  |  |
| `drvena_ruka` | Drvena ruka | 8 |  |  |
| `zglobna_noga` | Zglobna noga | 70 |  |  |
| `zglobna_ruka` | Zglobna ruka | 70 |  |  |
| `lumenitna_noga` | Lumenitna noga | 220 |  |  |
| `lumenitna_ruka` | Lumenitna ruka | 220 |  |  |
| `lumenitno_oko` | Lumenitno oko | 180 |  |  |
| `lijekovi` | Lijekovi | 16 |  |  |
| `mali_kip` | Mali kip | 45 |  |  |
| `kameni_kip` | Kameni kip | 120 |  |  |
| `lumenitni_kip` | Lumenitni kip | 320 |  |  |

### Oružja

| Ključ | Šteta | Domet | Razmak (s) | Eksplozija |
|---|---|---|---|---|
| `sjecivo` | 15 | 1.6 | 1.5 |  |
| `koplje` | 13 | 1.95 | 1.45 |  |
| `samostrel` | 19 | 13 | 3 |  |
| `rasprsivac` | 23 | 7 | 2.3 |  |
| `dalekometac` | 32 | 20 | 4.2 |  |
| `brzopalac` | 9 | 11.5 | 0.85 |  |
| `prasak_boce` | 30 | 9.5 | 4.6 | 1.8 |
| `luk` | 11 | 11 | 2.1 |  |
| `iskrometac` | 17 | 14 | 1.8 |  |

### Građevine

| Ključ | Naziv | Cijena | Rad | Istraživanje | Troši struje |
|---|---|---|---|---|---|
| `drveni_zid` | Drveni zid | drvo 4 | 3 |  |  |
| `kameni_zid` | Kameni zid | kamen 4 | 5 |  |  |
| `vrata` | Vrata | drvo 10 | 5 |  |  |
| `lezaj` | Ležaj | drvo 14 | 6 |  |  |
| `ognjiste` | Ognjište | drvo 8 | 3 |  |  |
| `stednjak` | Štednjak | kamen 20 | 9 |  |  |
| `stol` | Stol | drvo 12 | 5 |  |  |
| `cvjetnjak` | Cvjetnjak | drvo 6 | 4 |  |  |
| `radni_stol` | Radni stol | drvo 25 | 8 |  |  |
| `istrazivacki_stol` | Istraživački stol | drvo 20, kamen 10 | 8 |  |  |
| `talionica` | Talionica | kamen 40, drvo 10 | 12 | `taljenje` |  |
| `kabel` | Kabel | zica 1 | 0.8 | `elektrika` |  |
| `vjetrenjaca` | Vjetrenjača | drvo 20, poluge 6, sklop 2 | 14 | `elektrika` |  |
| `svjetiljka` | Svjetiljka | poluge 2, zica 2 | 3 | `elektrika` | 1 |
| `grijalica` | Grijalica | poluge 6, sklop 1 | 6 | `klima` | 5 |
| `rashladnik` | Rashladnik | poluge 8, sklop 2 | 8 | `klima` | 5 |
| `suncana_ploca` | Sunčana ploča | poluge 8, sklop 2, lumenit 6 | 10 | `sunce` |  |
| `baterija` | Baterija | zica 8, sklop 2, lumenit 4 | 8 | `sunce` |  |
| `vrece` | Vreće s pijeskom | kamen 3 | 2.5 |  |  |
| `kupola` | Kupola | sklop 3, poluge 12 | 12 | `obrana` | 3 |
| `odasiljac` | Odašiljač | poluge 40, zica 60, sklop 12, lumenit 30 | 40 | `signal` | 8 |
| `kovacnica` | Kovačnica | kamen 30, poluge 6 | 11 | `kovanje` |  |
| `zamka` | Šiljasta zamka | drvo 12 | 5 |  |  |
| `minobacac` | Minobacač | poluge 18, sklop 3, kamen 10 | 18 | `topnistvo` |  |
| `radiostanica` | Radiostanica | poluge 10, sklop 4 | 12 | `elektrika` | 1 |
| `ograda` | Ograda | drvo 1 | 1 |  |  |
| `vrata_obora` | Vrata obora | drvo 4 | 2 |  |  |
| `oznaka_obora` | Oznaka obora | drvo 6 | 2 |  |  |
| `pivovara` | Pivovara | drvo 30, poluge 6 | 12 | `pivarstvo` |  |
| `bacva` | Bačva | drvo 18, poluge 1 | 7 | `pivarstvo` |  |
| `hidroponska_kada` | Hidroponska kada | poluge 6, sklop 1 | 7 | `hidroponija` | 1 |
| `bracni_krevet` | Bračni krevet | drvo 26 | 9 |  |  |
| `daske` | Daske | drvo 3 | 1.2 |  |  |
| `kamene_ploce` | Kamene ploče | kamen 4 | 2 |  |  |
| `tepih` | Tepih | vlakno 5 | 2 | `uredenje` |  |
| `mozaik` | Mozaik | kamen 4, lumenit 1 | 4 | `uredenje` |  |
| `stolac` | Stolac | drvo 10 | 5 |  |  |
| `fotelja` | Fotelja | drvo 12, vlakno 14 | 9 | `uredenje` |  |
| `nocni_ormaric` | Noćni ormarić | drvo 10 | 5 |  |  |
| `baklja` | Baklja | drvo 8 | 3 |  |  |
| `sah` | Šahovski stol | drvo 22 | 9 |  |  |
| `potkove` | Meta za potkove | drvo 10 | 4 |  |  |
| `biljar` | Biljar | drvo 40, vlakno 20, poluge 8 | 20 | `uredenje` |  |
| `ekran` | Ekran | drvo 10, sklop 4, poluge 4 | 12 | `elektrika` | 2 |
| `kiparski_stol` | Kiparski stol | drvo 35 | 10 |  |  |
| `skener_tla` | Skener tla | poluge 10, sklop 3 | 14 | `skeniranje_tla` | 3 |
| `busilica` | Bušilica | poluge 12, sklop 2 | 14 | `dubinsko_busenje` | 2 |

### Recepti

| Ključ | Radionica | Ulaz | Izlaz | Rad | Istraživanje | Vještina |
|---|---|---|---|---|---|---|
| `odjeca` | `radni_stol` | koza 12 | odjeca 1 | 10 |  |  |
| `poluge` | `talionica` | zeljezo 10, drvo 4 | poluge 8 | 10 | `taljenje` |  |
| `zica` | `talionica` | bakar 8, drvo 4 | zica 10 | 8 | `taljenje` |  |
| `sklop` | `radni_stol` | poluge 3, zica 4 | sklop 1 | 9 | `elektrika` |  |
| `ogrtac` | `radni_stol` | vlakno 16 | ogrtac 1 | 14 | `tkanje` |  |
| `luk` | `radni_stol` | drvo 20 | luk 1 | 9 |  |  |
| `povoji` | `radni_stol` | vlakno 4 | povoji 2 | 5 | `tkanje` |  |
| `iskrometac` | `radni_stol` | sklop 1, poluge 4 | iskrometac 1 | 14 | `oruzje` |  |
| `kaciga` | `kovacnica` | poluge 8 | kaciga 1 | 14 | `kovanje` |  |
| `prsluk` | `kovacnica` | poluge 12, vlakno 8 | prsluk 1 | 20 | `oklopi` |  |
| `teski_oklop` | `kovacnica` | poluge 26, sklop 2, vlakno 8 | teski_oklop 1 | 34 | `teski_oklopi` |  |
| `sjecivo` | `kovacnica` | poluge 9, drvo 3 | sjecivo 1 | 14 | `kovanje` |  |
| `koplje` | `kovacnica` | drvo 12, poluge 4 | koplje 1 | 11 | `kovanje` |  |
| `samostrel` | `radni_stol` | drvo 22, poluge 4 | samostrel 1 | 13 | `kovanje` |  |
| `rasprsivac` | `radni_stol` | poluge 10, sklop 1 | rasprsivac 1 | 17 | `oruzje` |  |
| `brzopalac` | `radni_stol` | poluge 10, sklop 3 | brzopalac 1 | 20 | `precizno` |  |
| `dalekometac` | `radni_stol` | poluge 12, sklop 3, lumenit 4 | dalekometac 1 | 24 | `precizno` |  |
| `prasak_boce` | `radni_stol` | poluge 4, lumenit 5 | prasak_boce 1 | 12 | `precizno` |  |
| `granate` | `radni_stol` | poluge 3, lumenit 1 | granate 2 | 8 | `topnistvo` |  |
| `suhi_obrok` | `radni_stol` | povrce 20 | suhi_obrok 2 | 9 |  |  |
| `fini_obrok` | `stednjak` | 8 povrća ili bobica i 8 mesa, mlijeka ili jaja | fini_obrok 2 | 12 |  | 5 |
| `raskosni_obrok` | `stednjak` | 10 povrća ili bobica i 10 mesa, mlijeka ili jaja | raskosni_obrok 1 | 13 |  | 8 |
| `stocna_smjesa` | `stednjak` | 8 povrća ili bobica i 8 mesa, mlijeka ili jaja | stocna_smjesa 20 | 7 |  |  |
| `sladovina` | `pivovara` | hmelj 8 | sladovina 4 | 9 | `pivarstvo` |  |
| `vuneni_ogrtac` | `radni_stol` | vuna 14 | ogrtac 1 | 14 | `tkanje` |  |
| `drvena_noga` | `radni_stol` | drvo 14 | drvena_noga 1 | 10 |  |  |
| `drvena_ruka` | `radni_stol` | drvo 14 | drvena_ruka 1 | 10 |  |  |
| `lijekovi` | `radni_stol` | ljekovito_bilje 2, vlakno 3 | lijekovi 2 | 10 | `ljekarstvo` | 3 |
| `zglobna_noga` | `kovacnica` | poluge 10, sklop 2 | zglobna_noga 1 | 22 | `proteze` | 5 |
| `zglobna_ruka` | `kovacnica` | poluge 10, sklop 2 | zglobna_ruka 1 | 22 | `proteze` | 5 |
| `lumenitna_noga` | `kovacnica` | poluge 8, sklop 5, lumenit 12 | lumenitna_noga 1 | 34 | `lumenitni_udovi` | 7 |
| `lumenitna_ruka` | `kovacnica` | poluge 8, sklop 5, lumenit 12 | lumenitna_ruka 1 | 34 | `lumenitni_udovi` | 7 |
| `lumenitno_oko` | `kovacnica` | sklop 5, lumenit 12 | lumenitno_oko 1 | 30 | `lumenitni_udovi` | 7 |
| `mali_kip` | `kiparski_stol` | drvo 30 | mali_kip 1 | 32 |  |  |
| `kameni_kip` | `kiparski_stol` | kamen 60 | kameni_kip 1 | 58 |  | 3 |
| `lumenitni_kip` | `kiparski_stol` | kamen 40, lumenit 20 | lumenitni_kip 1 | 85 |  | 6 |

U modu je u `ulaz` potrebno navesti točne predmete. Skupine sastojaka, npr. „bilo koje povrće”, nisu podržane.

### Istraživanja

| Ključ | Naziv | Bodovi | Preduvjet | Grana |
|---|---|---|---|---|
| `taljenje` | Taljenje | 150 |  | `obrt` |
| `tkanje` | Tkanje | 140 |  | `zivot` |
| `sjeme` | Bolje sjeme | 240 |  | `zivot` |
| `alati` | Čelični alati | 320 | `taljenje` | `obrt` |
| `elektrika` | Elektrika | 320 | `taljenje` | `energija` |
| `oruzje` | Iskrometači | 300 | `elektrika` | `oruzje` |
| `obrana` | Obrambene kupole | 420 | `oruzje` | `obrana` |
| `klima` | Grijanje i hlađenje | 380 | `elektrika` | `zivot` |
| `kovanje` | Kovanje | 200 | `taljenje` | `obrt` |
| `oklopi` | Oklopi | 300 | `kovanje` | `obrana` |
| `teski_oklopi` | Teški oklopi | 460 | `oklopi` | `obrana` |
| `precizno` | Precizno oružje | 440 | `oruzje` | `oruzje` |
| `topnistvo` | Topništvo | 420 | `oruzje` | `oruzje` |
| `signal` | Dalekosežni signal | 700 | `sunce` | `energija` |
| `sunce` | Sunčeva energija | 460 | `elektrika` | `energija` |
| `pivarstvo` | Pivarstvo | 220 |  | `zivot` |
| `hidroponija` | Hidroponija | 480 | `elektrika` | `zivot` |
| `ljekarstvo` | Ljekarstvo | 260 |  | `zivot` |
| `proteze` | Proteze | 340 | `kovanje` | `obrt` |
| `lumenitni_udovi` | Lumenitni udovi | 640 | `proteze` | `obrt` |
| `uredenje` | Uređenje doma | 220 |  | `obrt` |
| `dubinsko_busenje` | Dubinsko bušenje | 340 | `elektrika` | `energija` |
| `skeniranje_tla` | Skeniranje tla | 360 | `dubinsko_busenje` | `energija` |

### Usjevi

| Ključ | Naziv | Dana | Urod | Daje |
|---|---|---|---|---|
| `krumpir` | Krumpir | 2.5 | 7 | `povrce` |
| `bundeva` | Bundeva | 7 | 14 | `povrce` |
| `lan` | Lan | 4 | 8 | `vlakno` |
| `grah` | Grah | 3.4 | 9 | `povrce` |
| `kukuruz` | Kukuruz | 9 | 21 | `povrce` |
| `jagode` | Jagode | 4 | 8 | `bobice` |
| `djetelina` | Djetelina | 4 | 16 | `sijeno` |
| `vidarica` | Vidarica | 6.5 | 3 | `ljekovito_bilje` |
| `hmelj` | Hmelj | 4 | 8 | `hmelj` |

### Životinje

| Ključ | Naziv | Zdravlje | Brzina | Meso | Pitomost | Veličina | Vrijednost |
|---|---|---|---|---|---|---|---|
| `runjak` | Runjak | 45 | 1.5 | 40 | 0.6 | 0.8 | 70 |
| `skakut` | Skakut | 14 | 2.8 | 12 | 0.3 | 0.45 | 12 |
| `bodljan` | Bodljan | 75 | 1.9 | 48 | 0.4 | 0.85 | 45 |
| `sivorep` | Sivorep | 34 | 3.5 | 20 | 0.15 | 0.75 | 60 |
| `otpadnik` | Otpadnik | 62 | 2.6 |  |  | 0.72 |  |
| `vitorog` | Vitorog | 52 | 3 | 34 | 0.35 | 0.92 | 50 |
| `mrkusa` | Mrkuša | 70 | 1.5 | 70 | 0.9 | 0.95 | 120 |
| `pjegavka` | Pjegavka | 8 | 1.8 | 7 | 0.95 | 0.38 | 10 |
| `vjernjak` | Vjernjak | 38 | 3.6 | 12 | 1 | 0.6 | 55 |
| `ljuskar` | Ljuskar | 26 | 3.3 | 6 | 0 | 0.48 |  |
| `rovac` | Rovač | 125 | 1.9 | 26 | 0 | 0.98 |  |
| `zlatorog` | Zlatorog | 270 | 2.3 | 130 | 0.03 | 1.25 | 900 |

`otpadnik` je napadač i može se koristiti samo s `mijenja`.

### Biomi

`led`, `tundra`, `jelova_suma`, `blaga_suma`, `stepa`, `savana`, `pustinja`, `kisna_suma`, `mocvara`

### Izgledi

- **Predmeti:** svaki ključ iz tablice predmeta
- **Građevine:** `kovacnica`, `zamka`, `minobacac`, `radiostanica`, `lezaj`, `bracni_krevet`, `ognjiste`, `stednjak`, `stol`, `cvjetnjak`, `radni_stol`, `istrazivacki_stol`, `talionica`, `suncana_ploca`, `baterija`, `svjetiljka`, `grijalica`, `rashladnik`, `vrece`, `kupola`, `odasiljac`, `oznaka_obora`, `hidroponska_kada`, `pivovara`, `bacva`, `kiparski_stol`, `skener_tla`, `busilica`, `daske`, `kamene_ploce`, `tepih`, `mozaik`, `stolac`, `fotelja`, `nocni_ormaric`, `baklja`, `sah`, `potkove`, `biljar`, `ekran`
- **Životinje:** `runjak`, `skakut`, `bodljan`, `sivorep`, `vitorog`, `mrkusa`, `pjegavka`, `vjernjak`, `ljuskar`, `rovac`, `zlatorog`
- **Priroda i ostalo:** `stablo`, `jela`, `palma`, `grm`, `kaktus`, `gromada`, `cvijece`, `klica`, `sanduk`, `skrinja`, `drevna_skrinja`, `kapsula`, `krumpir_mlad`, `krumpir_zreo`, `bundeva_mlada`, `bundeva_zrela`, `lan_mlad`, `lan_zreo`, `grah_zreo`, `kukuruz_mlad`, `kukuruz_zreo`, `jagode_zrele`, `hmelj_zreo`, `djetelina_zrela`, `vidarica_zrela`

## Kad nešto ne radi

| Poruka ili pojava | Rješenje |
|---|---|
| „Kod nije ispravan JSON” | Pogledaj navedeni redak. Najčešće nedostaje zarez, navodnik ili zagrada. |
| „Modu nedostaje polje id ili naziv” | Dodaj oba polja na vrh. |
| Upozorenje „nepoznat predmet”, „nepoznato istraživanje” i slično | Ključ je pogrešno napisan ili ga nema. Usporedi ga s popisom. |
| „recept … nije potpun” | Nedostaje ispravna `radionica`, `ulaz` ili `izlaz`. |
| Građevine nema u izborniku | Još nije istraženo znanje koje je otključava. |
| Životinje nema na karti | Provjeri `biomi`. Nove životinje dolaze s vremenom ili na novoj karti. |
| Mod je uključen, a ništa se nije promijenilo | Vrati se u glavni izbornik i ponovno učitaj igru. |

Ako mod isključiš ili obrišeš, spremljene igre i dalje rade, ali nestaje sve što je mod dodao. Kad ga vratiš, stari zapis opet je potpun, dok ga ne prepišeš novim spremanjem.

### Popis za provjeru

- [ ] Datoteka počinje s `{` i završava s `}`, bez komentara i zareza viška.
- [ ] `id` je jedinstven, malim slovima i bez razmaka.
- [ ] Svaka nova stavka ima `kljuc`.
- [ ] Svi ključevi na koje se mod poziva postoje.
- [ ] Svaki se novi predmet može nabaviti, a svako oružje ima recept.
- [ ] Svako istraživanje nešto otključava.
- [ ] U izborniku Modovi nema upozorenja.
