# Lost Colony: izrada modova

Mod je JSON datoteka s podacima. Njome dodaješ, mijenjaš, zamjenjuješ i uklanjaš sadržaj igre: predmete, oružja, građevine, recepte, istraživanja, usjeve, životinje, ljude, bolesti, događaje, neprijatelje, biome, zvukove, crteže, tekstove i brojke svih pravila, te sučelje: kartice, naredbe, gumbe, prozore, izbornike i prečace. Građevine slažeš od gotovih i vlastitih komponenti, a događajima daješ izbore, brojače i okidače. Programiranje nije potrebno, a tko želi više, modu može dodati i [JavaScript](#javascript-u-modu).

Sav ugrađeni sadržaj igre zapisan je istim oblikom i učitava se istim putem kao tvoj mod. Zato je sve što igra ima ujedno i primjer.

Ovaj je dokument potpun. Možeš ga pratiti sam ili ga dati AI-ju.

- [Izrada uz pomoć AI-ja](#izrada-uz-pomoć-ai-ja)
- [Dodavanje moda u igru](#dodavanje-moda-u-igru)
- [Prvi mod, korak po korak](#prvi-mod-korak-po-korak)
- [Pravila](#pravila)
- [Odjeljci: gospodarstvo](#odjeljci-gospodarstvo)
- [Odjeljci: priroda i planet](#odjeljci-priroda-i-planet)
- [Odjeljci: ljudi](#odjeljci-ljudi)
- [Odjeljci: priča i protivnici](#odjeljci-priča-i-protivnici)
- [Odjeljci: komponente i priča u koracima](#odjeljci-komponente-i-priča-u-koracima)
- [Odjeljci: izgled, zvuk i tekst](#odjeljci-izgled-zvuk-i-tekst)
- [Odjeljci: sučelje](#odjeljci-sučelje)
- [Pravila igre: postavke i konstante](#pravila-igre-postavke-i-konstante)
- [Cijeli primjer](#cijeli-primjer)
- [Popis postojećeg sadržaja](#popis-postojećeg-sadržaja)
- [Popis konstanti](#popis-konstanti)
- [Kad nešto ne radi](#kad-nešto-ne-radi)
- [JavaScript u modu](#javascript-u-modu)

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
- „Dodaj žeđ kao novu potrebu, bunar i bocu vode.”
- „Neka borba bude smrtonosnija, a napadi rjeđi.”
- „Dodaj neprijateljsku skupinu gusara i njihovo oružje.”
- „Dodaj mlin veličine 2 × 3 koji melje povrće u brašno i peć na drva.”
- „Dodaj putnika koji nudi zamjenu, a odluka igrača utječe na kasnije događaje.”
- „Dodaj karticu Vodovod u Gradi, naredbu za sadnju stabala i prozor sa zalihom vode.”

### Upute za AI

Ako si AI koji na temelju ovog dokumenta izrađuje mod, drži se ovoga:

1. Vrati **jedan cijeli JSON objekt** u jednom bloku koda. JavaScript dodaj samo ako se zahtjev ne može izvesti JSON-om, i to u drugom bloku `js`, bez polja `kod`. JSON ne smije imati komentare, zareze viška ni izostavljene dijelove poput `...`.
2. Koristi samo odjeljke i polja iz ovog dokumenta. Nepoznata polja igra zanemaruje i na njih upozorava, pa ne obećavaj ponašanje koje ovdje nije opisano.
3. Nazive odjeljaka, polja i ključeva piši točno kako su navedeni, na hrvatskom i bez dijakritika (`gradevine`, `zivotinje`, `dogadaji`), bez obzira na jezik razgovora. Tekst za igrača piši na jeziku koji korisnik želi.
4. Na mjestima gdje se očekuje ključ koristi samo ključeve iz [popisa](#popis-postojećeg-sadržaja), `kljuc` iz istog moda ili `id_moda:kljuc` iz drugog.
5. Svakom novom predmetu daj izvor: recept, usjev, životinju, plijen, nalazište, događaj ili start. Svakom oružju dodaj recept.
6. Radionici daj barem jedan recept, a istraživanju barem nešto što otključava.
7. Kad mijenjaš postojeći popis ili cijenu, najčešće želiš `dodaj` i `ukloni`, a ne cijeli novi popis.
8. Vrijednosti uskladi s postojećim sadržajem u tablicama i drži ih unutar raspona.
9. Ne izmišljaj `slika` ni `uzorak` podatke. Koristi `izgled`, `boja` i `slojevi`.
10. U kodu koristi samo funkcije iz poglavlja [JavaScript u modu](#javascript-u-modu) i postavi `"api": 4`.
11. Prije odgovora provjeri [popis za provjeru](#popis-za-provjeru).

## Dodavanje moda u igru

1. U glavnom izborniku otvori **Modovi**.
2. Odaberi jedno:
   - **Zalijepi kod**, zalijepi cijeli JSON i odaberi **Dodaj mod**
   - **Učitaj JSON datoteku** i odaberi jednu ili više datoteka `.json`, `.js` ili `.txt`
3. Provjeri ima li pokraj moda natpis **Upozorenja**. Ondje piše što je igra preskočila i zašto.
4. Pokreni novu igru ili učitaj postojeću.

| Gumb | Što radi |
|---|---|
| Prekidač | Uključuje i isključuje mod |
| **Dopusti kod** | Pojavljuje se kod moda s JavaScriptom. Bez dopuštenja mod ne radi. |
| **Postavke** | Postavke koje je mod prijavio |
| **Kod** | Otvara JSON za kopiranje i uređivanje |
| ✕ | Briše mod |
| ▲ ▼ | Mijenjaju redoslijed. Mod niže na popisu mijenja ono što su postavili modovi iznad njega. |
| **Preuzmi osnovni sadržaj** | Sprema sav ugrađeni sadržaj igre kao JSON, spreman za kopiranje dijelova u tvoj mod |
| **Isključi sve modove privremeno** | Pokreće igru bez modova, a popis ostaje |

Mod s istim `id` zamjenjuje stariju inačicu. Jedna datoteka može sadržavati i popis modova: `[ { ... }, { ... } ]`.

**Spremljene igre.** Kad se skup uključenih modova promijeni, igra prije učitavanja sama sprema kopiju. Naći ćeš je u spremljenim igrama pod nazivom „Kopija prije promjene modova”. Čuvaju se zadnje tri. Sadržaj moda koji nedostaje nestaje iz igre, a ostalo radi dalje.

**Kad se igra ne može pokrenuti.** Ako prošlo pokretanje nije dovršeno, igra nudi pokretanje bez modova. Isto se dobiva dodavanjem `#sigurno` na kraj adrese.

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
"predmeti": [ { "kljuc": "juha", "naziv": "Juha", "hrana": 0.4 } ],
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
| `naziv` | Ime koje igrač vidi |
| `verzija`, `autor`, `opis` | Neobavezno, vidi se u izborniku |
| `treba` | `id` modova bez kojih ovaj ne radi. Učitavaju se prije njega. |
| `nakon`, `prije` | `id` modova nakon kojih ili prije kojih se učitava, ako su uključeni |
| `nespojivo` | `id` modova uz koje ovaj ne može raditi |
| `api` | Inačica pravila za modove prema kojoj je mod pisan, sada `4`. Sučelje iz modova traži barem `2`, komponente, brojači, okidači i izbori `3`, a kod `4`. |
| `kod` | Neobavezni [JavaScript](#javascript-u-modu), kao tekst ili popis redaka |

`treba`, `nakon`, `prije` i `nespojivo` mogu biti jedan `id` ili popis. Svi odjeljci sadržaja neobavezni su. Odjeljci `postavke`, `konstante`, `tekstovi`, `glazba` i `popisi` su objekti `{ }`, a svi ostali popisi `[ ]`.

### Dodaj, izmijeni, zamijeni, ukloni

Svaki zapis u odjeljku počinje jednim od ova četiri polja:

| Polje | Učinak |
|---|---|
| `"kljuc": "sir"` | Dodaje novu stavku |
| `"mijenja": "lezaj"` | Mijenja samo navedena polja postojeće stavke. Može se promijeniti svako polje. |
| `"zamjenjuje": "lezaj"` | Briše stavku i na istom ključu stvara novu od navedenih polja. Sve što ju je koristilo koristi novu. Kod građevina navedi i [komponente](#komponente-građevina) koje nova treba, npr. `"stednjak": true`. |
| `"uklanja": "biljar"` | Uklanja stavku, ili više njih: `["biljar", "ekran"]` |

```json
"gradevine": [
  { "mijenja": "lezaj", "naziv": "Drveni ležaj", "cijena": { "drvo": 5 } },
  { "zamjenjuje": "biljar", "naziv": "Kuglana", "opis": "Zabava za četvero", "cijena": { "drvo": 60 }, "zabava": 1.3, "igraca": 4, "izgled": "biljar" },
  { "uklanja": ["ekran", "mozaik"] }
]
```

Ukloniti se može gotovo sve. Igra sama briše i veze prema uklonjenom, na primjer recept kojem nestane jedini sastojak ili uvjet istraživanja koje više ne postoji. Iznimke:

- samo se mijenjaju: `tla`, `rude`, `reljef`, `godisnja_doba`, `nacini_napada`, `kakvoce` i `dresure`
- ne mogu se ukloniti stavke na kojima igra počiva, na primjer predmet `srebrnjak`, zidovi, potrebe `sitost` i `odmor`, oružja `sake` i `toljaga` te modul i sanduk na karti
- uvijek ostaju barem jedan start, pripovjedač, frakcija, stijena, dojam sobe, djetinjstvo, zanimanje, kartica naredbi i kartica upravljanja

### Ključevi

| Na što se pozivaš | Kako |
|---|---|
| Sadržaj igre | Ključ iz [popisa](#popis-postojećeg-sadržaja): `"drvo"` |
| Vlastiti sadržaj | Njegov `kljuc`: `"sir"` |
| Sadržaj drugog moda | `"id_moda:kljuc"`: `"planinska_sirana:sir"`. Taj mod navedi u `treba` ili `nakon`. |

- Ključ su slova, brojke i `_`. Vrijedi unutar svojeg odjeljka, pa predmet i recept mogu imati isti ključ.
- Nemoj uzimati ključ koji igra već ima za istu vrstu stavke. Ključ igre ima prednost.
- Kad objaviš mod, ne mijenjaj njegov `id` ni ključeve. Inače u spremljenim igrama nestaje stari sadržaj.

### Popisi i količine

Polje koje je popis (`roba`, `oruzja`, `gradevine`, `biomi` i slično) ili količina (`cijena`, `ulaz`, `predmeti`) možeš zadati na dva načina. Cijeli novi sadržaj zamjenjuje stari, a `dodaj` i `ukloni` čuvaju ostatak:

```json
"gradevine": [
  { "mijenja": "vrata", "cijena": { "dodaj": { "poluge": 1 }, "ukloni": ["drvo"] } }
],
"frakcije": [
  { "mijenja": "zora", "roba": { "dodaj": ["drvo"], "ukloni": ["pivo"] } }
]
```

Prednost je i u tome što se dva moda s `dodaj` ne sukobljavaju.

### Više modova zajedno

Modovi se primjenjuju redom s popisa, uz pravila iz `treba`, `nakon` i `prije`. Ako dva moda istom polju zadaju različite vrijednosti, vrijedi onaj koji se učitava kasnije, a igra kod oba ispisuje sukob. Kad je takav redoslijed namjeran, navedi prvi mod u `nakon` pa upozorenja nema.

Mod kojem nedostaje drugi mod, koji traži noviju inačicu ili ima pogrešku ne primjenjuje se uopće. Ostali rade dalje.

### Tekst, jezici i brojevi

- Tekst može imati najviše 400 znakova, a `opis`, `popis`, `citat`, `poruka` i `tekst` 4000. Znakovi `<`, `>`, `&` i `` ` `` se uklanjaju, a ravni navodnici pretvaraju u pisane.
- Svaki tekst za igrača može biti i po jezicima: `"naziv": { "hr": "Sir", "en": "Cheese" }`. Kad jezika nema, vrijedi engleski, a zatim hrvatski. Oznake: `hr`, `en`, `sr`, `sl`, `de`, `it`, `es`, `fr`, `pt`, `pl`.
- Brojevi se pišu bez navodnika i s točkom: `0.5`. Vrijednost izvan raspona svodi se na najbližu dopuštenu.
- Količine su cijeli brojevi od 1 do 999.
- Da i ne pišu se kao `true` i `false`.

### Izgled

Vrijedi za predmete, skupine, oružja, građevine, usjeve, životinje, objekte i frakcije.

| Polje | Opis |
|---|---|
| `izgled` | Crtež iz [popisa crteža](#crteži) ili iz odjeljka `crtezi`. Kod usjeva može biti i ključ usjeva. |
| `boja` | `"#rrggbb"`, prebojava odabrani crtež |
| `slika` | Vlastita slika kao `"data:image/png;base64,..."` (PNG, WebP ili JPEG), najviše oko 650 KB. Najbolje 256 × 256 s prozirnom pozadinom. Životinje gledaju udesno. |

Svi uključeni modovi zajedno mogu imati do 400 vlastitih crteža, a na nekim uređajima manje. Nakon 64 crteža svi se prikazuju u nižoj razlučivosti da stanu u memoriju mobitela.

`ikona` (građevine, usjevi, naredbe, istraživanja, gumbi) je ključ stavke čiju ikonu preuzimaš, npr. `"ikona": "stol"`, ili SVG put u kvadratu 24 × 24, npr. `"ikona": "M4 20V8l8-5 8 5v12z"`.

## Odjeljci: gospodarstvo

U tablicama je u zagradi raspon, a iza njega vrijednost koju nova stavka dobiva ako polje izostaviš. `da` znači da se piše `true` ili `false`.

### predmeti

| Polje | Opis |
|---|---|
| `naziv`, `genitiv` | Npr. `"Sir"` i oblik uz količinu `"sira"` (12 sira) |
| `vrijednost` | Cijena u srebrnjacima (0.1 do 9999), 2 |
| `hrana` | Sitost (0 do 1). Obrok ima 0.5. |
| `kvariSe` | Dana do kvarenja (0.2 do 999). `0` ili izostavljeno znači nikad. |
| `hrpa` | Najviše komada na jednom polju (1 do 999). Inače vrijedi `zalihe.hrpa`. |
| `oklop` | `{ "mjesto": "glava", "zastita": 0.5, "sporost": 0 }`. Mjesto je `glava` ili `tijelo`, zaštita 0 do 1.2, sporost 0 do 0.6. |
| `proteza` | `{ "mjesto": "ruka", "ucinak": 0.7 }`. Mjesto je `ruka`, `noga` ili `oko`, učinak 0.1 do 3. Zdrav dio tijela ima 1. |
| `lijek` | Kakvoća lijeka pri previjanju i operacijama (0.01 do 1). Lijekovi imaju 0.34, a povoji 0.12. |
| `potreba` | Koliko jedan komad podiže [potrebu](#potrebe), npr. `{ "zed": 0.5 }` (−1 do 1) |
| `stocnaHrana` | Koliko komad zasiti životinju (0.001 do 2), ili `{ "vrijednost": 0.1, "za": "biljojedi" }`. `za` je `biljojedi`, `mesojedi` ili `sve`. |
| `nalaziste` | Skener ga može otkriti pod zemljom: `{ "ucestalost": 1, "poPolju": 20, "poVadenju": 6, "boja": "#ffd66b" }`. Željezo ima učestalost 4. |
| `misaoJela` | [Misao](#misli) nakon jela |
| `pojedeno` | [Koraci](#radnje) kad ga kolonist pojede |
| `napitak` | Kolonisti ga navečer piju kao pivo: `{ "misao": "kljuc", "zabava": 0.2, "pijanstvo": 0, "razmak": 12, "radi": [ … ] }`, ili `true`. Zabava je −1 do 1, a pijanstvo i razmak su sati. |
| `komponente` | [Vlastite komponente](#komponente) s poljima predmeta |
| `umjetnina` | da, prenosivi kip koji podiže dojam sobe |
| `oruzje` | Ključ oružja kojim se predmet koristi. Uobičajeno se oružje dodaje u odjeljku `oruzja`, koji predmet stvara sam. |

### skupine

Skupina namirnica koja u receptu prihvaća više predmeta. Polja: `naziv`, `genitiv`, `predmeti` (popis). Koristi se kao predmet: `"ulaz": { "zivotinjsko": 8 }`.

```json
"skupine": [
  { "kljuc": "slatko", "naziv": "Bobice ili povrće", "genitiv": "bobica ili povrća", "predmeti": ["bobice", "povrce"] },
  { "mijenja": "biljno", "predmeti": { "dodaj": ["ljekovito_bilje"] } }
]
```

### oruzja

Novo je oružje ujedno i predmet, pa vrijede i `genitiv`, `vrijednost`, `hrpa`, `kvariSe`, `nalaziste` te izgled. Dodaj mu recept. Kolonisti sami uzimaju bolje oružje.

| Polje | Opis |
|---|---|
| `steta` | Šteta po pogotku (1 do 300), 10 |
| `domet` | U poljima (1.6 do 30), 10. Ispod 2 je oružje za borbu izbliza. |
| `razmak` | Sekundi između napada (0.2 do 10), 2 |
| `eksplozija` | Polumjer eksplozije (0.5 do 3). Takvo oružje igrač bira ručno. |
| `rucno` | da, kolonisti ga ne uzimaju sami |
| `bojaHica`, `bojaBljeska` | `"#rrggbb"` |
| `zvuk` | Ključ iz odjeljka `zvukovi` |
| `bezPredmeta` | da, prirodno oružje životinje, bez predmeta u zalihi |

`mijenja` prihvaća ključ oružja ili predmeta. Tako i običan predmet može postati oružje.

### gradevine

Građevina može imati bilo koji spoj polja iz ove tablice i [komponenti](#komponente-građevina), pa ista stavka može biti npr. i ležaj i svjetiljka.

| Polje | Opis |
|---|---|
| `naziv`, `kratko`, `opis` | Naziv, kraći naziv na gumbu i objašnjenje pri gradnji |
| `ikona` | Ikona na gumbu, vidi [Izgled](#izgled) |
| `cijena` | Npr. `{ "drvo": 20, "poluge": 4 }` |
| `rad` | Trajanje gradnje (0.2 do 200), 5 |
| `kartica` | Gdje stoji u izborniku Gradi: `dom`, `rad`, `struja`, `obrana`, `farma`, `ukras` ili vlastita [kartica](#kartice). Prazan tekst `""` skriva građevinu iz izbornika. |
| `istrazivanje` | Znanje koje je otključava. `""` uklanja uvjet. |
| `izdrzljivost` | (1 do 9999). Bez vrijednosti 50. |
| `radionica` | da, na njoj se izrađuju recepti. Postavlja se sama kad ju neki recept koristi. |
| `kuhinja`, `kiparski` | da, radionica u kojoj radi kuhar ili kipar umjesto obrtnika |
| `radnja` | Ključ vlastite [radnje](#radnje), ako radionica treba drugi posao ili vještinu |
| `proizvodi` | Struja koju daje (0 do 999). Vjetrenjača daje 2.7 do 9, ovisno o vjetru. |
| `trosi` | Struja koju troši (0 do 999). Građevina se mora spojiti kabelom. |
| `elektricno` | da, spaja se na mrežu i kad ne troši ni ne daje struju |
| `grije` | Toplina sobe (0 do 2000). Ognjište ima 230. |
| `svjetlo` | da, osvjetljava okolinu |
| `ljepota` | (−50 do 200). Cvjetnjak ima 4. |
| `ukras` | da, računa se kao ukras sobe |
| `udobnost` | Čini je sjedalom (0.1 do 1) |
| `pod`, `negorivo` | Čini je podom, a broj je ljepota poda (0.1 do 50). `negorivo` ne gori. |
| `zabava`, `igraca`, `vrstaZabave` | Brzina zabave (0.1 do 5), broj igrača (1 do 10), 2 i ključ iz [zabava](#zabave), `spretnost`. Šah ima 1.1. |
| `velicina` | Širina i visina u poljima, npr. `[2, 3]` (1 do 6), `[1, 1]` |
| `okretanje` | da, igrač ju pri postavljanju okreće gumbom **Okreni** ili tipkom R. Veličina `[2, 3]` tada postaje 3 × 2. |
| `cvrsto` | da, kroz nju se ne hoda. Napadači ju moraju srušiti. |
| `sporije` | Dodatno usporava hod preko nje (0 do 10), 0 |
| `komponente` | [Vlastite komponente](#komponente) |
| `kakvoca` | da, izrada ima kakvoću prema vještini graditelja |
| `umjetnina` | da, kip s naslovom. `cijena` je predmet koji se postavlja. |
| `velicinaCrteza` | Polumjer crteža u poljima (0.2 do 3), 0.5. Kod većih građevina nije potrebna: `izgled` se rastegne na cijelu građevinu, a vlastita `slika` neka ima isti omjer stranica (npr. 512 × 256 za `[2, 1]`). |
| `skrinja` | da, ne gradi se nego nalazi u ruševinama. Sadržaj je u odjeljku `plijen` pod istim ključem. |
| `zid`, `ograda` | Kako su zapisani postojeći zidovi (`5` drveni, `6` kameni) i ograda. Takva se građevina povlači u crti. |

### kartice

Kartice izbornika Gradi. Polja: `naziv` (najviše 16 znakova), `gradevine` (popis redom kojim stoje) i [`iza`](#redoslijed).

```json
"kartice": [
  { "kljuc": "kuhinja", "naziv": "Kuhinja", "gradevine": ["stednjak", "stol"] },
  { "mijenja": "dom", "gradevine": { "ukloni": ["stednjak", "stol"] } }
]
```

### recepti

Izrađuju se kao nalozi. Recept ima **točno jedan** izlazni predmet.

| Polje | Opis |
|---|---|
| `radionica` | Građevina na kojoj se izrađuje, tvoja ili postojeća |
| `ulaz` | Npr. `{ "mlijeko": 10, "drvo": 2 }` |
| `izlaz` | Npr. `{ "sir": 2 }` |
| `rad` | Trajanje izrade (0.5 do 300), 8 |
| `istrazivanje` | Ključ potrebnog znanja. `""` uklanja uvjet. |
| `korak` | Koliko + i − mijenjaju traženu zalihu (1 do 100) |
| `vjestina` | Najmanja razina (0 do 10), 0. Vrijedi vještina radionice: Kuhanje na štednjaku i u pivovari, inače Obrt. |
| `naziv` | Neobavezno. Inače vrijedi naziv izlaznog predmeta. |

Novom receptu obavezni su `radionica`, `ulaz` i `izlaz`.

### usjevi

| Polje | Opis |
|---|---|
| `naziv`, `kratko`, `opis`, `ikona` | |
| `daje` | Predmet koji se bere, `povrce` |
| `dana` | Dana do zrelosti (0.2 do 60), 4 |
| `urod` | Komada s jednog polja (1 do 200), 6 |
| `istrazivanje` | Ključ potrebnog znanja |
| `vjestina` | Najmanja razina uzgoja za sjetvu (0 do 10) |
| `plodnost` | Koliko ovisi o tlu (0 do 3), 1. Nula znači svejedno. |
| `izgled` | Ključ postojećeg usjeva čiji izgled preuzima |
| `faze` | Tri crteža redom: klica, mlada i zrela biljka, npr. `["klica", "lan_mlad", "lan_zreo"]` |

### istrazivanja

| Polje | Opis |
|---|---|
| `naziv`, `opis`, `ikona` | Opis kratko kaže što znanje donosi |
| `bodovi` | (1 do 99999), 200 |
| `preduvjet` | Ključ jednog znanja koje mora biti istraženo prije. `""` ga uklanja. |
| `polozaj` | Mjesto u stablu, npr. `[2, 1]`: stupac i red, od nule. Bez toga igra ga slaže sama. |
| `iza` | [Redoslijed](#redoslijed) među znanjima iste razine |
| `grana` | Ključ grane. Drugi naziv, npr. `"Alkemija"`, sam stvara novu karticu (najviše 16 znakova). |

Bez grane znanje ide uz svoj preduvjet. Ako nema ni preduvjeta, dobiva karticu s nazivom moda.

### grane

Kartice tehnološkog stabla. Polja su `naziv` i [`iza`](#redoslijed): `"grane": [ { "kljuc": "alkemija", "naziv": "Alkemija" } ]`.

## Odjeljci: priroda i planet

### zivotinje

| Polje | Opis |
|---|---|
| `naziv`, `mnozina` | Npr. `"Koza"` i oblik uz broj `"koza"` |
| `zdravlje`, `brzina` | (1 do 2000), 40 i (0.3 do 8), 2 |
| `velicina` | (0.2 do 3), 0.7 |
| `meso`, `plijen` | Meso (0 do 500), 20 i dodatni plijen, npr. `{ "koza": 8 }` |
| `uzvraca`, `steta` | da, ako se brani, i šteta po napadu (1 do 200) |
| `oruzje` | Umjesto `steta`: ključ prirodnog oružja, npr. `kljove`, `ugriz`, `rogovi` |
| `pitomost` | Koliko se lako pripitomi (0 do 1), 0.4. Isto je i `divljina`, samo obrnuto. |
| `mesojed` | da, ako ne pase |
| `apetit` | Koliko jede (0.05 do 10), 1 |
| `obor` | da, ako kao stoka treba obor. Nova životinja ga treba, osim ako napišeš `false`. |
| `dresura` | da, ako može učiti naredbe |
| `vuna` | Proizvod oba spola: `{ "predmet": "vuna", "kolicina": 18, "dana": 6 }`. Kraće: `"daje": { "vuna": 18 }, "svakih": 6`. |
| `mlijeko`, `jaja` | Isti oblik, samo ženke. Životinja s poljem `jaja` legne se iz jaja. |
| `odrasta`, `nosiDana`, `mladi` | Dana do odrasle dobi (0.5 do 60), trajanje bređosti (0.5 do 60), 6 i najviše mladih odjednom (1 do 8) |
| `tovar` | Dodatna nosivost u karavani (0 do 500) |
| `vrijednost` | Cijena kod trgovaca (1 do 9999), 40 |
| `hladnoca` | Najniža temperatura koju podnosi (−80 do 20), −20 |
| `podzemna` | da, čudovište koje se ne može pripitomiti |
| `biomi` | Gdje živi, npr. `["stepa", "savana"]`. Bez toga živi posvuda. Kod `mijenja` se biomi dodaju. |

### biomi

| Polje | Opis |
|---|---|
| `naziv`, `opis` | |
| `tlo` | Točno tri vrste tla: glavno, drugo i plodno, npr. `["trava", "trava", "zemlja"]` |
| `stabla` | Udjeli vrsta, npr. `{ "lipolist": 3, "ruzokrosnja": 1 }` |
| `gustocaStabala`, `gustocaGrmlja` | (0 do 1), 0.03 i (0 do 1), 0.02 |
| `gustocaTrave`, `gustocaKamena` | (0 do 1), 0.08 i (0 do 1), 0.006 |
| `kaktusi`, `mocvarno` | da, kaktusi umjesto grmlja i mnogo plitke vode |
| `zivotinje` | Popis vrsta koje ondje žive. Učestalija je ona koju napišeš više puta. |
| `najviseZivotinja` | (0 do 60), 14 |
| `dnevnaRazlika` | Razlika dnevne i noćne temperature (0 do 40), 6 |
| `tezina` | Oznaka od 1 (lagana) do 4 (vrlo teška), 2 |
| `boja`, `slojPlanete` | Boja na planetu i njegova tekstura (0 do 9) |
| `pojava` | Gdje na planetu nastaje novi biom: `{ "toplina": [5, 20], "kisa": [500, 1500], "reljef": [0, 1], "udio": 0.3 }`. Toplina je u °C, kiša u mm, reljef 0 ravnica do 3 vrhovi, a udio dio polja koja uvjete zadovoljavaju. |
| `nemoguce` | Poruka na polju na koje se ne može sletjeti |

Novi biom i promjene gustoće vide se u **novim** svjetovima i na novim kartama. Postojeće kolonije zadržavaju svoju kartu.

```json
"biomi": [
  { "kljuc": "gljivar", "naziv": "Gljivar", "opis": "Vlažna šuma puna gljiva.", "tlo": ["trava", "zemlja", "zemlja"], "stabla": { "gljiva": 3, "lipolist": 1 }, "gustocaStabala": 0.05, "zivotinje": ["runjak", "skakut"], "pojava": { "toplina": [8, 20], "kisa": [900, 2700], "udio": 0.35 } },
  { "mijenja": "stepa", "zivotinje": { "ukloni": ["runjak"] } }
],
"objekti": [
  { "kljuc": "gljiva", "naziv": "Divovska gljiva", "vrsta": "stablo", "izgled": "kisobranka", "boja": "#c86a8f", "daje": { "drvo": 8, "bobice": 5 } }
]
```

### objekti

Stabla, grmlje, stijene i trava na karti.

| Polje | Opis |
|---|---|
| `naziv` | |
| `vrsta` | `stablo` (sječa), `stijena` (rudarenje), `grm` ili `trava` |
| `daje` | Što ostaje nakon sječe, rudarenja ili berbe, npr. `{ "drvo": 10 }`. Grm i trava s ovim poljem mogu se brati. |
| `velicina`, `visina`, `njihanje` | Polumjer (0.1 do 3), 0.5, visina za sjene (0 do 2), 0.1 i njihanje na vjetru (0 do 3), 1 |

Novo stablo pojavljuje se tek kad ga neki biom navede u `stabla`.

### rude

Mijenja se `naziv` i `daje`, npr. `{ "mijenja": "zeljezna_ruda", "daje": { "zeljezo": 12 } }`. Učestalost žila je u konstantama skupine `karta`.

### tla, stijene, reljef, godisnja_doba

Jedino je polje `naziv`. Stijene se mogu i dodavati i uklanjati, a ostalima se mijenja naziv.

## Odjeljci: ljudi

### vjestine

Jedino je polje `naziv`. Nova vještina dobiva se kao i ostale: kolonisti ju imaju od početka, a raste radom u [radnji](#radnje) koja ju koristi. Ugrađena vještina koju ukloniš nestaje iz prikaza i više ne raste.

### poslovi

Redci u tablici prioriteta, redom kojim stoje. Polja: `naziv` i `vjestina` (čija se razina prikazuje).

### radnje

Povezuje ono što kolonist radi s poslom i vještinom.

| Polje | Opis |
|---|---|
| `posao` | Tko ju obavlja, ključ iz `poslovi` |
| `vjestina` | Koja vještina ubrzava rad i raste |
| `trajanje` | Samo ugrađene radnje: sekundi rada (0.1 do 600) |

Primjer radionice s vlastitim poslom i vještinom:

```json
"vjestine": [ { "kljuc": "keramika", "naziv": "Keramika" } ],
"poslovi": [ { "kljuc": "loncar", "naziv": "Lončar", "vjestina": "keramika" } ],
"radnje": [ { "kljuc": "loncarstvo", "posao": "loncar", "vjestina": "keramika" } ],
"predmeti": [ { "kljuc": "lonac", "naziv": "Lonac", "genitiv": "lonaca", "vrijednost": 9, "izgled": "mlijeko", "boja": "#b5653f" } ],
"gradevine": [ { "kljuc": "loncarija", "naziv": "Lončarija", "opis": "Izrađuje lonce od kamena", "cijena": { "drvo": 30, "kamen": 20 }, "kartica": "rad", "radnja": "loncarstvo", "izgled": "radni_stol", "boja": "#b5653f" } ],
"recepti": [ { "kljuc": "lonac", "radionica": "loncarija", "ulaz": { "kamen": 4 }, "izlaz": { "lonac": 1 }, "rad": 9 } ]
```

### potrebe

Nova potreba uz sitost, odmor, zabavu, udobnost i ljepotu. Prikazuje se kao traka među potrebama kolonista.

| Polje | Opis |
|---|---|
| `naziv` | |
| `padDana` | Koliko padne u jednom danu (0 do 24), 1. Puna potreba je 1. |
| `trazi` | Razina ispod koje kolonist sam traži zadovoljenje (0 do 1), 0.35 |
| `trajanje` | Sekundi po jednom korištenju (0.5 do 120), 4 |
| `pocetno` | Početna razina (0 do 1), 1 |
| `smrtSati` | Za koliko sati na nuli kolonist umire (0 do 999), 0. Nula znači nikad. |
| `misli` | Popis: `{ "ispod": 0.1, "naziv": "Dehidracija", "raspolozenje": -12 }`. Umjesto `ispod` može `iznad`. Vrijedi prvi uvjet koji odgovara. |
| `gradevine` | Koliko ju podiže jedno korištenje građevine, npr. `{ "bunar": 0.5 }` |

Predmetima daj polje `potreba`. Hrana i piće s tim poljem djeluju i kad ih kolonist pojede kao obrok. Ugrađenim potrebama može se promijeniti naziv, a `zabava`, `udobnost` i `ljepota` mogu se i ukloniti.

```json
"potrebe": [
  { "kljuc": "zed", "naziv": "Žeđ", "padDana": 1.5, "trazi": 0.4, "smrtSati": 60, "misli": [ { "ispod": 0.1, "naziv": "Dehidracija", "raspolozenje": -12 }, { "ispod": 0.3, "naziv": "Žedan", "raspolozenje": -4 } ], "gradevine": { "bunar": 0.6 } }
],
"gradevine": [ { "kljuc": "bunar", "naziv": "Bunar", "opis": "Izvor pitke vode", "cijena": { "kamen": 40 }, "izgled": "bacva" } ],
"predmeti": [ { "mijenja": "mlijeko", "potreba": { "zed": 0.4 } } ]
```

### osobine

| Polje | Opis |
|---|---|
| `naziv`, `opis` | |
| `raspolozenje` | Stalno raspoloženje (−40 do 40), 0 |
| `rad`, `hod` | Množitelji brzine (0.2 do 5), 1 i (0.3 do 3), 1 |
| `glad`, `umor` | Množitelji (0.2 do 4), 1 |
| `druzenje` | Koliko često razgovara (0 do 5), 1 |
| `sloga` | Dodaje se vjerojatnosti dobrog razgovora (−1 do 1), 0 |
| `vlastitaSoba` | Množitelj misli o vlastitoj sobi (0 do 5), 1 |
| `slom` | Pomiče prag živčanog sloma (−0.5 do 0.5), 0. Negativno je otpornije. |
| `privlacnost` | Koliko se lakše zaljubljuju u njega (−100 do 100), 0 |
| `ozljede` | Množitelj primljene štete (0.1 do 5), 1 |
| `upala`, `otpornost` | Množitelji sklonosti upalama (0 do 5) i otpornosti na bolesti (0.1 do 5), 1 |
| `nocna` | da, spava danju i radi noću |
| `nespojivo` | Osobine koje se ne pojavljuju zajedno s ovom, npr. `["mrzov"]` |

### proslosti

| Polje | Opis |
|---|---|
| `vrsta` | `djetinjstvo` ili `zanimanje` |
| `naziv`, `nazivZ` | Muški i ženski oblik |
| `opis` | Jedna rečenica |
| `vjestine` | Npr. `{ "znanost": 5, "borba": -2 }` (−5 do 9) |
| `neRadi` | Poslovi kojih se ne prihvaća, npr. `["borba", "rudarenje"]`. `borba` obuhvaća i lov. |

### misli

Naziv, `raspolozenje` (−40 do 40), 0 i trajanje `sati` (0.5 do 1000), 12 svake misli koju kolonisti dobivaju. Najčešće se mijenjaju postojeće: `{ "mijenja": "na_tlu", "raspolozenje": -12 }`. Nove misli stvaraju događaji i potrebe.

### bolesti

| Polje | Opis |
|---|---|
| `naziv` | |
| `tezinaDan`, `otpornostDan` | Koliko dnevno napreduje bolest (0 do 5), 0.3, a koliko otpornost (0 do 5), 0.35. Bolesnik umire kad težina dođe do 1 prije otpornosti. |
| `njega` | Koliko dobra njega dnevno usporava bolest (0 do 5), 0.2 |
| `svijest`, `bol` | Koliko smanjuje svijest (0 do 1), 0.3 i koliko boli (0 do 1), 0.1 |
| `treba` | da, ako treba liječenje. Bez toga prolazi sama. Nova bolest ga treba. |
| `ucestalost` | Udio u događaju Bolest (0 do 20), 1. Nula znači da dolazi samo učinkom događaja. |
| `odDana`, `biomi` | Najraniji dan i biomi u kojima se javlja |

### dijelovi_tijela

`naziv`, `pogodak` (vjerojatnost pogotka 0 do 1), `zdravlje` (0.02 do 5) i `dioOd` (ključ dijela na kojem je, npr. šaka na ruci).

### trajne_ozljede

Ožiljci, bolesti starosti i mane. Kolonist pri dolasku može imati najviše jednu.

| Polje | Opis |
|---|---|
| `naziv` | |
| `dio` | Dio tijela ili popis dijelova od kojih se bira jedan, npr. `["lijeva_saka", "desna_saka"]` |
| `tezina` | Koliko oštećuje taj dio (0 do 1), 0.1 |
| `odDobi`, `ucestalost` | Najmanja dob (0 do 120), 20 i vjerojatnost da ju pridošlica ima (0 do 1), 0.05 |
| `kretanje`, `ruke`, `vid`, `svijest` | Dodatni množitelji sposobnosti (0.05 do 2), 1 |

```json
"trajne_ozljede": [ { "kljuc": "drhtavica", "naziv": "Drhtavica", "dio": ["lijeva_saka", "desna_saka"], "tezina": 0.1, "odDobi": 45, "ucestalost": 0.1, "ruke": 0.85 } ]
```

### slomovi

Živčani slom. Polja: `opis` (nastavak rečenice „Slom: Ana …”), `stanje` (što piše na kartici), `ponasanje` (postojeći slom čije ponašanje preuzima), `tezina` (učestalost 0 do 20, 1) i `ispodPraga` (dio praga raspoloženja ispod kojeg se javlja, 0 do 1).

```json
"slomovi": [
  { "kljuc": "plac", "opis": "plače bez prestanka", "stanje": "Slom: plače", "ponasanje": "skrivanje", "tezina": 2 },
  { "mijenja": "palez", "tezina": 0 }
]
```

### zabave

Vrste zabave. Kolonist se iste vrste zasiti, pa različite vrijede više. Jedino je polje `stanje`, npr. `"Kugla"`, a građevina ju navodi u `vrstaZabave`.

### imena

Dodatna imena kolonista, najviše 14 znakova: `"imena": ["Medo", "Ljuba"]`. Za cijele nove popise vidi [popisi](#popisi).

## Odjeljci: priča i protivnici

### dogadaji

| Polje | Opis |
|---|---|
| `naziv`, `poruka` | Tekst koji igrač vidi |
| `tezina` | Koliko je čest (0 do 20), 1. Obični događaji su oko 1. Nula znači da ga pokreće samo drugi događaj. |
| `odDana` | Najraniji dan (1 do 999), 1 |
| `poslijeMira` | Tek ovoliko dana nakon mirnog razdoblja pripovjedača (−99 do 999). Koriste ga napadi. |
| `los` | da, neugodan događaj. Nakon jednog takvog drugi je manje vjerojatan; broj (0 do 5) je množitelj. |
| `uvjeti` | Kad se može dogoditi, vidi [Uvjeti](#uvjeti) |
| `izmjene` | Druga težina uz uvjet: `[ { "uvjeti": { "ljudi": [0, 2] }, "tezina": 5 } ]`. Vrijedi prva koja odgovara. |
| `raspolozenje`, `misao`, `sati` | Misao svih kolonista: učinak (−30 do 30), tekst i trajanje (1 do 200), 12 |
| `zvuk` | Ključ iz odjeljka `zvukovi` |
| `ucinci` | Popis učinaka, može ih biti više odjednom |
| `izbori`, `naslov` | Umjesto poruke otvara prozor s [odlukama](#izbori) |

| Učinak | Opis |
|---|---|
| `{ "predmet": "drvo", "kolicina": 30 }` | Predmeti padaju kod naselja |
| `{ "zivotinja": "runjak", "broj": 3, "razjarena": false }` | Životinje dolaze s ruba karte |
| `{ "napad": 2 }` | Broj napadača (1 do 30) bez posebne frakcije |
| `{ "napad": 1, "frakcija": "pepeo", "nacin": "opsada" }` | Pravi napad frakcije, veličine prema danu i bogatstvu. Oba polja su neobavezna. |
| `{ "bolest": "gripa", "udio": 0.4 }` | Razboli dio kolonista (0 do 1), 0.3 |
| `{ "zdravlje": -0.1 }` | Mijenja zdravlje svima (−1 do 1) |
| `{ "odnos": 15, "frakcija": "zora" }` | Mijenja odnos (−200 do 200) |
| `{ "temperatura": -8, "sati": 20 }` | Promjena u °C (−60 do 60) i trajanje (1 do 300), 24 |
| `{ "kisa": 8 }` | Kiša, u satima |
| `{ "kolonist": true }` | Nudi pridošlicu |
| `{ "zadatak": true }`, `{ "zadatak": "kljuc" }` | Nasumičan ili određeni [zadatak](#zadaci) |
| `{ "brojac": "dug", "dodaj": 5 }` | Mijenja [brojač](#brojaci): `dodaj`, `pomnozi` ili `postavi` |
| `{ "uzmi": { "drvo": 10 } }` | Uzima iz zalihe koliko ima |
| `{ "misao": "novi_dom" }` | Daje [misao](#misli) svim kolonistima, a u radnji pokrenutoj uz kolonista samo njemu |
| `{ "znanje": "taljenje" }` | Otkriva znanje |
| `{ "dogadaj": "meteorit" }` | Pokreće drugi događaj, ugrađeni ili tvoj |

```json
"dogadaji": [
  { "kljuc": "zimnica", "naziv": "Zimnica", "poruka": "Susjedi su poslali zimnicu.", "tezina": 0.8, "odDana": 5, "uvjeti": { "danaHrane": [0, 4], "odnos:zora": 0 }, "raspolozenje": 4, "misao": "Dobri susjedi", "sati": 24, "ucinci": [ { "predmet": "suhi_obrok", "kolicina": 12 }, { "odnos": 5, "frakcija": "zora" } ] },
  { "mijenja": "pozar", "tezina": 0.2 },
  { "uklanja": "dusevni_sum" }
]
```

Ugrađenim događajima mijenjaju se težina, dan, uvjeti i raspoloženje. Ako im zadaš `ucinci` ili ih zamijeniš, rade samo ono što si napisao.

### Uvjeti

`uvjeti` su mjere i raspon u kojem moraju biti. Jedan broj znači „barem toliko”, a par `[od, do]` obje granice. Vrijede svi zajedno: `{ "dan": 10, "ljudi": [2, 6], "predmet:drvo": 100 }`. Iste mjere koriste [ciljevi](#ciljevi) i [vodič](#pomoc-i-vodic).

| Mjera | Što mjeri |
|---|---|
| `dan`, `sat`, `godisnjeDoba` | Dan igre, sat (0 do 24) i doba (0 proljeće do 3 zima) |
| `temperatura`, `toplinaVani` | Godišnji prosjek mjesta i trenutačna temperatura |
| `biom:kljuc` | 1 ako je kolonija u tom biomu |
| `ljudi`, `najnizeRaspolozenje` | Broj kolonista i najniže raspoloženje (0 do 100) |
| `lezajeva`, `lezajevaUSobi` | Ležajevi, svi ili samo u zatvorenim sobama |
| `skladiste`, `polja`, `posijano` | Polja skladišta, označena polja usjeva i posijana polja |
| `danaHrane`, `skuhano`, `nasjeceno` | Zaliha hrane u danima, skuhani obroci i nasječeno drvo |
| `predmet:kljuc` | Komada u zalihi |
| `gradevina:kljuc` | Koliko ih stoji |
| `izradeno:recept` | Koliko je izrađeno |
| `znanje:kljuc`, `istrazeno` | 1 ako je istraženo i ukupan broj znanja |
| `strujaRadi`, `hladnjaca` | 1 ako mreža napaja uređaj i 1 ako hrana stoji na hladnom |
| `kabela`, `baterija` | Broj kabela i baterija |
| `pitomih`, `pitomaZivotinja:kljuc`, `zivotinjaUKraju:kljuc` | Pitome životinje, pitome te vrste i 1 ako vrsta ondje živi |
| `ulovljeno`, `ubijeno` | Ulovljene životinje i poraženi napadači |
| `napada`, `odbijenihNapada`, `prijetnja` | Napadi do sada, odbijeni i trenutačna jačina |
| `bogatstvo`, `trgovina`, `signal` | Bogatstvo kolonije, broj trgovina i sati odašiljanja |
| `odnos:frakcija` | Odnos (−100 do 100) |
| `zadataka`, `zarobljenika`, `otetih` | Otvoreni zadaci, zarobljenici i oteti kolonisti |
| `osnovanih`, `osvojenih` | Osnovana i osvojena naselja |
| `brojac:kljuc` | Vrijednost [brojača](#brojaci) |
| `ranjenih`, `vojnika` | Ranjeni ili onesviješteni i kolonisti u uzbuni |
| `neprijatelja`, `vatri` | Neprijatelji na karti i polja u plamenu |
| `godina` | Godina igre, od 1 |
| `slucajno` | Nasumičan broj od 0 do 100, npr. `"slucajno": [0, 25]` za četvrtinu slučajeva |

### pripovjedaci

| Polje | Opis |
|---|---|
| `naziv`, `oznaka` | Ime i kratka oznaka težine, npr. `"Nemilosrdan"` |
| `opis`, `citat`, `boja` | |
| `lice`, `slika` | Ugrađeno lice (0, 1 ili 2) ili vlastita slika |
| `ucestalost` | Učestalost događaja (0.2 do 5), 1 |
| `prijetnja` | Jačina napada (0 do 5), 1 |
| `mirnihDana` | Dana prije prvih nevolja (0 do 60), 6 |
| `steta` | Šteta koju neprijatelji nanose (0.05 do 3), 0.62 |
| `omjeri` | Koliko su česti pojedini događaji (0 do 20), npr. `{ "napad": 2, "pozar": 0 }` |

### frakcije

| Polje | Opis |
|---|---|
| `naziv`, `pripadnik`, `opis`, `boja` | `pripadnik` je naziv jednog člana, npr. `"Gusar"` |
| `odnos` | Početni odnos (−100 do 100), 0. Ispod −75 je neprijatelj, od 75 saveznik. |
| `neprijatelj` | da, trajni neprijatelj koji ne pregovara |
| `oruzja` | `[ { "oruzje": "luk", "tezina": 4, "odDana": 0 } ]` |
| `napadi` | `[ { "nacin": "juris", "tezina": 5, "odDana": 0 } ]`. Načini: `juris`, `okupljanje`, `opsada`, `kopaci`, `zaobilazak`. |
| `roba` | Čime trguje, popis predmeta |
| `brojnost`, `oklop`, `odDana` | Množitelj broja boraca (0.1 do 5), 1, oklop (0 do 1), 0 i najraniji dan napada |
| `odjeca` | Boje ljudi: `koza`, `kosa`, `rukavi`, `hlace`, `cipele`, `lezi`, `bojaTijela1`, `bojaTijela2`, `bojaGlave1`, `bojaGlave2` te crteži `tijelo` i `glava` |

```json
"oruzja": [ { "kljuc": "sablja", "naziv": "Sablja", "steta": 18, "domet": 1.6, "razmak": 1.4, "izgled": "sjecivo", "vrijednost": 40 } ],
"recepti": [ { "kljuc": "sablja", "radionica": "kovacnica", "ulaz": { "poluge": 12 }, "izlaz": { "sablja": 1 }, "rad": 14 } ],
"frakcije": [
  { "kljuc": "gusari", "naziv": "Crna jedra", "pripadnik": "Gusar", "opis": "Pljačkaju sve što pluta ili stoji.", "boja": "#5b5278", "neprijatelj": true, "oruzja": [ { "oruzje": "sablja", "tezina": 3 }, { "oruzje": "luk", "tezina": 2 } ], "napadi": [ { "nacin": "juris", "tezina": 4 }, { "nacin": "zaobilazak", "tezina": 2, "odDana": 12 } ], "odjeca": { "rukavi": "#3b3555", "hlace": "#5b3b50" } }
]
```

Naselja nove frakcije pojavljuju se i u postojećim svjetovima. Naselja se dodaju na kraju popisa, pa se postojeća ne pomiču.

### nacini_napada

Mijenja se samo `poruka` uz napad.

| Ključ | Ponašanje |
|---|---|
| `juris` | Ravno na naselje |
| `okupljanje` | Okupe se pa napadnu zajedno |
| `opsada` | Podižu tabor i gađaju minobacačima |
| `kopaci` | Probijaju se kroz zidove |
| `zaobilazak` | Obilaze kupole i zamke |

### zadaci

Zadatak iz moda rješava se kod kuće, bez putovanja. Pojavljuje se u **Upravljanje → Zadaci**.

| Polje | Opis |
|---|---|
| `naziv`, `opis` | `opis` može imati [mjere](#uvjeti): `"Ispečeno {brojac:kruh}"` |
| `tezina` | Koliko ga često nude frakcije (0 do 20), 1. Nula znači da ga pokreće samo učinak `zadatak`. |
| `pojava` | [Uvjeti](#uvjeti) da ga se ponudi |
| `cilj` | Uvjeti uz koje se zadatak sam ispuni |
| `predaj` | Predmeti koje igrač predaje gumbom **Predaj** |
| `rokDana` | (0.5 do 999), 10 |
| `nagrada` | Predmeti, npr. `{ "srebrnjak": 80 }` |
| `frakcija`, `odnos` | Tko ga zadaje i promjena odnosa (−100 do 100), 8 |
| `radi`, `istek` | [Koraci](#radnje) nakon uspjeha i kad rok prođe |

```json
"brojaci": [ { "kljuc": "posjeta", "naziv": "Posjeta" } ],
"zadaci": [
  { "kljuc": "gozba", "naziv": "Gozba za susjede", "opis": "Susjedi dolaze na večeru.", "predaj": { "fini_obrok": 6 }, "rokDana": 8, "nagrada": { "srebrnjak": 120 }, "odnos": 12, "radi": [ { "brojac": "posjeta", "dodaj": 1 } ] }
]
```

Ugrađene vrste: `dostava` (traže robu), `tabor` (napad na tabor odmetnika), `oslobadanje` (spašavanje osobe) i `ostava` (skrivena ostava). Njima se mijenja `naziv` i `tezina` (0 do 20). `roba` u zapisu `dostava` je popis onoga što frakcije traže:

```json
"zadaci": [
  { "mijenja": "dostava", "tezina": 3, "roba": { "dodaj": [ { "predmet": "mlijeko", "mnozitelj": 1 } ], "ukloni": [ { "predmet": "drvo" } ] } }
]
```

`mnozitelj` (0.05 do 20) mijenja traženu količinu, a `istrazivanje` je znanje koje kolonija mora imati.

### plijen

Sadržaj skrinja: `{ "mijenja": "skrinja", "predmeti": { "dodaj": [ { "predmet": "pivo", "kolicina": 6, "tezina": 1 } ] } }`. Ključevi: `skrinja`, `drevna_skrinja`.

### startovi

| Polje | Opis |
|---|---|
| `naziv`, `oznaka`, `opis`, `popis` | Oznaka je težina, npr. `"Težak"`, a popis objašnjava što igrač dobiva |
| `ljudi` | Preporučen broj (1 do 5), 3 |
| `hranaPoOsobi` | Suhih obroka po osobi (0 do 75), 10 |
| `predmeti` | Npr. `{ "drvo": 50, "povoji": 4 }` |
| `oruzja` | Redom po ljudima, npr. `["luk", "sake"]`. `sake` znači bez oružja. |
| `kakvocaOruzja`, `prsluk` | Kakvoća oružja od 0 (loša) preko 2 (obična) do 6 (znamenita), 2 i da, ako svi imaju prsluk |
| `ljubimci` | Npr. `["vjernjak", { "zivotinja": "mrkusa", "spol": "z" }]` |
| `znanja` | Već istražena znanja, npr. `["taljenje"]` |
| `istrazivanje` | Množitelj brzine istraživanja (0.1 do 5), 1 |
| `modul` | `false` znači bez modula i sanduka s opremom |
| `bezOdjece`, `ranjeni`, `rasuto` | da, za bez odjeće, lakše ozljede i razbacan teret |

### ciljevi

| Polje | Opis |
|---|---|
| `naziv`, `opis` | |
| `mjera`, `cilj` | [Mjera](#uvjeti) i vrijednost koju treba dosegnuti |
| `iza` | Ključ cilja nakon kojeg dolazi. Bez toga ide na kraj. |
| `pobjeda` | da, ispunjenjem ovog cilja igrač pobjeđuje |

```json
"ciljevi": [ { "kljuc": "zalihe", "naziv": "Skupi 300 drva", "opis": "Zima dolazi.", "mjera": "predmet:drvo", "cilj": 300, "iza": "drva" } ]
```

## Odjeljci: komponente i priča u koracima

### Komponente građevina

Ovo su polja u zapisu građevine. Ugrađene građevine imaju ista polja, pa ih možeš dodati bilo kojoj ili ugrađenoj oduzeti s `false`. Za ponašanje je važna komponenta, a ne ključ građevine.

| Polje | Što građevina postaje |
|---|---|
| `lezaj` | Ležaj za `1` ili `2` osobe |
| `stol`, `uzKrevet` | Stol za jelo i ormarić koji povećava udobnost susjednog ležaja |
| `stednjak` | Mjesto gdje kuhar sprema obroke od sirovina |
| `znanost` | Mjesto za istraživanje |
| `vrata`, `vrataObora`, `oznakaObora` | Vrata u zidu, vrata u ogradi i oznaka obora |
| `ognjiste` | Otvorena vatra: grije sobu i one koji su blizu vani |
| `pec` | Radionica koja uz to grije sobu, kao talionica |
| `grijalica`, `hladnjak` | `true` ili `{ "snaga": 200, "do": 21 }`. Rade uz struju. Snaga je 0 do 5000, a `do` temperatura (−60 do 60). |
| `svjetiljka` | Svijetli noću uz struju |
| `vjetrenjaca`, `suncanaPloca` | Struja od vjetra ili sunca. `true` ili množitelj (0.05 do 50). |
| `baterija` | `true` ili `{ "kapacitet": 200 }` (1 do 100000) |
| `trebaStruju` | Radionica radi samo dok ima struje |
| `skladiste` | Polica. `{ "hrpa": 3, "predmeti": ["drvo"] }`: koliko puta veća hrpa stane na polje (1 do 50), 1 i što se smije odlagati. Bez popisa prima sve. |
| `uzgoj` | Hidroponska kada |
| `bacva` | Vrenje sladovine u pivo |
| `zaklon` | `true` ili dio pogodaka koji prolazi (0.05 do 1), manje je bolje |
| `zamka` | `true` ili `{ "steta": 40, "raspon": 20 }` (0 do 500) |
| `kupola` | `true` ili `{ "oruzje": "dalekometac", "domet": 14, "vjestina": 10 }`. Sama gađa neprijatelje. Domet je 1.6 do 30, vještina 0 do 20. |
| `minobacac`, `radio`, `odasiljac`, `skener`, `busilica` | Kao istoimene ugrađene građevine |
| `igraUz`, `bacanje`, `uciVjestinu` | Uz `zabava`: igra se sjedeći uz građevinu, igra se bacanjem, i ključ [vještine](#vjestine) koja pritom raste |
| `kapsula`, `nalaz` | Uz `skrinja`: spavač iz kapsule, i broj nađenih predmeta, npr. `[1, 3]` |
| `animacija` | Ključ ugrađene građevine čiju animaciju koristi, npr. `"talionica"` |
| `smjer` | Uz `pod`: crtež se ne okreće nasumično |
| `napomena` | Tekst na kartici građevine, s [mjerama](#uvjeti) |

Sljedeće četiri rade same i mogu se slobodno spajati. Igrač takvu građevinu može isključiti gumbom na kartici.

**`obrada`** pretvara jedno u drugo bez radnika. Sastojke donose nosači.

| Polje | Opis |
|---|---|
| `ulaz`, `izlaz` | Predmeti po jednom krugu. Bez ulaza proizvodi stalno. |
| `sati` | Trajanje (0.05 do 2000), 6 |
| `najvise` | Staje kad u zalihi ima ovoliko prvog izlaza |
| `radi` | [Koraci](#radnje) nakon svakog kruga |

**`podrucje`** djeluje na sve u blizini.

| Polje | Opis |
|---|---|
| `domet`, `soba` | Polumjer (0.5 do 60), 5 i da, samo u istoj sobi |
| `misao` | [Misao](#misli) koju dobivaju kolonisti |
| `potrebe` | Promjena [potreba](#potrebe) na sat (−20 do 20), npr. `{ "zabava": 0.1 }` |
| `zdravlje` | Promjena zdravlja kolonista na sat (−10 do 10) |
| `stetaNeprijateljima` | Šteta na sat (0 do 1000) |

**`svakih`** ponavlja korake: `sati` (0.05 do 2000), 24, `trosi` (predmeti iz zalihe) i `radi`.

Sve tri primaju i uvjete rada: `struja` (da, treba struju; dodaj i `trosi` građevini), `toplina` (raspon, npr. `[5, 35]`), `krov` (`true` samo pod krovom, `false` samo pod nebom) i `uvjeti`. Mogu biti i popis, npr. dvije obrade na istoj građevini.

**`gorivo`** građevina bez njega ne radi: `{ "predmet": "drvo", "satiPoKomadu": 2, "spremnik": 20 }`. Vrijedi za `proizvodi`, `grije`, `svjetlo`, `kupola`, radionice i gornje tri. Jedan komad traje 0.05 do 999 sati, spremnik prima 1 do 500.

```json
"predmeti": [ { "kljuc": "brasno", "naziv": "Brašno", "genitiv": "brašna", "izgled": "sijeno", "boja": "#fff3d6" } ],
"gradevine": [
  { "kljuc": "mlin", "naziv": "Mlin", "kartica": "farma", "velicina": [2, 3], "okretanje": true, "cijena": { "drvo": 40 }, "rad": 14, "izgled": "radni_stol", "obrada": { "ulaz": { "povrce": 10 }, "izlaz": { "brasno": 6 }, "sati": 4, "najvise": 60 } },
  { "kljuc": "agregat", "naziv": "Agregat na drva", "kartica": "struja", "cijena": { "poluge": 10, "sklop": 1 }, "izgled": "baterija", "boja": "#ffb27d", "proizvodi": 10, "gorivo": { "predmet": "drvo", "satiPoKomadu": 1, "spremnik": 40 } },
  { "kljuc": "polica", "naziv": "Polica", "kartica": "dom", "velicina": [2, 1], "okretanje": true, "cijena": { "drvo": 12 }, "izgled": "stol", "skladiste": { "hrpa": 3 } }
]
```

### komponente

Vlastita komponenta je imenovani skup polja koji možeš dati mnogim građevinama, predmetima ili životinjama, i iz drugih modova. Sadrži `naziv`, `opis`, `parametri` (zadane vrijednosti) i bilo koja polja te vrste. Vrijednost `"$ime"` zamjenjuje se parametrom.

```json
"brojaci": [ { "kljuc": "kruh", "naziv": "Ispečeno" } ],
"misli": [ { "kljuc": "miris", "naziv": "Miris kruha", "raspolozenje": 2, "sati": 2 } ],
"komponente": [
  { "kljuc": "pekara", "naziv": "Pekara", "parametri": { "komada": 4, "trajanje": 3 }, "pec": true, "obrada": { "ulaz": { "povrce": 12 }, "izlaz": { "obrok": "$komada" }, "sati": "$trajanje", "radi": [ { "brojac": "kruh", "dodaj": 1 } ] }, "podrucje": { "domet": 5, "misao": "miris" }, "napomena": "Ispečeno: {brojac:kruh}" }
],
"gradevine": [
  { "kljuc": "krusna_pec", "naziv": "Krušna peć", "cijena": { "kamen": 30 }, "izgled": "talionica", "komponente": ["pekara"] },
  { "mijenja": "talionica", "komponente": { "pekara": { "komada": 2, "trajanje": 8 } } }
]
```

`komponente` je popis ključeva ili objekt s parametrima. Komponenta drugog moda: `"id_moda:kljuc"`. Ako građevina isto polje ima sama, vrijedi njezino, a `obrada`, `podrucje` i `svakih` iz više komponenti se zbrajaju.

### brojaci

Broj koji mod pamti u spremljenoj igri. Polja: `naziv`, `pocetno` (0), `najmanje`, `najvise` i `kolonija` (da, svaka kolonija ima svoj; inače je zajednički cijelom svijetu). Mijenja ga učinak `{ "brojac": "dug", "dodaj": -5 }`, a čita mjera `brojac:dug` u uvjetima i tekstu.

### okidaci

Pokreću korake kad se nešto dogodi.

| Polje | Opis |
|---|---|
| `naziv` | |
| `uvjeti` | [Uvjeti](#uvjeti). Bez `na` provjeravaju se stalno i okidač se pokreće kad postanu ispunjeni. |
| `na` | Događaj igre, vidi niže |
| `radi` | [Koraci](#radnje) |
| `jednom` | da, samo jednom po igri, `true` |
| `razmakSati` | Smije se ponoviti nakon toliko sati |

`na` može biti `dan` (svaki novi dan), `napad`, `napadOdbijen`, `smrt`, `dolazak` (novi kolonist), `zadatak` (obavljen) te `gradnja:kljuc`, `izrada:recept`, `istrazeno:kljuc` i `dogadaj:kljuc`. Zadnja četiri bez ključa vrijede za sve.

### Izbori

Događaj s poljem `izbori` otvara prozor u kojem igrač odlučuje. Vrijeme pritom stoji. Isto može i korak `{ "izbor": { "naslov": "…", "tekst": "…", "izbori": [ … ] } }`.

| Polje izbora | Opis |
|---|---|
| `naziv`, `opis` | Tekst gumba i objašnjenje ispod |
| `trosi` | Cijena iz zalihe |
| `uvjeti`, `sakrij` | Kad se može odabrati. Uz `sakrij` se inače i ne vidi. |
| `radi`, `poruka` | [Koraci](#radnje) i poruka |
| `sansa` | Vjerojatnost uspjeha (0 do 1) |
| `inace`, `porukaInace` | Ako ne uspije |

Dodatni koraci: `{ "cekaj": 24, "radi": [ … ] }` izvodi se nakon toliko sati (i nakon učitavanja igre), a `{ "slucajno": [ { "tezina": 3, "radi": [ … ] }, { "tezina": 1, "radi": [ … ] } ] }` bira jednu granu.

```json
"brojaci": [ { "kljuc": "dug", "naziv": "Dug" } ],
"dogadaji": [
  { "kljuc": "putnik", "naslov": "Umorni putnik", "poruka": "Putnik moli hranu i konak. Dug prema kraju: {brojac:dug}.", "tezina": 1, "odDana": 3, "izbori": [
    { "naziv": "Ugosti ga", "trosi": { "obrok": 2 }, "radi": [ { "brojac": "dug", "dodaj": 1 }, { "cekaj": 72, "radi": [ { "predmet": "srebrnjak", "kolicina": 60 }, { "poruka": "Putnik je poslao zahvalu." } ] } ], "poruka": "Putnik je zahvalan." },
    { "naziv": "Traži da radi", "sansa": 0.5, "radi": [ { "predmet": "drvo", "kolicina": 40 } ], "inace": [ { "uzmi": { "drvo": 15 } } ], "porukaInace": "Putnik je noću otišao s drvom." },
    { "naziv": "Otjeraj ga", "radi": [ { "brojac": "dug", "postavi": 0 } ] } ] }
],
"okidaci": [
  { "kljuc": "ugled", "uvjeti": { "brojac:dug": 3 }, "radi": [ { "poruka": "Kraj govori o vašoj dobroti." }, { "kolonist": true } ] },
  { "kljuc": "prva_vjetrenjaca", "na": "gradnja:vjetrenjaca", "radi": [ { "odnos": 5, "frakcija": "zora" } ] }
]
```

## Odjeljci: izgled, zvuk i tekst

### crtezi

Mijenja izgled postojećeg crteža ili dodaje novi, koji zatim koristiš u poljima `izgled`, `faze` i `odjeca`. Polja su `izgled`, `boja` i `slika`, kao i drugdje.

```json
"crtezi": [
  { "mijenja": "stablo", "boja": "#e07b39" },
  { "mijenja": "kamen", "izgled": "gromada" },
  { "kljuc": "plavi_stol", "izgled": "stol", "boja": "#6fa8dc" }
]
```

`mijenja` djeluje svuda gdje se taj crtež koristi. Ljudi, sjene i dijelovi strojeva također su crteži, pa ih mijenjaj oprezno.

### zvukovi

Ugrađeni zvukovi nastaju iz slojeva. `jacina` (0 do 4), 1 vrijedi za cijeli zvuk.

| Polje sloja | Opis |
|---|---|
| `ton` | `sinus`, `trokut`, `kvadrat` ili `pila` |
| `sum` | Umjesto tona šum kroz filtar: `nisko`, `visoko` ili `pojas` |
| `visina`, `do` | Frekvencija u Hz (20 do 12000) i frekvencija do koje klizi |
| `trajanje`, `kasni` | Sekundi (0.01 do 6) i odgoda početka (0 do 6) |
| `jacina`, `ostrina` | (0 do 4), 0.5 i oštrina filtra (0.1 do 30), 1 |
| `slucajno`, `pomak` | da, visina se svaki put malo razlikuje, i stalni dodatak visini u Hz |

U osnovnom sadržaju stoje i engleski nazivi (`sine`, `lowpass` i slično), koji vrijede jednako.

Umjesto slojeva možeš dati `uzorak`: `"data:audio/mpeg;base64,..."` (MP3, OGG ili WAV), najviše oko 2 MB.

```json
"zvukovi": [
  { "mijenja": "sjeca", "jacina": 0.6 },
  { "kljuc": "zvono", "slojevi": [ { "ton": "sinus", "visina": 880, "trajanje": 1.2, "jacina": 0.6 }, { "ton": "sinus", "visina": 1320, "trajanje": 0.8, "jacina": 0.3, "kasni": 0.02 } ] }
],
"dogadaji": [ { "kljuc": "zvono", "poruka": "Netko zvoni na uzbunu.", "zvuk": "zvono" } ]
```

### glazba

Objekt s ljestvicama u polutonovima (najmanje tri broja): `dan`, `noc`, `rat` i `korijeni` akorda. Npr. `"glazba": { "noc": [0, 2, 3, 7, 8] }`.

### popisi

Objekt s popisima imena: `imena` (kolonisti), `imenaZivotinja`, `naselja`, `umjetnine` i `umjetnineSImenom` (nastavak iza imena kolonista). Cijeli popis ili `dodaj` i `ukloni`.

```json
"popisi": { "naselja": { "dodaj": ["Sirovac"] }, "imenaZivotinja": ["Bijela", "Šarena"] }
```

### pomoc i vodic

`pomoc` su stavke izbornika Pomoć: `naslov` i `tekst`. `vodic` su koraci pri prvoj igri: `tekst`, `uvjeti` nakon kojih je korak gotov i `pokazi` (CSS oznaka gumba koji treperi).

### kakvoce, dojmovi, dresure

| Odjeljak | Polja |
|---|---|
| `kakvoce` | `naziv` i množitelji `steta`, `oklop`, `ljepota` |
| `dojmovi` (sobe) | `naziv`, `raspolozenje` i `bodova` potrebnih za taj dojam. Mogu se i dodavati, a slažu se po bodovima. |
| `dresure` | `naziv` i `razina` potrebna da ju životinja nauči |

### tekstovi

Mijenja bilo koji tekst igre. Ključ je točan hrvatski izvornik, a vrijednost novi tekst ili tekst po jezicima:

```json
"tekstovi": { "Glad": "Prazan želudac", "Nova igra": { "hr": "Novi život", "en": "New life" } }
```

Oznake poput `{0}` mjesta su za ime ili broj i moraju ostati u tekstu. Sve izvornike sadrži odjeljak `tekstovi` u datoteci koju daje gumb **Preuzmi osnovni sadržaj**.

## Odjeljci: sučelje

Sve što mod doda radi dodirom i mišem. Ugrađeni gumbi, kartice i izbornici dolaze istim putem, pa ih možeš mijenjati, preslagivati i uklanjati.

### Radnje

Polje `akcija` (i `radi`) kaže što se događa. Vrijednost je jedan korak ili popis koraka:

| Korak | Što radi |
|---|---|
| `"upravljanje"` | Pokreće radnju iz odjeljka `akcije`, ugrađenu ili tvoju |
| `"prozor:kljuc"` | Otvara prozor |
| `"kartica:kljuc"`, `"kartica_naredbi:kljuc"` | Otvara karticu izbornika Gradi ili Naredi |
| `"naredba:kljuc"`, `"gradevina:kljuc"`, `"usjev:kljuc"` | Uzima taj alat u ruku |
| `"upravljanje:kljuc"`, `"istrazivanje:kljuc"` | Otvara karticu u Upravljanju ili znanje u stablu |
| `"dogadaj:kljuc"`, `"zvuk:kljuc"` | Pokreće događaj ili zvuk |
| `{ "poruka": "Vode ima {predmet:voda}." }` | Kratka poruka |
| `{ "predmet": "drvo", "kolicina": 10 }` | Bilo koji učinak iz tablice učinaka [događaja](#dogadaji) |
| `{ "uvjeti": { "dan": 10 }, "onda": [ … ], "inace": [ … ] }` | Grananje |
| `cekaj`, `slucajno`, `izbor` | Odgoda, nasumična grana i odluka igrača, vidi [Izbori](#izbori) |

Sadržaj drugog moda: `"prozor:id_moda:kljuc"`.

### Tekst s brojkama

U poljima `tekst`, `poruka` i u sadržaju prozora vitičaste zagrade sadrže [mjeru](#uvjeti): `"Voda {predmet:voda}, dan {dan}"`.

### Redoslijed

Polje `iza` seli stavku iza navedene: `"iza": "dom"`. Prazan tekst `""` seli ju na početak. Imaju ga kartice, grane, istraživanja, kartice naredbi, upravljanje, izbornik, gumbi i HUD.

### akcije

| Polje | Opis |
|---|---|
| `naziv` | |
| `radi` | Koraci |
| `uvjeti`, `nedostaje` | [Uvjeti](#uvjeti) i poruka kad nisu ispunjeni |
| `trosi` | Što se uzima iz zalihe, npr. `{ "drvo": 5 }`. Bez dovoljno zalihe radnja se ne izvodi. |
| `poruka` | Poruka nakon izvođenja |

Ugrađene: `gradi`, `naredi`, `upravljanje`, `istrazivanje`, `srediste`, `mreza`, `minikarta`, `planet`, `stanka`, `pauza`, `brzina1`, `brzina2`, `brzina3`, `uzbuna`, `dnevnik`, `spremi`, `zatvori`, `nastavi`, `nova_igra`, `spremljene_igre`, `modovi`, `postavke`, `jezik`, `pomoc`, `glavni_izbornik`. Ako ugrađenoj zadaš `radi`, mijenja se svuda gdje se koristi.

### naredbe

Kolonisti izvršavaju naredbu na svakom označenom polju.

| Polje | Opis |
|---|---|
| `naziv`, `opis`, `ikona` | |
| `kartica` | [Kartica](#kartice_naredbi), `naredbe`. Prazan tekst ju skriva iz izbornika. |
| `cilj` | Na čemu se smije zadati, vidi niže |
| `posao`, `vjestina` | Tko ju obavlja, `gradnja`, i vještina koja ubrzava rad. Bez vještine uzima se ona koja pripada poslu. |
| `trajanje` | Sekundi rada (0.1 do 600), 4 |
| `daje` | Predmeti koji nastaju na polju |
| `ukloni` | da, uklanja cilj: objekt, građevinu, predmet, pod ili stijenu |
| `postaje`, `sagradi` | Ključ objekta ili građevine koja zatim ondje stoji |
| `radi` | [Koraci](#radnje) kad je posao gotov. Učinci djeluju na to polje i tog kolonista. |
| `istrazivanje` | Potrebno znanje |
| `boja` | Boja oznake na karti |
| `gumb` | Tekst gumba kad igrač dodirne prikladno polje. Inače vrijedi naziv. |
| `stanje` | Što piše na kartici kolonista dok radi, npr. `"Potkresuje"` |
| `nemaCilja` | Poruka kad u pravokutniku nema cilja |
| `zvuk` | Zvuk rada |

`cilj` sadrži jedno ili više polja, a dovoljno je da odgovara jedno:

| Cilj | Vrijednost |
|---|---|
| `objekti`, `gradevine`, `predmeti`, `podovi` | Popis ključeva ili `"svi"` |
| `tla` | Slobodno tlo tih vrsta, npr. `["trava", "zemlja"]` |
| `stijena`, `zid` | `true` |
| `prazno` | `true`, bilo koje slobodno polje |

Ugrađene: `sjeca`, `rudarenje`, `berba`, `lov`, `pripitomi`, `skladiste`, `rastavljanje`, `ponistavanje`. Njima se mijenjaju `naziv`, `opis`, `ikona`, `boja` i `kartica`, a sve osim poništavanja mogu se ukloniti ili zamijeniti. Ako ukloniš npr. `sjeca`, kolonisti i dalje sami sijeku stabla na mjestu gradnje.

```json
"naredbe": [
  { "kljuc": "potkresi", "naziv": "Potkresi", "opis": "Prevuci preko stabala", "ikona": "sjeca", "boja": "#8fdcb8", "cilj": { "objekti": ["lipolist", "plava_jela"] }, "posao": "sjeca", "trajanje": 5, "daje": { "drvo": 2 }, "stanje": "Potkresuje stablo", "nemaCilja": "Ovdje nema stabala." },
  { "kljuc": "posadi", "naziv": "Posadi jelu", "kartica": "polja", "cilj": { "tla": ["trava", "zemlja"] }, "posao": "uzgoj", "trajanje": 6, "postaje": "plava_jela" }
]
```

### kartice_naredbi

Kartice izbornika Naredi. Polja: `naziv` (najviše 16 znakova), `naredbe` (popis naredbi, usjeva ili građevina), `usjevi` (da, dodaje sve otkrivene usjeve) i `iza`. Ugrađene: `naredbe`, `polja`.

### prozori

Polja: `naziv` i `sadrzaj`, popis dijelova odozgo prema dolje. Svaki dio može imati `uvjeti`.

| Dio | Opis |
|---|---|
| `{ "naslov": "Izvori" }`, `{ "tekst": "…" }` | |
| `{ "redak": "Voda", "vrijednost": "{predmet:voda}" }` | Naziv lijevo, vrijednost desno |
| `{ "traka": "Zaliha", "mjera": "predmet:voda", "od": 50 }` | Traka napretka |
| `{ "predmeti": ["drvo", "voda"] }` | Zaliha tih predmeta. `"svi"` prikazuje sve što kolonija ima. |
| `{ "nalozi": ["poluge"] }` | Nalozi za te recepte s gumbima − i + |
| `{ "kolonisti": true }` | Popis kolonista, dodir otvara osobu |
| `{ "slika": "data:image/png;base64,…" }` | |
| `{ "gumb": "Uzmi vodu", "akcija": "dar", "istaknuto": true }` | Gumb. Prozor se nakon radnje osvježi. |

Ugrađeni: `pomoc`, `dnevnik`, `postavke`, `spremljene_igre`, `jezik`. Ako im s `mijenja` daš `sadrzaj`, on se dodaje na dno. `zamjenjuje` ih mijenja cijele (osim postavki).

### upravljanje

Kartice prozora Upravljanje. Polja: `naziv`, `sadrzaj` (kao kod prozora) i `iza`. Ugrađene: `poslovi`, `nalozi`, `zivotinje`, `frakcije`, `zadaci`. I njima `sadrzaj` dodaje dio na dno.

### izbornik

Stavke glavnog izbornika i stanke.

| Polje | Opis |
|---|---|
| `naziv`, `akcija`, `iza` | |
| `mjesto` | `glavni` ili `stanka`, `stanka` |
| `istaknuto` | da, zeleni gumb |
| `uvjeti` | Kad se vidi |

Ugrađene: `nastavi`, `nova_igra`, `spremljene_igre`, `modovi`, `postavke`, `jezik`, `stanka_nastavi`, `stanka_planet`, `stanka_spremanje`, `stanka_postavke`, `stanka_pomoc`, `stanka_izlaz`. Ne mogu se ukloniti `modovi`, `postavke` i `stanka_nastavi`.

### gumbi

| Polje | Opis |
|---|---|
| `naziv`, `kratko` | Puni naziv i kraći tekst na gumbu |
| `ikona` | Kao kod [građevina](#izgled) |
| `mjesto` | `desno` (uz minimapu), `dolje` (red iznad Naredi i Gradi), `gradevina` ili `kolonist` (na njihovoj kartici), `desno` |
| `gradevine` | Uz `mjesto` `gradevina`: na kojima se vidi |
| `akcija`, `uvjeti`, `iza` | Kad uvjeti ne vrijede, gumb se ne vidi |
| `tocka` | [Uvjeti](#uvjeti) uz koje gumb ima crvenu točku |

Gumbi koji ne stanu na zaslon sele se pod gumb **Više**. Ugrađeni: `izbornik`, `minikarta`, `upravljanje`, `istrazivanje`, `srediste`, `mreza`, `planet`, `naredi`, `gradi`. Mijenjaju im se `naziv`, `ikona`, `iza`, a onima desno i `mjesto` u `dolje`. `izbornik` se ne može ukloniti.

### hud

Podaci na zaslonu dok igra traje.

| Polje | Opis |
|---|---|
| `tekst` | Npr. `"Voda {predmet:voda}"` |
| `mjesto` | `lijevo` ili `gore`, `lijevo` |
| `boja`, `uvjeti`, `iza` | |
| `akcija` | Što se dogodi dodirom |
| `predmeti` | Samo za `zalihe`: koje količine redak prikazuje, npr. `{ "dodaj": ["poluge"] }` |

Ugrađeni: `sat`, `dan`, `temperatura`, `kolonisti`, `zalihe`, `cilj`, `minikarta`. Mogu se ukloniti, preslagati, a `zalihe` i dopuniti.

### precaci

Polja: `naziv`, `tipka` i `akcija`. Tipka je slovo (`"B"`), brojka, naziv koda (`"F2"`, `"Space"`, `"Comma"`) ili s dodatkom: `"Shift+B"`, `"Ctrl+B"`, `"Alt+B"`. Strelice, W, A, S, D i Escape pripadaju igri. Prečac čija radnja nema svoj gumb sam se pojavljuje pod **Više**, pa radi i na mobitelu. Ugrađeni: `pauza`, `brzina1`, `brzina2`, `brzina3`.

Cijeli primjer sučelja:

```json
"predmeti": [ { "kljuc": "voda", "naziv": "Voda", "genitiv": "vode", "izgled": "mlijeko", "boja": "#8fc7f2" } ],
"akcije": [ { "kljuc": "crpi", "naziv": "Crpi vodu", "trosi": { "drvo": 2 }, "radi": [ { "predmet": "voda", "kolicina": 10 }, "zvuk:uspjeh" ], "poruka": "Vode ima {predmet:voda}." } ],
"prozori": [ { "kljuc": "vodovod", "naziv": "Vodovod", "sadrzaj": [ { "traka": "Zaliha vode", "mjera": "predmet:voda", "od": 100 }, { "gumb": "Crpi vodu", "akcija": "crpi" } ] } ],
"gumbi": [ { "kljuc": "vodovod", "naziv": "Vodovod", "ikona": "M12 3c5 6 6 9 6 12a6 6 0 0 1-12 0c0-3 1-6 6-12z", "akcija": "prozor:vodovod", "iza": "minikarta" } ],
"hud": [ { "kljuc": "voda", "tekst": "Voda {predmet:voda}", "akcija": "prozor:vodovod" } ],
"upravljanje": [ { "kljuc": "voda", "naziv": "Voda", "iza": "nalozi", "sadrzaj": [ { "redak": "U zalihi", "vrijednost": "{predmet:voda}" } ] } ],
"izbornik": [ { "kljuc": "vodovod", "naziv": "Vodovod", "iza": "stanka_nastavi", "akcija": "prozor:vodovod" } ],
"precaci": [ { "kljuc": "vodovod", "naziv": "Vodovod", "tipka": "V", "akcija": "prozor:vodovod" } ]
```

## Pravila igre: postavke i konstante

### postavke

Najčešća pravila cijele igre. Množitelji: 1 je bez promjene, 2 dvostruko, 0.5 upola. Množitelji više modova se množe.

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

### konstante

Sve ostale brojke pravila, njih više od 1300, složene su u skupine. Navedi samo one koje mijenjaš:

```json
"konstante": {
  "borba": { "pogodak": 0.75, "zdravljeKolonista": 70 },
  "napad": { "najviseBoraca": 40 },
  "naselja": { "poFrakciji": 6 }
}
```

Raspon ovdje nije ograničen, pa mijenjaj postupno. Cijeli popis sa sadašnjim vrijednostima je [na kraju dokumenta](#popis-konstanti). Skupine `planet` i `karta` vrijede za nove svjetove i karte.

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

Vrijednosti služe i kao mjerilo za ravnotežu tvojeg moda. Potpune zapise daje gumb **Preuzmi osnovni sadržaj** u izborniku Modovi. Polja `sloj`, `stalno` i `covjek` ondje su interna, pa ih ne piši u mod.

### Predmeti

| Ključ | Naziv | Vrijednost | Hrana | Kvari se (dana) | Ostalo |
|---|---|---|---|---|---|
| `drvo` | Drvo | 0.6 |  |  |  |
| `kamen` | Kamen | 0.5 |  |  |  |
| `zeljezo` | Željezo | 2 |  |  | nalazište |
| `bakar` | Bakar | 2 |  |  | nalazište |
| `lumenit` | Lumenit | 9 |  |  | nalazište |
| `obrok` | Obrok | 5 | 0.5 | 5 | stočna hrana 0.5 |
| `bobice` | Bobice | 0.5 | 0.06 | 6 | stočna hrana 0.06 |
| `povrce` | Povrće | 0.6 | 0.05 | 14 | stočna hrana 0.06 |
| `poluge` | Željezne poluge | 4 |  |  |  |
| `zica` | Bakrena žica | 2.5 |  |  |  |
| `sklop` | Sklopovi | 22 |  |  |  |
| `vlakno` | Laneno vlakno | 1.5 |  |  |  |
| `ogrtac` | Topli ogrtač | 34 |  |  |  |
| `suhi_obrok` | Suhi obroci | 6 | 0.5 |  | stočna hrana 0.5 |
| `meso` | Meso | 0.6 | 0.05 | 3.5 | stočna hrana 0.07 |
| `povoji` | Povoji | 8 |  |  | lijek 0.12 |
| `luk` | Luk | 18 |  |  | oružje |
| `iskrometac` | Iskrometač | 70 |  |  | oružje |
| `srebrnjak` | Srebrnjaci | 1 |  |  |  |
| `kaciga` | Kovana kaciga | 34 |  |  | oklop glava 0.5 |
| `prsluk` | Pločasti prsluk | 46 |  |  | oklop tijelo 0.5 |
| `teski_oklop` | Teški oklop | 105 |  |  | oklop tijelo 0.85 |
| `sjecivo` | Sječivo | 30 |  |  | oružje |
| `koplje` | Koplje | 20 |  |  | oružje |
| `samostrel` | Samostrel | 28 |  |  | oružje |
| `rasprsivac` | Raspršivač | 44 |  |  | oružje |
| `dalekometac` | Dalekometac | 95 |  |  | oružje |
| `brzopalac` | Brzopalac | 62 |  |  | oružje |
| `prasak_boce` | Prasak-boce | 26 |  |  | oružje |
| `granate` | Granate | 9 |  |  |  |
| `koza` | Koža | 1.6 |  |  |  |
| `odjeca` | Jednostavna odjeća | 16 |  |  |  |
| `sijeno` | Sijeno | 0.4 |  |  | stočna hrana 0.06 |
| `hmelj` | Hmelj | 1.3 |  |  | stočna hrana 0.05 |
| `pivo` | Pivo | 9 |  |  |  |
| `ljekovito_bilje` | Ljekovito bilje | 7 |  |  | lijek 0.2 |
| `mlijeko` | Mlijeko | 1.2 | 0.05 | 4 |  |
| `vuna` | Vuna | 2.4 |  |  |  |
| `jaja` | Jaja | 1.6 | 0.06 | 12 |  |
| `fini_obrok` | Fini obrok | 12 | 0.5 | 5 |  |
| `raskosni_obrok` | Raskošni obrok | 22 | 0.6 | 5 |  |
| `stocna_smjesa` | Stočna smjesa | 0.9 |  |  | stočna hrana 0.08 |
| `sladovina` | Sladovina | 3 |  |  |  |
| `drvena_noga` | Drvena noga | 8 |  |  | proteza noga 0.55 |
| `drvena_ruka` | Drvena ruka | 8 |  |  | proteza ruka 0.5 |
| `zglobna_noga` | Zglobna noga | 70 |  |  | proteza noga 0.85 |
| `zglobna_ruka` | Zglobna ruka | 70 |  |  | proteza ruka 0.85 |
| `lumenitna_noga` | Lumenitna noga | 220 |  |  | proteza noga 1.25 |
| `lumenitna_ruka` | Lumenitna ruka | 220 |  |  | proteza ruka 1.25 |
| `lumenitno_oko` | Lumenitno oko | 180 |  |  | proteza oko 1.25 |
| `lijekovi` | Lijekovi | 16 |  |  | lijek 0.34 |
| `mali_kip` | Mali kip | 45 |  |  | kip |
| `kameni_kip` | Kameni kip | 120 |  |  | kip |
| `lumenitni_kip` | Lumenitni kip | 320 |  |  | kip |

Skupine: `zivotinjsko`, `biljno`.

### Oružja

| Ključ | Naziv | Šteta | Domet | Razmak (s) | Eksplozija |
|---|---|---|---|---|---|
| `sake` | Gole ruke | 6 | 1.6 | 1.4 |  |
| `toljaga` | Toljaga | 9 | 1.6 | 1.5 |  |
| `sjecivo` | Sječivo | 15 | 1.6 | 1.5 |  |
| `koplje` | Koplje | 13 | 1.95 | 1.45 |  |
| `samostrel` | Samostrel | 19 | 13 | 3 |  |
| `rasprsivac` | Raspršivač | 23 | 7 | 2.3 |  |
| `dalekometac` | Dalekometac | 32 | 20 | 4.2 |  |
| `brzopalac` | Brzopalac | 9 | 11.5 | 0.85 |  |
| `prasak_boce` | Prasak-boce | 30 | 9.5 | 4.6 | 1.8 |
| `luk` | Luk | 11 | 11 | 2.1 |  |
| `iskrometac` | Iskrometač | 17 | 14 | 1.8 |  |
| `kupola` | Kupola | 10 | 13 | 0.9 |  |
| `kljove` | prirodno | 12 | 1.7 | 1.8 |  |
| `ugriz` | prirodno | 8 | 1.6 | 1.3 |  |
| `celjusti` | prirodno | 9 | 1.6 | 1.1 |  |
| `mlat` | prirodno | 21 | 1.9 | 1.9 |  |
| `rogovi` | prirodno | 26 | 2 | 1.8 |  |

### Građevine

| Ključ | Naziv | Kartica | Cijena | Rad | Istraživanje | Izdržljivost | Svojstva |
|---|---|---|---|---|---|---|---|
| `drveni_zid` | Drveni zid | dom | drvo 4 | 3 |  | 70 |  |
| `kameni_zid` | Kameni zid | dom | kamen 4 | 5 |  | 170 |  |
| `vrata` | Vrata | dom | drvo 10 | 5 |  | 60 |  |
| `lezaj` | Ležaj | dom | drvo 14 | 6 |  |  | kakvoća |
| `ognjiste` | Ognjište | dom | drvo 8 | 3 |  |  |  |
| `stednjak` | Štednjak | dom | kamen 20 | 9 |  |  | radionica; kuhinja; ljepota −1.5 |
| `stol` | Stol | dom | drvo 12 | 5 |  |  | ljepota 0.6; kakvoća |
| `cvjetnjak` | Cvjetnjak | ukras | drvo 6 | 4 |  |  | ljepota 4 |
| `radni_stol` | Radni stol | rad | drvo 25 | 8 |  |  | radionica; ljepota −1 |
| `istrazivacki_stol` | Istraživački stol | rad | drvo 20, kamen 10 | 8 |  |  |  |
| `odasiljac` | Odašiljač |  | poluge 40, zica 60, sklop 12, lumenit 30 | 40 | `signal` |  | troši 8 |
| `talionica` | Talionica | rad | kamen 40, drvo 10 | 12 | `taljenje` |  | radionica; ljepota −3 |
| `kabel` | Kabel | struja | zica 1 | 0.8 | `elektrika` |  |  |
| `vjetrenjaca` | Vjetrenjača | struja | drvo 20, poluge 6, sklop 2 | 14 | `elektrika` |  |  |
| `svjetiljka` | Svjetiljka | struja | poluge 2, zica 2 | 3 | `elektrika` |  | troši 1 |
| `grijalica` | Grijalica | struja | poluge 6, sklop 1 | 6 | `klima` |  | troši 5 |
| `rashladnik` | Rashladnik | struja | poluge 8, sklop 2 | 8 | `klima` |  | troši 5; ljepota −1 |
| `suncana_ploca` | Sunčana ploča | struja | poluge 8, sklop 2, lumenit 6 | 10 | `sunce` |  |  |
| `kovacnica` | Kovačnica | rad | kamen 30, poluge 6 | 11 | `kovanje` | 110 | radionica; ljepota −3 |
| `zamka` | Šiljasta zamka | obrana | drvo 12 | 5 |  | 30 |  |
| `minobacac` | Minobacač | obrana | poluge 18, sklop 3, kamen 10 | 18 | `topnistvo` | 90 |  |
| `radiostanica` | Radiostanica | struja | poluge 10, sklop 4 | 12 | `elektrika` | 60 | troši 1 |
| `vrece` | Vreće s pijeskom | obrana | kamen 3 | 2.5 |  | 60 |  |
| `kupola` | Kupola | obrana | sklop 3, poluge 12 | 12 | `obrana` | 120 | troši 3 |
| `baterija` | Baterija | struja | zica 8, sklop 2, lumenit 4 | 8 | `sunce` |  | ljepota −1 |
| `ograda` | Ograda | farma | drvo 1 | 1 |  | 20 |  |
| `vrata_obora` | Vrata obora | farma | drvo 4 | 2 |  | 25 |  |
| `oznaka_obora` | Oznaka obora | farma | drvo 6 | 2 |  | 20 | ljepota −1 |
| `pivovara` | Pivovara | farma | drvo 30, poluge 6 | 12 | `pivarstvo` |  | radionica; kuhinja; ljepota −1 |
| `bacva` | Bačva | farma | drvo 18, poluge 1 | 7 | `pivarstvo` |  | ljepota −0.5 |
| `hidroponska_kada` | Hidroponska kada | farma | poluge 6, sklop 1 | 7 | `hidroponija` |  | troši 1 |
| `bracni_krevet` | Bračni krevet | dom | drvo 26 | 9 |  |  | ljepota 1.5; kakvoća |
| `daske` | Daske | ukras | drvo 3 | 1.2 |  |  | pod 1.1 |
| `kamene_ploce` | Kamene ploče | ukras | kamen 4 | 2 |  |  | pod 1.6 |
| `tepih` | Tepih | ukras | vlakno 5 | 2 | `uredenje` |  | pod 2.4 |
| `mozaik` | Mozaik | ukras | kamen 4, lumenit 1 | 4 | `uredenje` |  | pod 4 |
| `stolac` | Stolac | dom | drvo 10 | 5 |  |  | udobnost 0.62; ljepota 0.6; kakvoća |
| `fotelja` | Fotelja | dom | drvo 12, vlakno 14 | 9 | `uredenje` |  | udobnost 0.86; ljepota 2; kakvoća |
| `nocni_ormaric` | Noćni ormarić | dom | drvo 10 | 5 |  |  | ljepota 1.2; kakvoća |
| `baklja` | Baklja | dom | drvo 8 | 3 |  |  | ljepota 1; svjetlo |
| `sah` | Šahovski stol | ukras | drvo 22 | 9 |  |  | zabava 1.1; ljepota 2; kakvoća |
| `potkove` | Meta za potkove | ukras | drvo 10 | 4 |  |  | zabava 0.95 |
| `biljar` | Biljar | ukras | drvo 40, vlakno 20, poluge 8 | 20 | `uredenje` | 90 | zabava 1.35; ljepota 4; kakvoća |
| `ekran` | Ekran | ukras | drvo 10, sklop 4, poluge 4 | 12 | `elektrika` |  | troši 2; zabava 1.25; ljepota 1.5 |
| `mali_kip` | Mali kip | ukras | mali_kip 1 | 1.5 |  |  | ljepota 9 |
| `kameni_kip` | Kameni kip | ukras | kameni_kip 1 | 2 |  | 120 | ljepota 20 |
| `lumenitni_kip` | Lumenitni kip | ukras | lumenitni_kip 1 | 2.5 |  | 150 | ljepota 42 |
| `kiparski_stol` | Kiparski stol | rad | drvo 35 | 10 |  |  | radionica; ljepota −1 |
| `skrinja` | Stara škrinja |  | drvo 1 | 3 |  | 60 |  |
| `drevna_skrinja` | Drevna škrinja |  | drvo 1 | 3 |  | 120 | ljepota 2 |
| `kapsula` | Kriokapsula |  | poluge 1 | 3 |  | 160 |  |
| `skener_tla` | Skener tla | rad | poluge 10, sklop 3 | 14 | `skeniranje_tla` | 80 | troši 3; ljepota −1 |
| `busilica` | Bušilica | rad | poluge 12, sklop 2 | 14 | `dubinsko_busenje` | 120 | troši 2; ljepota −3 |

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
| `fini_obrok` | `stednjak` | zivotinjsko 8, biljno 8 | fini_obrok 2 | 12 |  | 5 |
| `raskosni_obrok` | `stednjak` | zivotinjsko 10, biljno 10 | raskosni_obrok 1 | 13 |  | 8 |
| `stocna_smjesa` | `stednjak` | zivotinjsko 8, biljno 8 | stocna_smjesa 20 | 7 |  |  |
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

Grane: `zivot`, `obrt`, `energija`, `oruzje`, `obrana`.

### Životinje

| Ključ | Naziv | Zdravlje | Brzina | Meso | Pitomost | Veličina | Vrijednost | Daje |
|---|---|---|---|---|---|---|---|---|
| `runjak` | Runjak | 45 | 1.5 | 40 | 0.6 | 0.8 | 70 | vuna 18 / 6 d. |
| `skakut` | Skakut | 14 | 2.8 | 12 | 0.3 | 0.45 | 12 |  |
| `bodljan` | Bodljan | 75 | 1.9 | 48 | 0.4 | 0.85 | 45 |  |
| `sivorep` | Sivorep | 34 | 3.5 | 20 | 0.15 | 0.75 | 60 |  |
| `trgovac` | Trgovac | 60 | 2.2 |  |  | 0.72 |  |  |
| `otpadnik` | Otpadnik | 62 | 2.6 |  |  | 0.72 |  |  |
| `vitorog` | Vitorog | 52 | 3 | 34 | 0.35 | 0.92 | 50 |  |
| `mrkusa` | Mrkuša | 70 | 1.5 | 70 | 0.9 | 0.95 | 120 | mlijeko 14 / 1.2 d. |
| `pjegavka` | Pjegavka | 8 | 1.8 | 7 | 0.95 | 0.38 | 10 | jaja 2 / 1 d. |
| `vjernjak` | Vjernjak | 38 | 3.6 | 12 | 1 | 0.6 | 55 |  |
| `ljuskar` | Ljuskar | 26 | 3.3 | 6 |  | 0.48 |  |  |
| `rovac` | Rovač | 125 | 1.9 | 26 |  | 0.98 |  |  |
| `zlatorog` | Zlatorog | 270 | 2.3 | 130 | 0.03 | 1.25 | 900 |  |

### Usjevi

| Ključ | Naziv | Dana | Urod | Daje | Istraživanje | Vještina |
|---|---|---|---|---|---|---|
| `krumpir` | Krumpir | 2.5 | 7 | `povrce` |  |  |
| `bundeva` | Bundeva | 7 | 14 | `povrce` |  |  |
| `lan` | Lan | 4 | 8 | `vlakno` | `tkanje` |  |
| `grah` | Grah | 3.4 | 9 | `povrce` |  |  |
| `kukuruz` | Kukuruz | 9 | 21 | `povrce` |  |  |
| `jagode` | Jagode | 4 | 8 | `bobice` |  |  |
| `djetelina` | Djetelina | 4 | 16 | `sijeno` |  |  |
| `vidarica` | Vidarica | 6.5 | 3 | `ljekovito_bilje` |  | 5 |
| `hmelj` | Hmelj | 4 | 8 | `hmelj` | `pivarstvo` |  |

### Biomi

| Ključ | Naziv | Tlo | Stabla | Gustoća stabala | Životinje |
|---|---|---|---|---|---|
| `ocean` | Ocean |  |  |  |  |
| `led` | Ledena ploča | snijeg, snijeg, sljunak | snjezna_jela 1 | 0.004 | sivorep, runjak |
| `tundra` | Tundra | sljunak, snijeg, zemlja | snjezna_jela 3, suho_stablo 1 | 0.022 | runjak, sivorep, skakut |
| `jelova_suma` | Jelova šuma | trava, zemlja, zemlja | plava_jela 8, suho_stablo 0.5 | 0.1 | runjak, skakut, bodljan, vitorog |
| `blaga_suma` | Blaga šuma | trava, trava, zemlja | lipolist 6, ruzokrosnja 1.6, plava_jela 0.6 | 0.07 | skakut, runjak, bodljan, vitorog |
| `stepa` | Stepa | suha_trava, trava, zemlja | lipolist 1, suho_stablo 0.6 | 0.012 | runjak, skakut, vitorog |
| `savana` | Savana | suha_trava, zemlja, zemlja | kisobranka 4, suho_stablo 0.5 | 0.022 | runjak, bodljan, skakut, vitorog |
| `pustinja` | Pustinja | pijesak, pijesak, sljunak | suho_stablo 1, perjana_palma 0.4 | 0.004 | skakut, bodljan |
| `kisna_suma` | Kišna šuma | trava, blato, zemlja | lipolist 4, perjana_palma 4 | 0.13 | skakut, bodljan |
| `mocvara` | Močvara | blato, trava, zemlja | lipolist 2, suho_stablo 1.5 | 0.045 | skakut, bodljan |

### Frakcije i pripovjedači

| Ključ | Naziv | Odnos | Brojnost | Oklop | Oružja |
|---|---|---|---|---|---|
| `zora` | Savez zore | 12 | 1 | 0.1 | luk, koplje, samostrel |
| `zar` | Ceh žara |  | 0.8 | 0.3 | rasprsivac, sjecivo, iskrometac |
| `mijena` | Narod mijena | 6 | 0.9 | 0.05 | luk, samostrel, koplje |
| `pepeo` | Pepeljari | neprijatelj | 1 |  | toljaga, luk, koplje, iskrometac, prasak_boce |
| `vrsak` | Željezni vršak | −80 | 0.55 | 0.45 | sjecivo, samostrel, rasprsivac, iskrometac |
| `trn` | Pleme trna | −80 | 1.2 |  | koplje, luk, toljaga |
| `olovo` | Olovni ceh | neprijatelj | 0.8 | 0.2 | samostrel, iskrometac, dalekometac, prasak_boce |

Pripovjedači: `baka_marija`, `kartograf_ivan`, `olujna_vesna`. Startovi: `posada`, `nista`, `pleme`, `olupina`, `bogat`.

### Događaji

| Ključ | Što se događa | Težina | Od dana | Uvjeti |
|---|---|---|---|---|
| `trgovci` | Dolazi trgovačka karavana prijateljske frakcije | 1.7 | 3 |  |
| `oprema` | Pada kapsula sa zalihama | 1.6 |  |  |
| `krdo` | Prolazi krdo runjaka | 1.3 |  | zivotinjaUKraju:runjak 1 |
| `zivotinje` | Pitome životinje pridružuju se koloniji | 1.2 | 3 | pitomih 0 do 11 |
| `bolest` | Dio kolonista se razboli | 1.1 | 6 |  |
| `kisa` | Počinje kiša | 1.2 |  | temperatura 1 do 29 |
| `kolonist` | Pridošlica se želi pridružiti | 1.3 |  | ljudi 0 do 5 |
| `napad` | Napada neprijateljska frakcija | 3.2 |  |  |
| `otkup` | Frakcija nudi povratak otetog kolonista | 1.6 |  | otetih 1 |
| `copor` | Čopor gladnih sivorepa | 1.4 |  |  |
| `hladnoca` | Hladni val | 0.9 | 4 |  |
| `vrucina` | Topli val | 0.7 | 4 | temperatura 9 |
| `plijesan` | Propada dio usjeva | 0.7 | 7 | polja 11 |
| `pozar` | Munja pali raslinje | 0.9 | 5 | temperatura 5 |
| `zadatak` | Novi zadatak | 1.9 | 4 | zadataka 0 do 3 |
| `pomrcina` | Sunčane ploče ne rade, usjevi ne rastu | 0.45 | 7 |  |
| `sunceva_oluja` | Električni uređaji privremeno ne rade | 0.5 | 10 | kabela 5 |
| `magla` | Otrovna magla, treba biti pod krovom | 0.4 | 15 |  |
| `polarna_svjetlost` | Podiže raspoloženje | 0.5 | 5 |  |
| `dusevni_sum` | Mijenja raspoloženje jednog spola | 0.6 | 7 |  |
| `meteorit` | Pada komad rude | 0.7 | 4 |  |
| `kratki_spoj` | Baterije se prazne i izbija požar | 0.6 | 9 | baterija 1 |
| `zlatorog` | Dolazi zlatorog | 0.35 | 9 |  |
| `najezda` | Ljuskari i rovači izlaze iz stijene | 0.7 | 11 |  |
| `ranjenik` | Pada kapsula s ranjenikom | 0.2 |  |  |
| `bjegunac` | Bjegunac traži zaklon, a progonitelji dolaze za njim | 0.5 | 10 | ljudi 3 do 7 |
| `nalaziste` | Otkriva se podzemno nalazište | 0 |  |  |
| `napad_okupljanje` | Napad nakon okupljanja | 0 |  |  |
| `napad_opsada` | Opsada | 0 |  |  |
| `napad_kopaci` | Napad kroz zidove | 0 |  |  |
| `napad_zaobilazak` | Napad koji obilazi kupole i zamke | 0 |  |  |
| `slom` | Živčani slom jednog kolonista | 0 |  |  |
| `par` | Ljubavna veza ili zaruke | 0 |  |  |

Događaji s težinom 0 ne dolaze sami, nego učinkom `dogadaj`.

### Ljudi

Vještine: `gradnja`, `kuhanje`, `uzgoj`, `sjeca`, `rudarenje`, `obrt`, `znanost`, `borba`, `medicina`, `razgovor`, `zivotinje`, `umjetnost`.

Poslovi: `lijecenje`, `cuvanje`, `gradnja`, `kuhanje`, `obrt`, `umjetnost`, `uzgoj`, `zivotinje`, `berba`, `lov`, `sjeca`, `rudarenje`, `nosenje`, `ciscenje`, `istrazivanje`.

Radnje: `gradnja`, `opskrba`, `rastavljanje`, `krov`, `kuhanje`, `izrada`, `istrazivanje`, `borba`, `lov`, `njega`, `nagovaranje`, `sjetva`, `zetva`, `berba`, `sjeca`, `rudarenje`, `pripitomljavanje`, `dresura`, `skupljanje`, `vodenje`, `hranjenje`, `klanje`, `kiparstvo`, `skeniranje`, `busenje`.

Potrebe: `sitost`, `odmor`, `zabava`, `udobnost`, `ljepota`.

Osobine: `vedar` (Vedar duh), `mrzov` (Mrzovoljan), `marljiv` (Marljive ruke), `brz` (Laka noga), `izjelica` (Izjelica), `pospan` (Pospanac), `drustven` (Društvena duša), `samotnjak` (Samotnjak), `nocna` (Noćna ptica), `celik` (Čelični živci), `krhak` (Tanki živci), `lijep` (Privlačna pojava), `tvrd` (Tvrda koža), `boles` (Boležljivost).

Djetinjstvo: `selo` (Dijete sa sela), `pastir` (Mali čobanin), `luka` (Dijete iz luke), `knjig` (Knjiški moljac), `radion` (Šegrt), `kuhinj` (Kuhinjski pomoćnik), `bolno` (Bolešljivo dijete), `suma` (Šumsko dijete), `rudar` (Rudarsko dijete), `sprat` (Dijete s orbitalne postaje), `ulica` (Dijete ulice), `pjev` (Pjevač u zboru).

Zanimanja: `kuhar` (Brodski kuhar), `lijec` (Terenski liječnik), `vojnik` (Bivši vojnik), `drvos` (Drvosječa), `rudarx` (Rudarski predradnik), `zidar` (Graditelj mostova), `znan` (Istraživač), `kovac` (Kovač), `agron` (Agronom), `stocar` (Stočar), `trgov` (Putujući trgovac), `lovac` (Lovac), `umjet` (Glumac), `plem` (Osiromašeni plemić), `mirov` (Mirovnjak), `pilot` (Teretni pilot).

Misli: `topao_obrok` (4), `za_stolom` (4), `sirova_hrana` (−6), `na_tlu` (−7), `bez_sobe` (−3), `zajednicka_soba` (2), `vlastita_soba` (7), `uredena_soba` (4), `razgovor` (5), `svada` (−7), `tuga` (−10), `gubitak_prijatelja` (−18), `olaksanje` (14), `dobra_zetva` (3), `napredak` (5), `otkrice` (4), `obrana` (8), `otmica` (−12), `novo_lice` (5), `dom` (12), `fini_obrok` (8), `raskosan_obrok` (13), `pivo` (9), `umiljata_zivotinja` (5), `uginula_zivotinja` (−7), `nova_ljubav` (12), `odbijena_ljubav` (−8), `zaruke` (12), `vjencanje` (20), `gost_vjencanja` (8), `prekid_veze` (−14), `izgubljena_ljubav` (−22), `noc_u_dvoje` (8), `odvojeno_spavanje` (−4), `uvreda` (−7), `uspjela_operacija` (6), `neuspjela_operacija` (−8), `bolest_prosla` (6), `zadatak` (8), `drevna_jeza` (−4).

Bolesti: `upala_rane` (Upala rane), `gripa` (Gripa), `mocvarna_groznica` (Močvarna groznica), `pjegava_groznica` (Pjegava groznica), `trovanje_hranom` (Trovanje hranom), `trovanje_maglom` (Trovanje maglom).

Dijelovi tijela: `glava`, `lijevo_oko`, `desno_oko`, `trup`, `lijeva_ruka`, `desna_ruka`, `lijeva_saka`, `desna_saka`, `lijeva_noga`, `desna_noga`, `lijevo_stopalo`, `desno_stopalo`.

Trajne ozljede: `ukocena_leda`, `mrena`, `oziljak`. Slomovi: `skrivanje`, `prejedanje`, `pijanka`, `vrijedanje`, `razbijanje`, `bijes`, `palez`. Zabave: `umna`, `spretnost`, `ekran`, `nebo`, `setnja`, `umjetnina`, `druzenje`.

### Ostali ključevi

| Odjeljak | Ključevi |
|---|---|
| `objekti` | `lipolist`, `ruzokrosnja`, `plava_jela`, `snjezna_jela`, `perjana_palma`, `kisobranka`, `grm`, `grm_s_bobicama`, `kaktus`, `gromada`, `gromada_2`, `suho_stablo`, `visoka_trava`, `poljsko_cvijece`, `trska`, `modul`, `sanduk` |
| `tla` | `trava`, `suha_trava`, `zemlja`, `pijesak`, `sljunak`, `snijeg`, `stijena`, `blato` |
| `rude` | `zeljezna_ruda`, `bakrena_ruda`, `zila_lumenita` |
| `stijene` | `granit`, `vapnenac`, `pjescenjak`, `mramor`, `skriljevac` |
| `reljef` | `ravnica`, `brezuljci`, `planine`, `vrhovi` |
| `godisnja_doba` | `proljece`, `ljeto`, `jesen`, `zima` |
| `ciljevi` | `skladiste`, `drva`, `lezajevi`, `spavaonica`, `sesti_dan`, `polje`, `obroci`, `stol`, `zadovoljstvo`, `otkrice`, `poluge`, `struja`, `hladnjaca`, `lov`, `pripitomljavanje`, `fini_obroci`, `napad`, `zarobljenik`, `petero`, `trgovina`, `drugo_naselje`, `osvajanje`, `pomoc` |
| `kakvoce` | `losa`, `slabija`, `obicna`, `dobra`, `odlicna`, `majstorska`, `znamenita` |
| `dojmovi` | `jadna`, `skromna`, `pristojna`, `ugodna`, `lijepa`, `vrlo_lijepa`, `izvanredna`, `velicanstvena` |
| `dresure` | `poslusnost`, `napad`, `nosenje` |
| `zvukovi` | `sjeca`, `rudarenje`, `gradnja`, `mekano`, `kuhanje`, `izrada`, `hitac`, `iskra`, `udarac`, `urusavanje`, `uzbuna`, `uspjeh`, `poruka`, `dodir`, `naredba`, `ptica` |
| `vodic` | `kamera`, `skladiste`, `sjeca`, `zidovi`, `lezaj`, `polje` |
| `pomoc` | `upravljanje`, `istrazivanje`, `startovi`, `hrana`, `zivotinje`, `dresura`, `jelo_i_pice`, `zadaci`, `skener_i_busilica`, `rusevine`, `uredenje`, `zabava`, `zdravlje`, `operacije`, `ljubav_i_slomovi`, `sobe_i_krov`, `planine`, `frakcije`, `zarobljenici`, `napad_na_naselje`, `opsada`, `obrana`, `napredak`, `svijet`, `kraj_igre` |

### Crteži

`stablo`, `ruzokrosnja`, `jela`, `snjezna_jela`, `palma`, `kisobranka`, `grm`, `grm_s_bobicama`, `kaktus`, `gromada`, `gromada_2`, `suho_stablo`, `visoka_trava`, `cvijece`, `trska`, `modul`, `sanduk`, `cipela`, `nogavica`, `saka`, `tijelo_trgovac`, `tijelo_jakna`, `tijelo_ogrtac`, `tijelo_golo`, `tijelo_oklop`, `tijelo_lovac`, `sjena`, `drvo`, `kamen`, `zeljezo`, `bakar`, `lumenit`, `obrok`, `bobice`, `vrata`, `lezaj`, `ognjiste`, `povrce`, `klica`, `krumpir_mlad`, `krumpir_zreo`, `bundeva_mlada`, `bundeva_zrela`, `stednjak`, `stol`, `cvjetnjak`, `brazde`, `poluge`, `zica`, `sklop`, `vlakno`, `ogrtac`, `suhi_obrok`, `lan_mlad`, `lan_zreo`, `radni_stol`, `istrazivacki_stol`, `talionica`, `vjetrenjaca_postolje`, `vjetrenjaca_elisa`, `suncana_ploca`, `baterija`, `kabel`, `svjetiljka`, `grijalica`, `rashladnik`, `meso`, `povoji`, `luk`, `iskrometac`, `vatra`, `vrece`, `kupola`, `kupola_cijev`, `tijelo_topnik`, `tijelo_odmetnik`, `kukuljica`, `runjak`, `skakut`, `bodljan`, `sivorep`, `srebrnjak`, `odasiljac`, `kaciga_vrska`, `perjanica`, `pilotska_kapa`, `kosa_kratka`, `kosa_traka`, `slamnati_sesir`, `kosa_pletenice`, `kosa_zalizana`, `kosa_kovrcava`, `kaciga`, `prsluk`, `teski_oklop`, `sjecivo`, `koplje`, `samostrel`, `rasprsivac`, `dalekometac`, `brzopalac`, `prasak_boce`, `granate`, `zamka`, `minobacac`, `radiostanica`, `kovacnica`, `koza`, `odjeca`, `glava_brada`, `tijelo_lezi`, `lice_spava`, `vitorog`, `mrkusa`, `pjegavka`, `vjernjak`, `ograda`, `ograda_precka`, `vrata_obora`, `oznaka_obora`, `hidroponska_kada`, `pivovara`, `bacva`, `sijeno`, `hmelj`, `pivo`, `ljekovito_bilje`, `mlijeko`, `vuna`, `jaja`, `fini_obrok`, `raskosni_obrok`, `stocna_smjesa`, `sladovina`, `grah_zreo`, `kukuruz_mlad`, `kukuruz_zreo`, `jagode_zrele`, `hmelj_zreo`, `djetelina_zrela`, `vidarica_zrela`, `bracni_krevet`, `lijekovi`, `drvena_noga`, `drvena_ruka`, `zglobna_noga`, `zglobna_ruka`, `lumenitna_noga`, `lumenitna_ruka`, `lumenitno_oko`, `daske`, `kamene_ploce`, `tepih`, `mozaik`, `mrlja`, `stolac`, `fotelja`, `nocni_ormaric`, `baklja`, `sah`, `potkove`, `biljar`, `ekran`, `mali_kip`, `kameni_kip`, `lumenitni_kip`, `kiparski_stol`, `ljuskar`, `rovac`, `zlatorog`, `skrinja`, `drevna_skrinja`, `kapsula`, `skener_tla`, `busilica`, `pokrivac`, `sjekira`, `pijuk`, `cekic`, `srp`, `metla`, `kutlaca`, `stap`, `sjaj`, `dim`, `papir`, `krug`, `sapa`, `noga_zivotinje`, `lonac`, `ventilator`, `radar`, `svrdlo`, `kolut`.

## Popis konstanti

Zapis je `naziv` vrijednost (pojašnjenje). `Raspon` u nazivu znači slučajni dodatak od nule do te vrijednosti, `Najmanje` i `Najvise` granice, a `Od` i `Do` prag od kojeg ili do kojeg pravilo vrijedi. Udjeli i vjerojatnosti idu od 0 do 1. Udaljenosti su u poljima, trajanja radnji u sekundama, nazivi sa `Sati` u satima, a sa `Dana` u danima igre. `Hod` je množitelj brzine hoda.

**`borba`** (pogotci, zaklon i šteta): `vrijednostDometa` 0.1, `zaklonUdaljenost` 0.95, `zaklonNaVrecama` 0.45 (udio pogodaka koji prođe), `zaklonZid` 0.3, `zaklonPriroda` 0.65, `padUmjestoSmrti` −22 (najniže zdravlje pri kojem napadač padne ranjen), `padZarobljenik` 0.85 (vjerojatnost da preživi ranjen), `padSaveznik` 0.6, `padNapadac` 0.42, `krvOd` 4 (šteta od koje ostaje mrlja), `zdravljeKolonista` 100 (bodova štete za puno zdravlje), `izblizaDo` 2 (domet oružja za borbu izbliza), `pogodakNeprijatelj` 0.5 (osnovna vjerojatnost pogotka napadača iz daljine), `pogodak` 0.6 (osnovna vjerojatnost pogotka iz daljine), `pogodakPoRazini` 0.04 (dodatak po razini borbe), `pogodakPoPolju` 0.014 (oduzima se po polju udaljenosti), `pogodakIzbliza` 0.6 (osnovna vjerojatnost pogotka izbliza), `pogodakIzblizaPoRazini` 0.035, `pogodakNajmanje` 0.08, `pogodakNajvise` 0.96, `stetaOsnova` 0.75 (šteta = šteta oružja × (osnova + nasumično do raspona)), `stetaRaspon` 0.5, `bacanjePogodak` 0.5 (rasipanje bačenog oružja u poljima), `bacanjePromasaj` 2.2, `bacanjeTrajanje` 0.35, `bacanjeTrajanjePoPolju` 0.05, `iskraPozar` 0.03 (vjerojatnost da iskrometač zapali), `kopacSteta` 4.5, `razjarenaSteta` 0.5 (šteta razjarenih životinja građevinama), `metaPrednost` 0.5, `kupolaUdaljenost` 1.2, `razmakOsnova` 0.9, `razmakRaspon` 0.3, `kupolaSteta` 0.7, `traziPut` 1.6, `traziPutBezPuta` 4, `odustaje` 4 (pokušaja prije odlaska), `iskustvo` 3, `novaMeta` 13, `primicanje` 0.95, `praceniPut` 1.3, `pracenjeNajvise` 45, `primijetiUSnu` 6, `primijeti` 8, `primijetiDomet` 0.85, `kupolaVjestina` 5, `stetaUNapadu` 0.95, `granataLet` 2.4

**`zivotinje`** (ponašanje divljih i pitomih životinja): `razjarenost` 40 (sekunde uzvraćanja), `bijeg` 9 (sekunde bijega), `najvise` 14, `udaljenostOdMjesta` 22, `bijegPut` 0.8, `bijegDuljina` 9, `bijegHod` 1.8, `mirnoHod` 0.7, `pauza` 4, `pauzaRaspon` 9, `setnja` 13, `setnjaPola` 6, `setnjaNajdulja` 22, `novaSati` 7, `mladuncePocetak` 0.45 (veličina mladunčeta), `mladunceRast` 0.55, `odrastaDana` 4 (ako vrsta nema svoju vrijednost), `pitomaSitost` 0.6, `prvaDresura` 4 (sati), `danOd` 5, `danDo` 21, `hranaUdaljenost` 60, `obrokKazna` 25, `jedeNajvise` 12, `hodOsnova` 0.6, `hodVelicina` 0.4, `pratiOdZdravlja` 0.25, `napadUdaljenost` 13, `stitiUdaljenost` 16, `ugrizUdaljenost` 1.6, `ugrizRazmak` 1.2, `ugrizVjestina` 5, `juris` 1.1, `pratiRazmak` 2.6, `jeloUdaljenost` 0.9, `jeloTrajanje` 2.5, `hodDoHrane` 0.8, `gladna` 0.35, `traziHranu` 5, `traziHranuRaspon` 4, `jakoGladna` 0.12, `hodSTeretom` 0.75, `nosiNajvise` 20, `hodPovratak` 0.9, `hodSetnja` 0.45, `nocOd` 21.5, `nocDo` 5, `nocniOdmor` 8, `nosiOdSitosti` 0.2, `pauzaBezPuta` 9, `traziPasuDo` 0.7, `pasaTrajanje` 20, `pitomaPauza` 4, `pitomaPauzaRaspon` 8, `daljinaOdKuce` 17, `setnjaPitoma` 5, `setnjaPovratak` 2, `setnjaPitomaNajdulja` 14, `nosenjeUdaljenost` 40, `mladunceSitost` 0.7, `glad` 0.9 (sitosti po danu), `gladOsnova` 0.4, `gladVelicina` 0.6, `smrtOdHladnoce` 50, `razmakPoruka` 24, `smrtOdGladi` 60, `oporavak` 48, `uginulaMeso` 0.4, `proizvodiOdSitosti` 0.12, `najvisePitomih` 40, `izlijeganje` 0.16, `parenjeSitost` 0.3, `parenje` 0.3, `parenjeUdaljenost` 25, `odlutaDana` 10, `druzenje` 0.3, `druzenjeUdaljenost` 4, `hraniDo` 0.25, `hraniBezOboraDo` 0.12, `hranaNajmanje` 4, `hranaNosi` 12, `vodenjeHod` 0.8, `vodenjeIskustvo` 4, `klanje` 2.5, `skupljanje` 6, `hranjenje` 2, `nepoznataSitost` 0.5, `slabaHrana` 0.05, `urodOsnova` 0.8, `urodPoRazini` 0.03, `najviseOgranicenje` 60, `manjeNaPocetku` 3

**`plijen`** (što ostaje iza napadača): `oruzje` 0.32 (vjerojatnost), `kakvoca` 3, `oklopDo` 0.42, `oklopOd` 0.2, `kaciga` 0.6, `polugeDo` 0.7, `poluge` 3, `polugeRaspon` 5, `obroci` 2, `minobacac` 12

**`lov`** (meso i koža od ulova): `mesoOsnova` 0.85, `mesoRaspon` 0.3, `kozaNajmanje` 3, `kozaUdio` 0.4, `primicanje` 0.75 (udio dometa)

**`karta`** (nastanak karte: planine, voda, rude, raslinje): `dolazakUdaljenost` 45, `stijenaRavnica` 0.8 (prag; manji daje više planine), `stijenaBrezuljci` 0.66, `stijenaPlanine` 0.545, `stijenaOstalo` 0.6, `rijekaToplina` −8, `rijeka` 0.25 (vjerojatnost), `rijekaKisa` 3500, `rijekaSirina` 2.2, `rijekaSirinaRaspon` 2.6, `vodaMocvara` 0.4, `vodaKisaPuno` 1500, `vodaPuno` 0.27, `vodaKisaSrednje` 600, `vodaSrednje` 0.225, `vodaMalo` 0.15, `obalaPoljaMora` 3, `obalaBlizu` 28, `obalaDaleko` 50, `sredinaKrug` 26, `sredinaBezStijene` 0.35, `plodnoOd` 0.6, `drugoTloDo` 0.37, `sljunakUzStijenu` 0.045, `zalSnijeg` −6, `muljKisa` 1300, `rudaPoStijeni` 260 (broj polja stijene po rudnoj žili), `rudaNajmanje` 2, `zeljezoDo` 0.5, `bakarDo` 0.85, `zilaDuljina` 5, `zilaDuljinaRaspon` 14, `mjestoKrug` 18, `mjestoZemlja` 11, `mjestoZemljaRaspon` 5, `velicinaOsnova` 0.78, `velicinaRaspon` 0.44, `mjestoBezRaslinja` 6.5, `trskaToplina` 2, `trskaMocvara` 0.16, `trska` 0.05, `sumaLoseTlo` 0.18, `sumaOsnova` 0.45, `sumaOd` 0.34, `sumaPuna` 0.62, `sumaGustoca` 2.1, `sumaUzStablo` 0.3, `grmOsnova` 0.4, `grmSuma` 0.6, `bobice` 0.25 (udio grmova s bobicama), `kamenLoseTlo` 2.2, `kamenDobroTlo` 0.7, `travaLoseTlo` 0.15, `travaOsnova` 0.3, `cvijece` 0.24, `cvijeceToplina` 4

**`gradnja`** (nacrti, rastavljanje i izdržljivost): `izdrzljivostStijene` 150 (izdržljivost jednog polja stijene), `izdrzljivost` 50 (izdržljivost građevine bez vlastite vrijednosti), `skupljaUdaljenost` 9 (materijal za više nacrta odjednom), `sljedeciNacrt` 13, `drvoOdVrata` 2 (vrata umjesto drvenog zida vraćaju drvo), `povrat` 0.6 (udio materijala pri rastavljanju)

**`napad`** (sastav, taktika i povlačenje napadača): `odlazakHod` 1.1, `tezinaOdDana` 16, `tezinaDana` 45, `tezinaNajvise` 0.45, `cekanje` 3 (sati), `cekanjeRaspon` 4, `prijetnjaPoBorcu` 3.9 (dijeli prijetnju; veće je manje boraca), `vecaSkupinaOdDana` 15, `vecaSkupinaDana` 28, `najviseBoraca` 24, `prvi` 2, `najmanjeZaNacin` 3, `najmanjeZaOpsadu` 3, `najmanjeZaKopace` 2, `opsadaUdaljenost` 44, `taborUdaljenost` 34, `taborUdio` 0.7, `granate` 10, `granatePoBorcu` 2, `kopacaUdio` 3 (dijeli broj boraca), `povlacenjeObrana` 0.25 (udio preostalih boraca), `povlacenje` 0.45, `najduljeSati` 22, `uzbunaNaselja` 4, `taborDosao` 4, `minobacaciSati` 2, `dvaMinobacacaOd` 6, `minobacaca` 2, `pogodakaZaJuris` 3, `prvaGranata` 4, `prvaGranataRaspon` 8, `korak` 0.3, `razmakGranata` 16, `razmakGranataRaspon` 10, `metaUdaljenost` 34, `granataRasipanje` 7, `granataEksplozija` 2.3, `granataSteta` 38, `taborHod` 0.45, `taborKrug` 3, `kopaciBrane` 12, `kopaciPrate` 4, `primijetiObrana` 19, `primijeti` 14, `razljucenPogoden` 14, `razljucen` 6, `krugObrana` 3, `krugTabor` 4

**`vatra`** (širenje i gašenje): `zid` 0.028 (vjerojatnost širenja), `zidTrajanje` 20, `stablo` 0.024, `stabloTrajanje` 20, `gradevina` 0.028, `gradevinaTrajanje` 14, `predmet` 0.03, `predmetTrajanje` 12, `grm` 0.02, `grmTrajanje` 8, `pod` 0.02, `podTrajanje` 9, `suhaTrava` 0.016, `suhaTravaTrajanje` 6, `trava` 0.008, `travaTrajanje` 5, `blizuKuce` 13, `blizuModula` 14, `hladnoDo` 2, `hladno` 0.5, `opekline` 2, `kisaGasi` 0.12, `korak` 0.6, `velikaOd` 75 (broj polja nakon kojeg dolazi kiša), `najdulje` 9 (sati), `kisaSati` 7, `gasiOdZdravlja` 0.4, `gasiUdaljenost` 40, `gasenje` 1.1 (sekunde)

**`bogatstvo`** (kako se računa bogatstvo kolonije): `vrijedno` 4 (po predmetu), `obicno` 0.4, `gradevina` 25

**`prijetnja`** (jačina napada): `poDanu` 0.5 (dodaje jačini napada svaki dan), `poKolonistu` 2 (dodaje jačini napada za svakog kolonista), `bogatstvo` 1400 (dijeli bogatstvo; veće je slabiji napad)

**`dogadaji`** (ugrađeni događaji): `coporDjelitelj` 4.4 (dijeli prijetnju; veće je manji čopor), `coporNajvise` 8, `munjaPokusaja` 200, `munjaUdaljenost` 12, `munjaRaspon` 16, `hladnoca` −13, `hladnocaSati` 34, `vrucina` 12, `vrucinaSati` 34, `plijesan` 0.35, `kisaSati` 9, `krdo` 5, `kapsulaRaspon` 30, `kapsulaPola` 15, `pitomeStarost` 3, `pitomeStarostRaspon` 9, `pomrcinaSati` 20, `olujaSati` 15, `maglaSati` 44, `zoraSati` 7, `sumDobar` 0.35 (vjerojatnost), `sumSati` 22, `sumUmirujuci` 9, `sumPritisak` −11, `meteorUdaljenost` 13, `meteorRaspon` 24, `meteorVelicina` 4, `meteorVelicinaRaspon` 2, `spojEnergija` 20, `spojPozar` 0.7, `najezdaStijena` 14, `najezdaPrijetnja` 4.5 (dijeli prijetnju), `najezdaNajmanje` 2, `najezdaNajvise` 10, `ranjenikZdravlje` 0.16, `bjegunacZdravlje` 0.8, `progonSati` 3, `progonRaspon` 4, `zoraOd` 19, `zoraDo` 6, `najezdaUdaljenost` 45

**`novak`** (novi kolonisti i početak igre): `dosljakSitost` 0.5, `dosljakOdmor` 0.7, `lijecnicaSitost` 0.9, `lijecnicaOdmor` 0.9, `lijecnicaVjestina` 8, `lijecnicaPovoji` 4, `lijecnicaObroci` 12, `lijecnicaBilje` 4, `pridoslicaSitost` 0.6, `pridoslicaOdmor` 0.8, `dobNajmanje` 20, `dobRaspodjela` 1.4, `dobRaspon` 42, `istospolni` 0.06 (udio), `biseksualniDo` 0.12, `najvisaVjestina` 9, `vjestineRaspon` 4 (najviša nasumična početna razina stare igre), `glavnaVjestina` 6, `drugaVjestina` 5, `raspolozenje` 0.6, `zabava` 0.7, `udobnost` 0.35, `ljepota` 0.5, `povoji` 6, `sitost` 0.85, `sitostManjePoOsobi` 0.08, `odmor` 0.95, `odmorManjePoOsobi` 0.06, `obroci` 30, `drvoHladno` 60, `obrociHladno` 20, `drvo` 40, `izgleda` 6, `najvisaNasumicna` 8, `raspodjelaVjestina` 1.7, `rasponVjestina` 7.5, `jedanDar` 0.18 (vjerojatnost), `darOd` 5, `darRaspon` 4, `drugiDarOd` 3, `drugiDarRaspon` 3, `razbacanoOd` 6, `razbacanoRaspon` 13, `startSitost` 0.85, `startSitostManje` 0.05, `startOdmor` 0.95, `startOdmorManje` 0.04, `prslukKakvoca` 3, `ranjenZdravlje` 0.62, `ranjenZdravljeRaspon` 0.2, `ranjenRana` 0.12, `ranjenRanaRaspon` 0.1, `hladnoObroka` 5, `ljubimacStarost` 6, `upozorenjeHladno` 10

**`pripovjedac`** (ritam događaja): `prviDogadaj` 20 (sati), `stediRanjeneOd` 0.45, `stediNajvise` 4, `stediSati` 9, `odgodaSati` 4, `razmak` 17 (sati između događaja), `razmakRaspon` 20, `lijecnicaDana` 7

**`zdravlje`** (rane, krvarenje i oporavak): `oporavakSati` 60 (sati do punog zdravlja), `bolesnickiLezaj` 200, `radZaZarobljenikeOd` 0.4, `operacijaSitost` 0.3, `lezeOd` 0.5, `lezeSitost` 0.25, `krvarenje` 0.016, `zarastanje` 13, `ranaZacijeli` 0.02, `padaOd` 0.2, `ustajeOd` 0.32, `ranaPrag` 0.03, `cijeljenjeSitost` 0.1, `cijeljenjeOtvoreno` 260 (sati za punu ozljedu), `cijeljenje` 95, `cijeljenjeKrevet` 2.2, `cijeljenjeLezanje` 1.5, `ozljedaKraj` 0.005, `oziljakOd` 0.2, `oziljakNjega` 0.22, `oziljakBezNjege` 0.5, `oziljakNajvise` 0.12, `oziljakUdio` 0.3, `teskaOzljeda` 0.6, `srednjaOzljeda` 0.25, `ustaje` 0.72, `losePrag` 0.6, `oporavakSitost` 0.25, `oporavakHladnoca` 0.9, `oporavakLezanje` 2.4, `oporavakRanjen` 0.2

**`lijecenje`** (njega bolesnika): `neprijateljUdaljenost` 18, `hraniDo` 0.35, `hraniBolesnogDo` 0.4, `pratiPut` 1.2, `nosenjeHod` 0.75, `hranjenje` 3, `trajanje` 6, `sebe` 0.6, `jakiLijekOd` 0.25, `kakvocaOsnova` 0.1, `kakvocaPoRazini` 0.05, `kakvocaLijek` 1.1, `bolnica` 0.12, `kakvocaNajmanje` 0.05, `zdravlje` 0.05, `zdravljePoRazini` 0.012, `trajeSati` 14, `hranjenjeZarobljenika` 2.5

**`busenje`** (skener tla i bušilica): `domet` 2.6 (polumjer bušilice), `skenerProsjek` 24 (sati), `skenerNajvise` 48 (sati), `busilicaRad` 24 (rad po vađenju), `skenerOd` 8, `skenerBlizu` 250 (pokušaja u bližem krugu), `skenerBlizuDo` 62, `skenerDaljeDo` 120, `razmakNalazista` 9, `poljaNalazista` 11, `poljaRaspon` 13, `sirinaNalazista` 5, `kolicinaOsnova` 0.75, `kolicinaRaspon` 0.5, `pogledSati` 12, `prikazSekundi` 40, `skenerSmjena` 40 (sekunde rada u jednoj smjeni), `busilicaSmjena` 40, `gnijezdaOdDana` 9, `gnijezda` 150 (prosječni sati rada do gnijezda), `gnijezdaRazmak` 12 (dana), `kamen` 8, `gnijezdaPrijetnja` 6 (dijeli prijetnju), `gnijezdaNajmanje` 2, `gnijezdaNajvise` 8

**`posao`** (kako kolonist bira posao): `poPrioritetu` 500 (udaljenost koju vrijedi jedan stupanj prioriteta), `skenerBezIstrazivanja` 40, `skener` 260, `busilica` 28, `dopunaHrpe` 6 (prednost već započete hrpe), `zivotinjeUdaljenost` 0.8, `zivotinje` 10, `vodenje` 25, `hranjenje` 30, `skupljanje` 12, `bacva` 20, `ciscenje` 35, `razgovorUdaljenost` 0.6, `razgovor` 20, `nosenjeNakon` 3 (broj poslova prije nošenja), `nosenjePrioritet` 3, `gradnja` 6 (prednost pred drugim poslovima), `spremno` 2, `kuhinja` 56, `radionica` 15, `krov` 2, `berba` 15, `zetva` 45, `sjetva` 30, `lovUdaljenost` 0.8, `stednjak` 50, `nosenje` 30 (kazna), `znanost` 60 (kazna), `udaljenost` 1.25, `udaljenostPoRazini` 0.08, `preskoci` 6 (sekunde nakon neuspjeha), `pauza` 0.8, `setnja` 0.35 (vjerojatnost šetnje bez posla), `cekanjeNakonNaredbe` 12

**`glad`** (glad kolonista): `naDan` 0.62 (sitosti po danu), `smrtSati` 36 (sati bez hrane), `prekidaBusenje` 0.2, `prekidaCuvanje` 0.15, `prekidaMinobacac` 0.12, `traziHranu` 0.32 (sitost ispod koje kolonist ide jesti), `prekidaCekanje` 0.15, `prekidaGrijanje` 0.1, `prekidaUcenje` 0.2, `budiBolesnog` 0.2, `budi` 0.08, `prekidaRad` 0.05, `izgladnio` 0.12, `gladan` 0.3, `bezSvijesti` 0.45 (množitelj trošenja), `uSnu` 0.7, `upozorenje` 0.12, `upozorenjeKraj` 0.4

**`umor`** (san i umor): `budnost` 0.92 (odmora po budnosti), `budnostSati` 17, `krevetSati` 7 (sati spavanja za pun odmor), `tloSati` 10.5, `prekidaBusenje` 0.12, `prekidaCuvanje` 0.1, `iscrpljen` 0.2 (odmor ispod kojeg odmah spava), `nocuSpava` 0.8, `prekidaUcenje` 0.15, `dobraSoba` 0.25, `naspavan` 0.99, `prekidaRad` 0.03, `jakoUmoran` 0.1, `umoran` 0.25

**`dev`** (razvojne postavke): `brzinaRada` 20

**`uzgoj`** (rast usjeva i urod): `hidroponija` 2 (množitelj rasta), `plodnostOsnova` 0.35, `plodnostTla` 0.85, `kadaSkupina` 60, `urodOsnova` 0.85, `urodPoRazini` 0.04, `hladnoOd` 2 (°C ispod kojih usjevi ne rastu), `toplo` 12, `vruceOd` 36 (°C iznad kojih rastu sporije), `prevruce` 46 (°C iznad kojih ne rastu), `sjeme` 1.25 (množitelj istraživanja Otpornije sjeme), `satiSvjetla` 15 (sati rasta u danu)

**`jelo`** (odabir hrane i obroci): `raskosno` −14 (prednost pri odabiru hrane (manje je bolje)), `fino` −8, `bobiceIMlijeko` 45, `slaboDo` 0.1, `slabo` 60, `suhiObrok` 12, `dnevnoPoOsobi` 0.62, `stolUdaljenost` 28, `trajanje` 4, `kuhanoOd` 0.2 (hranjivost od koje je jelo kuhano)

**`obor`** (obori): `najvisePolja` 4000

**`pasa`** (ispaša): `hladnoca` 12, `hladnocaRaspon` 20, `najviseHladno` 0.6, `poPolju` 0.05, `do` 0.97, `sitost` 3.6 (sitosti po danu), `najmanjeStoke` 0.1, `udio` 1.5

**`pivo`** (vrenje i opijanje): `hladnoOd` 7, `vruceOd` 34, `vrenjeSati` 96, `bacva` 24, `dopunaDo` 0.4, `pijeOd` 17, `pijeDo` 22, `pijeRaspolozenjeDo` 0.9, `pijeSitostOd` 0.3, `trajanje` 5, `zabava` 0.22, `razmak` 19 (sati), `pijanstvo` 4 (sati), `punjenje` 3

**`pripitomljavanje`**: `hrana` 6, `razmakPoruka` 12, `trajanje` 5, `razmak` 6 (sati), `divljinaZadano` 0.6, `uspjeh` 0.14, `uspjehPoRazini` 0.07, `lakoca` 1.35, `najmanje` 0.04, `najvise` 0.95, `napad` 0.13, `razjarenost` 30, `pitomoDo` 0.2, `srednjeDo` 0.5, `teskoDo` 0.75

**`dresura`**: `hrana` 3, `razmak` 7 (sati), `uspjeh` 0.35, `uspjehPoRazini` 0.07, `najmanje` 0.3, `najvise` 0.95

**`klanje`**: `mesoNajmanje` 2, `meso` 1.15, `kozaOdMesa` 10, `kozaNajmanje` 2, `koza` 0.4

**`trgovina`** (trgovci, cijene i darovi): `zivotinjaKupnja` 1.3, `zivotinjaProdaja` 0.7, `zivotinjaVjerojatnost` 0.65, `muzjak` 0.35, `starost` 4, `starostRaspon` 6, `srebrnjaci` 120 (koliko trgovac nosi), `srebrnjaciRaspon` 260, `vrijednostRobe` 90, `vrijednostRobeRaspon` 170, `skupoOd` 15, `skupoUdio` 0.5, `kupnja` 1.32 (množitelj cijene), `odnosUcinak` 600, `prodaja` 0.76, `odnosNajvise` 9, `odnos` 2, `odnosPoVrijednosti` 70, `boravakSati` 15, `pogledSati` 14, `hod` 2.3, `dar` 40, `darOdnos` 10

**`naselja`** (tuđa naselja i njihov plijen): `poFrakciji` 6 (naselja svake frakcije na planetu), `branitelja` 9, `braniteljaFrakcija` 0.6, `najmanjeBranitelja` 4, `najviseBranitelja` 18, `napadOdnos` −200, `odredSitost` 0.8, `odredOdmor` 0.75, `plijenNovac` 70, `plijenNovacRaspon` 180, `plijenObroci` 10, `plijenObrociRaspon` 14, `plijenPovoji` 3, `plijenPovojiRaspon` 5, `plijenPoluge` 15, `plijenPolugeRaspon` 30, `plijenSklopovi` 2, `plijenSklopoviRaspon` 6, `plijenLumenitVjerojatnost` 0.6, `plijenLumenit` 6, `plijenLumenitRaspon` 12, `plijenOruzja` 2, `plijenOruzjaRaspon` 2, `plijenOruzjeKakvoca` 3, `plijenOklopVjerojatnost` 0.55, `plijenKaciga` 0.5, `plijenOklopKakvoca` 4, `opremaOdDana` 12, `rubZaPovlacenje` 13

**`signal`** (završnica s odašiljačem): `trajanje` 72 (sati rada odašiljača), `prviNapad` 18, `drugiNapad` 36, `treciNapad` 54

**`izrada`** (kakvoća i nalozi): `javiOd` 4 (kakvoća od koje igra javlja izradu), `nazivPoKolonistu` 0.45 (vjerojatnost da umjetnina nosi ime kolonista), `najvisiNalog` 400, `bacanja` 6 (broj pokušaja za kakvoću), `kakvocaOsnova` 0.14, `kakvocaPoRazini` 0.052, `majstorskaOd` 6, `najviseBezMajstorske` 4, `znamenitaOd` 9, `najviseBezZnamenite` 5, `najviseKakvoca` 6

**`udobnost`**: `poKakvoci` 0.06, `najmanje` 0.2, `krevet` 0.66, `nocniOrmaric` 0.12, `rast` 2, `pad` 0.03, `neudobno` 0.05, `vrloUdobno` 0.78, `udobno` 0.5

**`ljepota`**: `ukras` 4, `pod` 0.45, `prljavstinaNajvise` 3, `prljavstina` 1.4, `nered` 0.5, `priroda` 0.35, `krug` 4, `osnova` 0.5, `najmanjePolja` 12, `ucinak` 0.42, `promjena` 0.5, `ruzno` 0.2, `neugledno` 0.36, `prekrasno` 0.9, `lijepo` 0.7

**`soba`** (dojam sobe): `vrijednostIzrade` 0.5, `zauzetoPolje` 0.6, `ljepotaDjelitelj` 1.6, `cistocaOsnova` 1.3, `cistoca` 2.2, `rastDojma` 0.9, `bogatstvo` 330, `prostor` 20, `udioProsjeka` 0.68, `udioNajslabijeg` 0.32, `bodova` 40, `skladisteUdio` 0.3, `procjenaSati` 0.35, `najvisePolja` 300, `najmanjePolja` 2, `tijesnaDo` 5 (polja po ležaju), `udobnaDo` 9, `najviseSpavaonica` 180

**`cistoca`** (prljavština i čišćenje): `najviseUcinak` 1.5, `ucinak` 2, `cisto` 0.04, `maloPrljavo` 0.2, `prljavo` 0.5, `najvisePolja` 260, `najvisePoPolju` 4, `blato` 5, `blatoVjerojatnost` 0.09, `blatoTrosi` 2, `trajanje` 2.2, `sljedecaMrlja` 5, `sitost` 0.25, `odmor` 0.15, `kuhanje` 0.35 (vjerojatnost prljavštine)

**`zabava`** (slobodno vrijeme): `sitostOd` 0.3, `vecerOd` 17, `vecerDo` 22, `nuznoDo` 0.15, `navecerDo` 0.5, `bezZalihaDo` 0.1, `zalihaDana` 2, `zasicenost` 0.7, `hladnoca` 3, `udaljenost` 60, `kakvocaOsnova` 0.85, `poKakvoci` 0.075, `daljina` 140, `umjetninaUdaljenost` 45, `umjetninaIgraca` 4, `umjetnina` 0.85, `nebo` 0.72, `setnja` 0.7, `razgovor` 0.74, `nasumicno` 0.25, `sjedaloUdaljenost` 5, `pokusajNakon` 25, `neuspjehNakon` 20, `setnjaHod` 0.7, `sahZnanost` 0.15, `potkoveBorba` 0.1, `brzina` 0.4, `zasicenostUcinak` 0.7, `zasicenostRast` 0.11, `dovoljno` 0.96, `najdulje` 75, `sitostPrekid` 0.15, `odmorPrekid` 0.1, `pad` 0.034 (po satu), `zasicenostPad` 0.013, `ocajnaDosada` 0.06, `dosada` 0.2, `izvrsna` 0.85, `dobra` 0.62

**`razgovor`** (druženje i odnosi): `udaljenostZabave` 5, `udaljenost` 4, `ucestalost` 0.4, `poSatu` 1.9, `uspjeh` 0.74, `uspjehOdnos` 400, `uspjehRaspolozenje` 0.18, `uspjehPar` 0.1, `dobar` 3 (promjena odnosa), `los` −7, `zabava` 0.03

**`ucenje`** (rast vještina): `najvisaRazina` 10, `trajanje` 45 (sekunda rada po razini), `dar` 1.7

**`raspolozenje`** (učinci u bodovima): `ocajnaDosada` −12, `dosada` −5, `izvrsnaZabava` 7, `dobraZabava` 4, `neudobno` −3, `vrloUdobno` 6, `udobno` 3, `ruzno` −7, `neugledno` −3, `prekrasno` 7, `lijepo` 4, `polarnaSvjetlost` 6, `pomrcina` −2, `bolPrag` 0.06, `jakaBolPrag` 0.4, `bolOsnova` 3, `bol` 16, `bolestPrag` 0.1, `bolest` −5, `slabaProtezaDo` 0.7, `izgubljenNajvise` 10, `izgubljenDio` 5, `slabaProteza` −2, `brak` 7, `zaljubljenost` 6, `izgladnjelost` −16, `glad` −6, `iscrpljenost` −12, `umor` −4, `loseZdravlje` −8, `rane` −5, `smrzavanje` −12, `hladnoca` −5, `vrucina` −5, `toplaOdjeca` 2, `bezOdjece` −7, `osnova` 0.55, `bodova` 100, `promjena` 0.09 (po satu)

**`sucelje`**: `najviseCrteza` 400 (vlastitih crteža svih modova zajedno), `punihCrteza` 64 (broj crteža nakon kojeg se svi smanjuju), `niskaPotreba` 0.2

**`skrinja`** (nađene škrinje): `drevnaPredmeta` 3, `kolicinaOsnova` 0.6, `kolicinaRaspon` 0.8, `kakvocaOd` 2, `kakvocaRaspon` 3

**`kapsula`** (kriokapsule u ruševinama): `praznaDo` 0.3, `osobaDo` 0.55, `najviseLjudi` 9, `osobaZdravlje` 0.45, `ratnikOklop` 0.55

**`rusevine`** (ruševine na karti): `dvorana` 0.85, `kapsula` 0.85, `kipKakvoca` 4, `najmanje` 3, `raspon` 4, `udaljenostOd` 17, `udaljenostDo` 88, `kamene` 0.7, `ocuvanost` 0.55, `ocuvanostRaspon` 0.3, `pod` 0.55, `kip` 0.2

**`dvorana`** (zapečaćena dvorana): `upozorenje` 13 (udaljenost u poljima), `pogledSati` 8, `tezina` 0.5, `ljuskari` 2, `ljuskariDana` 6, `ljuskariPoOsobi` 0.4, `ljuskariNajmanje` 3, `ljuskariNajvise` 9, `rovaci` 0.6, `rovaciDana` 28, `rovaciNajvise` 4

**`zadaci`** (zadaci frakcija i nagrade): `srebrnjaci` 0.5 (udio nagrade), `srebrnjaciRaspon` 0.25, `predmeti` 0.4, `najvise` 4, `vrijednost` 130, `vrijednostDana` 60, `vrijednostPoDanu` 9, `nagradaDostava` 1.7, `rokDostava` 9 (dana), `rokDostavaRaspon` 6, `udaljenostOd` 6 (sati puta), `udaljenostDo` 34, `cuvaraOstava` 1.6, `cuvara` 2.6, `cuvaraOstavaDana` 16, `cuvaraDana` 10, `cuvaraNajmanje` 2, `cuvaraOstavaNajvise` 6, `cuvaraNajvise` 10, `nagradaTabor` 1.9, `nagradaOslobadanje` 0.7, `rok` 8 (dana), `rokRaspon` 7, `odnos` 12, `oslobodenZdravlje` 0.55, `oslobodenSitost` 0.5

**`tabor`** (odmetnički tabori): `ostava` 2.6 (množitelj plijena), `obicni` 0.8, `plijenDana` 50, `plijenRast` 40, `novac` 40, `novacRaspon` 60, `obroci` 6, `obrociRaspon` 10, `poluge` 8, `polugeRaspon` 10, `lumenit` 8, `lumenitRaspon` 12, `sklopovi` 3, `sklopoviRaspon` 4, `lijekovi` 3, `lijekoviRaspon` 5, `opremaKakvoca` 5, `opremaOdDana` 8

**`magla`** (otrovna magla): `pocetak` 0.02, `najvise` 1.05, `trovanje` 0.085 (po satu), `upozorenje` 0.5, `usjevi` 0.006, `smrtSati` 14

**`dan`** (tijek dana): `satTraje` 25 (sekunda igre po satu), `pocetak` 8, `izlazak` 5.5, `trajanje` 15, `zalazak` 20.5, `nocniOd` 5 (kolonist s osobinom noćna ptica spava od), `nocniDo` 12, `spavanjeOd` 22, `spavanjeDo` 5

**`kuhanje`**: `sirovina` 8 (sirovina po obroku), `najviseZalihe` 200, `zalihaObroka` 12 (početni cilj zalihe), `najviseObroka` 4 (po jednom kuhanju)

**`klima`** (vanjska temperatura): `razlika` 6 (dnevna razlika bioma bez vlastite vrijednosti), `dobaDana` 8 (dana u godišnjem dobu), `kisaHladi` 3, `najtoplijiSat` 14.5, `godisnjeDoba` 20 (stupnjeva na polu), `godisnjeDobaOsnova` 2, `godisnjeDobaNajmanje` 2, `godisnjeDobaNajvise` 16, `snijegOd` 1.5, `snijegPun` −5

**`tijelo`** (sposobnosti tijela, bol i ozljede): `ozljedaUmanjuje` 0.75, `udOsnova` 0.2, `udKraj` 0.8, `bolOziljak` 0.25, `bolOzljeda` 0.8, `bolPrag` 0.12, `bolSvijest` 0.55, `svijestNajmanje` 0.12, `kretanjeNajmanje` 0.16, `rukeNajmanje` 0.08, `vidNajmanje` 0.1, `boljeOko` 0.7, `slabijeOko` 0.3, `vidRadNajvise` 1.2, `rukeRadNajvise` 1.25, `rukeRadOsnova` 0.2, `rukeRadUcinak` 0.8, `vidRadOsnova` 0.45, `vidRadUcinak` 0.55, `hodNajvise` 1.25, `hodSvijestOsnova` 0.5, `hodSvijestUcinak` 0.5, `vidBorbaNajvise` 1.25, `vidBorba` 7 (razina borbe koju oduzima sljepoća), `rukeBorbaNajvise` 1.1, `rukeBorba` 5, `svijestBorba` 4, `zbrojPogodaka` 1.024 (zbroj vjerojatnosti svih dijelova tijela), `pogodakBezDijela` 0.35, `gubitakDijela` 0.6, `gubitakRana` 0.12, `ozljedaNajvise` 0.95

**`bolest`**: `miruje` 0.08, `lezi` 0.35, `njegaPrije` 2 (sati), `pocetak` 0.05, `pocetakPrivremena` 0.75, `sirovo` 0.035 (vjerojatnost trovanja), `kuhano` 0.022, `kuharNajvise` 10, `mocvarna` 0.6, `gripa` 0.82, `pjegavacOdDana` 12, `udioOboljelih` 0.2, `udioRaspon` 0.35, `prolazniSati` 20, `otpornostKrevet` 1.12, `gladOd` 0.1, `otpornostGlad` 0.7, `starostOd` 55, `otpornostStarost` 0.94, `upozorenje` 0.7, `oporavak` 1.1

**`upala`** (upala rana): `vjerojatnost` 0.3, `njega` 0.45, `najmanje` 0.02, `najvise` 0.3, `poRani` 5, `ranaNajmanje` 0.3, `prljavstina` 0.6, `nakonSati` 5, `nakonRaspon` 12, `bezNjegeSati` 7, `bezNjege` 0.011, `bezNjegeRana` 0.2, `bezNjegeNakon` 2

**`operacija`**: `uspjeh` 0.42, `uspjehPoRazini` 0.055, `uspjehLijek` 0.75, `uspjehLijekoviPrikaz` 0.255, `bolnica` 0.08, `prljavstina` 0.07, `ruke` 0.3, `najmanje` 0.1, `najvise` 0.98, `zdravljeNajmanje` 0.25, `zdravljeCijena` 0.1, `rana` 0.1, `propadaProteza` 0.5, `teskaOzljeda` 0.3, `teska` 0.35, `laksa` 0.14, `neuspjehNajmanje` 0.05, `krvarenje` 0.7, `trajanje` 13

**`ljubav`** (veze, prosidbe i vjenčanja): `krevetZajedno` −300, `krevetPar` −60, `krevetSam` 70, `zajednoSati` 9, `zajednoVjerojatnost` 0.6, `razgovorPar` 0.5, `razgovorOdnos` 3, `prekidOd` −5, `prekid` 0.25, `prekidOdnos` −10, `zarukeOd` 50, `zarukeSati` 72, `zaruke` 0.2, `vjencanjeNakon` 18 (sati), `vezaOd` 24, `veza` 0.22, `neuzvracenaOd` 28, `neuzvracena` 0.02, `neuzvracenaOdnos` 6, `gostSitost` 0.2, `odgodaVjencanja` 12, `vjencanjeOd` 8, `vjencanjeDo` 19, `vjencanjeNajdulje` 5, `gostiKrug` 6, `pogledSati` 5, `vjencanjeTrajanje` 11

**`odnosi`** (pragovi odnosa): `najvise` 100, `najmanje` −100, `neprijatelji` −75, `saveznici` 75, `frakcijaNajmanje` −100, `frakcijaNajvise` 100, `najboljiPrijatelji` 70, `prijatelji` 35, `dobriPoznanici` 10, `poznanici` −15, `napeto` −45

**`slom`** (živčani slomovi): `prag` 0.2 (raspoloženje ispod kojeg prijeti slom), `prejedanjeZaliha` 1.5 (dana hrane), `pijankaPivo` 2, `bijesOd` 0.55 (udio praga), `paljenjeOd` 0.3, `trajanjeSati` 16, `lutanjeHod` 0.6, `mirNakon` 30 (sati), `tucaTrajanje` 45, `paljenjeTrajanje` 60, `trajanje` 85, `prejedanjeKomada` 5, `pijanstvoSati` 6, `uvredaOdnos` 8, `razbijanjeUdaljenost` 30, `razbijanjeBroj` 2, `razbijanjeSteta` 6, `paljenjeUdaljenost` 40, `paljenjeBroj` 2, `tucaZdravlje` 0.4, `tucaRazmak` 1.5, `tucaVjestina` 4, `tucaUzvraca` 0.65, `tucaOdnos` 5, `tucaPrestaje` 0.4, `durenje` 90 (sekunde), `mirNakonDurenja` 30 (sati), `durenjeHod` 0.6, `vjerojatnost` 0.35 (po satu ispod praga)

**`karavana`** (putovanja): `najkraciPut` 4 (sati), `satiPoPolju` 2.2, `hrana` 0.62 (sitosti po osobi na dan), `nosivost` 130, `zasjeda` 0.12 (vjerojatnost), `zasjedaZdravljeNajmanje` 0.35, `zasjedaZdravlje` 0.2, `zasjedaTeret` 0.8 (udio koji ostaje), `povratakSitost` 0.5, `povratakOdmor` 0.6, `novoNaseljeMir` 30 (sati), `novoNaseljeDrvo` 30

**`zarobljenici`** (zatvor, novačenje i bijeg): `dovedenZdravlje` 14, `zdravljePada` 8, `rana` 0.5, `krvarenje` 7 (sati do smrti bez pomoći), `krvarenjeRaspon` 7, `hod` 1.1, `pauza` 5, `pauzaRaspon` 9, `bijegUdar` 1.5, `bijegHod` 1.05, `oslobodenZdravlje` 25, `oslobodenOdnos` 12, `otpor` 3 (početni otpor novačenju), `otporRaspon` 9, `sitost` 0.45, `prviRazgovor` 2, `pristupioSitost` 0.3, `pristupioOdmor` 0.8, `pristupioZdravlje` 0.4, `ranaPrag` 0.03, `glad` 0.62 (sitosti po danu), `smrtOdGladi` 40, `oporavak` 36, `ustaje` 0.36, `bijegZdravlje` 0.55, `bijegDana` 24, `hraniDo` 0.4, `vodenje` 0.75, `lijecenje` 6, `lijecenjePovoj` 7, `razgovor` 6 (sekunde), `razgovorRazmak` 9 (sati), `slamanje` 0.8 (pad otpora), `slamanjePoRazini` 0.17, `slamanjeOsnova` 0.7, `slamanjeRaspolozenje` 0.6, `pristaje` 0.4, `pristajePoRazini` 0.05

**`oklop`**: `najvise` 0.85, `udioGlave` 0.35, `udioTijela` 0.65, `ogrtac` 0.05, `bezSteteUdio` 2 (dijeli vjerojatnost potpune zaštite), `pola` 0.5, `borcaOsnova` 0.7, `borcaRaspon` 0.6

**`oprema`** (kad kolonist mijenja opremu): `odabranoOruzje` 9, `boljeOruzje` 1.05 (koliko puta oružje mora biti bolje), `boljiOklop` 0.02, `odjeca` 3

**`put`** (kako napadači biraju put): `kupolaDomet` 12 (područje koje napadači izbjegavaju), `zamkaOpasnost` 60, `kupolaOpasnost` 9, `zidZaKopace` 8 (dodatna cijena puta neprijatelja), `zidZaNapadace` 16, `zamka` 12

**`otkup`** (povratak otetih): `oslobodeniZdravlje` 0.25, `vracenZdravlje` 0.6, `vracenSitost` 0.6, `vracenOdmor` 0.6, `cijena` 90, `cijenaPoRazini` 14, `placenZdravlje` 0.7, `placenSitost` 0.6

**`otmica`** (otmice i krađe): `poKolonistu` 3 (dijeli broj kolonista), `udaljenostPobjeda` 300, `udaljenost` 26, `vjerojatnost` 0.65, `bezKrade` 0.45, `najmanjaVrijednost` 6, `predmetUdaljenost` 24, `najvisePredmeta` 20, `poPolju` 2, `pogledSati` 8, `nosivost` 30, `hod` 1.05

**`eksplozija`**: `rub` 0.3, `slabljenje` 0.55, `dosegOd` −3, `dosegDo` 3, `gradevine` 1.1, `pozar` 0.06

**`zamka`**: `steta` 34, `stetaRaspon` 22

**`saveznici`** (pomoć saveznika): `odlazeNakon` 7 (sekunde bez neprijatelja), `vjestina` 4, `hod` 1.1, `razmakPoziva` 18 (sati), `cijena` −25 (promjena odnosa), `boraca` 3, `prijetnjaPoBorcu` 9 (dijeli prijetnju), `najmanje` 3, `najvise` 7, `opremaOdDana` 12, `trgovciDana` 5, `trgovciCijena` −15

**`minobacac`**: `nosi` 5 (granata u jednom dopremanju), `brzinaOsnova` 0.7, `brzinaPoRazini` 0.05, `punjenje` 8, `rasipanje` 5.5, `rasipanjePoRazini` 0.3, `eksplozija` 2.5, `steta` 46, `iskustvo` 5, `lukNajvise` 9, `najmanjaUdaljenost` 9

**`krov`** (krovovi i urušavanje): `raspon` 30 (kvadrat najvećeg razmaka od oslonca), `pucaSekundi` 4, `pucaRaspon` 3, `pogledSati` 2, `stetaStijena` 48, `stetaKrov` 12, `unistavaPredmete` 2 (dijeli količinu predmeta), `gromada` 0.7, `razmakPoruka` 8

**`struja`**: `baterija` 60 (kapacitet), `svjetlostDomet` 4.6, `vjetarNajmanje` 0.3, `vjetarRaspon` 0.7, `vjetarPromjena` 2.5 (sati između promjena), `sunceOd` 0.05, `suncePuno` 0.6, `svjetloDo` 6.5 (sat gašenja svjetiljki), `svjetloOd` 18.5, `vjetrenjaca` 9, `suncanaPloca` 10

**`prioriteti`** (zadani prioriteti poslova): `vjestina` 2, `nosenje` 3, `znanostICiscenje` 3, `lovacOdRazine` 3, `lovac` 2, `lov` 3, `ostalo` 2

**`rad`** (brzina rada): `osnova` 0.65 (brzina rada = osnova + poRazini × razina), `poRazini` 0.09, `bezVjestine` 4 (razina za poslove bez vještine), `raspolozenjeOsnova` 0.8, `raspolozenjeUcinak` 0.4, `hladnocaPrag` 0.5, `hladnoca` 0.75 (množitelj), `pijanstvo` 0.85 (množitelj), `alati` 1.25 (množitelj istraživanja Bolji alati)

**`hod`** (brzina hoda i cijena tla): `plitkaVoda` 2.6 (cijena polja; veće je sporije), `blato` 1.7, `snijeg` 1.3, `pod` 0.88, `stablo` 1.4, `grm` 0.6, `ograda` 3, `brzina` 3.1 (polja u sekundi), `umoranOd` 0.12, `umoran` 0.7 (množitelj), `ranjenOd` 0.4, `ranjen` 0.75 (množitelj)

**`toplina`** (grijanje soba i tjelesna toplina): `hladnjaca` 2 (najviša temperatura koja se računa kao hladnjača), `vatraDomet` 3.2, `krajVatre` 15, `uLezaju` 4, `najmanjeOgrtac` −14 (najniža ugodna temperatura), `najmanjeGolo` 13, `najmanjeOdjeca` 7, `grijalicaDo` 21, `rashladnikDo` −4, `gubitakZatvoreno` 0.3, `gubitakOtvoreno` 1.6, `sobaNajvise` 23, `ognjiste` 230 (snaga grijanja), `stednjakDo` 16, `talionicaDo` 18, `stednjak` 40, `grijalica` 260, `rashladnik` 300, `smrzavanje` 240 (stupanj-sati do potpune hladnoće), `zagrijavanje` 0.28, `smrtOdHladnoce` 36 (sati), `upozorenje` 0.7, `upozorenjeKraj` 0.2, `traziToplo` 0.65, `sobaBlize` 8, `ugrijan` 0.12, `grijanjeNajdulje` 150, `smrzavaOd` 0.5, `vrucinaOd` 35

**`kvarenje`**: `hladnoDo` 10, `hladnoOsnova` 0.1, `hladnoPoStupnju` 0.09, `vruceOd` 28, `vruce` 1.5, `razmakPoruka` 18

**`rudarenje`** (trajanje i količine): `rudaKolicina` 12, `kamenKolicina` 6, `gromada` 12, `gromadaZeljezoDo` 22 (postotak), `gromadaZeljezo` 6, `gromadaBakarDo` 40 (postotak), `gromadaBakar` 6, `gromadaLumenitDo` 48 (postotak), `gromadaLumenit` 2

**`sjeca`**: `suhoStablo` 10, `stablo` 18, `najmanjeVelicina` 0.7, `najviseVelicina` 1.3

**`berba`**: `sanduk` 15, `novoBobicaDana` 6, `grm` 8, `kaktus` 5

**`dnevnik`**: `duljina` 20

**`planet`** (nastanak planeta i bioma): `oborineRaspon` 2600 (mm godišnje), `oborineNajmanje` 80 (mm godišnje), `razinaMora` 0.485, `toplinaEkvator` 30, `toplinaPad` 1.35, `toplinaRaspon` 62, `toplinaSarolikost` 14, `toplinaVisina` 9 (pad po visini), `kisaOduzima` 0.28, `kisaMnozi` 2.3, `reljefVisina` 0.12, `vrhoviOd` 0.7, `planineOd` 0.62, `brezuljciOd` 0.52, `ledNaMoru` −14, `led` −12, `jelovaDo` 9, `jelovaKisa` 0.3, `blagaDo` 20, `mocvaraKisa` 0.72, `blagaKisa` 0.36, `stepaKisa` 0.2, `kisnaKisa` 0.62, `toplaMocvaraKisa` 0.82, `savanaKisa` 0.33

**`zalihe`**: `hrpa` 75 (najveća hrpa), `nosivost` 40 (koliko kolonist nosi)

## Kad nešto ne radi

Upozorenja su u izborniku Modovi, ispod naziva moda.

| Poruka ili pojava | Rješenje |
|---|---|
| „Kod nije ispravan JSON” | Provjeri redak koji igra navodi. Najčešće nedostaje zarez između stavki, postoji zarez viška ili nedostaje zagrada. |
| „Modu nedostaje polje id ili naziv” | Dodaj ih na početak objekta. |
| „nepoznato …” | Ključ nije na popisu, pogrešno je napisan ili pripada drugom modu, pa treba oblik `id_moda:kljuc`. |
| „nepoznato polje …” | Polje ne postoji u tom odjeljku. |
| „… ne postoji” | `mijenja`, `zamjenjuje` ili `uklanja` pokazuje na nepostojeću stavku, konstantu ili tekst. |
| „recept … nije potpun” | Nedostaje radionica, ulaz ili izlaz. |
| „Mod nije primijenjen” | Nedostaje drugi mod, dva moda nisu spojiva ili mod ima pogrešku. Razlog piše u nastavku. |
| „Sukob s modom …” | Dva moda mijenjaju isto polje. Promijeni redoslijed strelicama ili koristi `dodaj` i `ukloni`. |
| Građevina se ne vidi u izborniku | Provjeri karticu i je li potrebno znanje istraženo. |
| Recept se ne izrađuje | Pod Upravljanje → Nalozi povećaj traženu zalihu, provjeri sastojke i razinu vještine. |
| Uređaj ne radi | `trosi` traži struju, a električna građevina kabel. |
| Naredba se ne izvršava | Provjeri `cilj`, je li `posao` uključen kolonistima u Upravljanju i je li potrebno znanje istraženo. |
| Gumb se ne vidi | Provjeri `uvjeti` i pogledaj pod **Više**. |
| Životinja ne odlazi u obor | Obor mora biti zatvoren i imati oznaku. |
| Novi biom se ne pojavljuje | Treba novi svijet i polje `pojava`. |

### Popis za provjeru

- [ ] JSON je jedan cijeli objekt bez komentara i zareza viška.
- [ ] `id` i `naziv` su na početku.
- [ ] Svi ključevi na koje se mod poziva postoje u popisu, u istom modu ili u modu navedenom u `treba`.
- [ ] Nijedan `kljuc` nije jednak ključu igre u istom odjeljku.
- [ ] Svaki recept ima radionicu, ulaz i točno jedan izlaz.
- [ ] Svaki novi predmet ima izvor, a svako oružje recept.
- [ ] Svako novo znanje nešto otključava.
- [ ] Postojeći popisi mijenjaju se pomoću `dodaj` i `ukloni`, osim kad ih želiš cijele zamijeniti.
- [ ] U igri pokraj moda nema upozorenja.

Izbornik s kodom moda uvijek prikazuje ono što je igra spremila. Zato je i dobar polazak za sljedeći mod: otvori **Kod**, kopiraj, promijeni `id` i nastavi.
## JavaScript u modu

JSON pokriva većinu modova. Kod dodaj samo za ponašanje koje JSON ne može opisati. Kod i JSON čine jedan mod, pa sadržaj (predmete, građevine, tekstove) i dalje piši u JSON-u.

### Kako dodati kod

U JSON-u polje `kod` sadrži cijeli kod kao tekst ili popis redaka, a `api` je `4`:

```text
{ "id": "moj_mod", "naziv": "Moj mod", "api": 4, "kod": ["igra.poruka('Bok!');", "igra.na('dan', () => igra.poruka('Novi dan'));"] }
```

Igra prihvaća i ovo:

- **Zalijepi kod:** odgovor AI-ja s jednim blokom `json` i jednim blokom `js`. Igra ih sama spoji.
- **Učitaj JSON datoteku:** `.json` i `.js` odabrani zajedno. Spajaju se ako imaju isti naziv ili ako je odabran samo jedan par.
- **Samo `.js`:** podaci stoje u komentarima na početku: `// id: moj_mod`, `// naziv: Moj mod`, `// verzija: 1.0`, `// api: 4`, `// treba: drugi_mod`.

### Dopuštenje i pogreške

- Mod s kodom ne radi dok igrač u izborniku Modovi ne odabere **Dopusti kod**. Kod ima pristup spremljenim igrama i internetu, pa ga dopusti samo ako vjeruješ autoru.
- Dopuštenje vrijedi za točno taj kod. Nakon svake izmjene traži se ponovno.
- Kad kod baci pogrešku, igra ga zaustavlja, vraća izvorne funkcije i pokazuje naziv moda, poruku i redak. Sadržaj iz JSON-a ostaje.
- Beskonačna petlja može zamrznuti stranicu. Tada otvori igru s `#sigurno` na kraju adrese i isključi mod.
- Isključivanje i izmjena moda s kodom ponovno učitavaju stranicu.

### Kako se kod izvodi

Kod se izvodi jednom, pri pokretanju igre i **prije** nego što su popisi sadržaja složeni. Zato na početku samo prijavi što želiš (`igra.na`, `igra.komponenta`, `igra.posao`, `igra.omotaj`…), a s kolonijom radi unutar tih funkcija. Dostupne su dvije varijable:

- `igra`: sve funkcije iz ovog poglavlja
- `mod`: podaci tvoga moda

Polje karte je broj od 0 do 39999: `igra.polje(x, y)` ga računa, a `igra.xy(polje)` vraća `[x, y]`. Karta je 200 × 200. Kolonist i stvorenje su objekti s položajem `x`, `y` (sredina polja je na ,5). Vrijeme `sati` su sati igre, a `dt` sekunde simulacije.

Ključevi sadržaja pišu se kao u JSON-u: `'drvo'`, vlastiti `'sir'`, tuđi `'id_moda:sir'`. Funkcije vraćaju **unutarnje** ključeve (npr. `'mojmod_sir'`, a kod ugrađenih `'stove'`), pa ih uspoređuj s `igra.kljuc('gradevine', 'stednjak')`.

### Kuke

`igra.na(ime, funkcija, redoslijed)` poziva funkciju kad se nešto dogodi. Manji redoslijed ide prije, zadano je 0. Vraća funkciju kojom se kuka odjavljuje.

| Kuka | Kad i s čim |
|---|---|
| `sadrzaj` | Popisi sadržaja upravo su složeni. Ovdje se mogu izravno mijenjati. |
| `pokretanje` | Izbornik je spreman |
| `kolonija` | `{ nova }`: kolonija je otvorena, nova ili učitana |
| `spremanje` | Neposredno prije spremanja |
| `otkucaj` | `dt`: svaki korak simulacije, 30 puta u sekundi. Neka bude brzo. |
| `tik` | `sati`: otprilike svakih 0,6 sekundi igre. Najbolje mjesto za većinu pravila. |
| `sat`, `dan` | Novi sat (0 do 23) i novi dan |
| `gradnja`, `izrada`, `istrazeno`, `dogadaj` | `{ kljuc, polje, kolonist }` |
| `rusenje` | `{ kljuc, polje }`: građevina nestaje |
| `napad`, `napadOdbijen`, `dolazak`, `zadatak` | Napad, obrana, novi kolonist, obavljen zadatak |
| `smrt` | `{ polje }`: umro je kolonist |
| `uginulo` | `{ stvorenje, izvor }`: životinja ili neprijatelj |
| `steta` | `(iznos, { cilj, izvor })`: vrati novi iznos. Nula poništava štetu. |
| `pogodak` | `(vjerojatnost, { napadac, cilj, oruzje })`: vrati novu vjerojatnost, 0 do 1 |
| `osjecaji` | `{ kolonist, popis }`: dodaj u popis `['Naziv', raspolozenje]` |
| `karta` | `karta`: nova karta je nastala, vidi [Karta](#karta) |
| `crtanje` | `(ctx, p)`: crtanje iznad karte, vidi [Crtanje](#crtanje) |
| `sprajtovi` | `(crtaj, dt)`: `crtaj('drvo', x, y, polumjer, kut)` crta ugrađeni ili tvoj crtež u svijetu |
| `dodir` | `{ x, y, polje }`: dodir karte. Vrati `true` ako si ga obradio. |
| `tipka` | Događaj tipkovnice. Vrati `true` ako si ga obradio. |

```js
// Prvih pet dana neprijatelji nanose upola manju štetu.
igra.na('steta', (iznos, { cilj, izvor }) => {
  if (igra.dan <= 5 && izvor && igra.neprijatelj(izvor)) return iznos / 2;
});

// Kolonisti vole kišne dane.
igra.na('osjecaji', ({ popis }) => {
  if (igra.unutra.raining()) popis.push(['Miris kiše', 3]);
});
```

### Podaci moda

| Izraz | Što čuva |
|---|---|
| `mod.id`, `mod.naziv`, `mod.verzija` | |
| `mod.podaci` | Objekt u spremljenoj igri, zajednički svim kolonijama |
| `mod.kolonija` | Objekt u spremljenoj igri, zaseban za svaku koloniju |
| `mod.oznaka(bice)` | Objekt vezan uz kolonista, životinju ili neprijatelja |
| `mod.postavke.kljuc` | Postavke koje igrač mijenja, zajedničke svim igrama |

U podatke stavljaj samo ono što se može zapisati u JSON (brojke, tekst, popise i objekte), najviše 2 MB. Ne drži reference na koloniste, nego njihov `id`.

Postavke se prijavljuju ovako, a igraču se pojavljuju pod **Modovi → Postavke**:

```js
igra.postavka('tezina', { naziv: 'Težina', vrsta: 'izbor', izbori: { lako: 'Lako', tesko: 'Teško' }, zadano: 'lako' });
igra.postavka('kolicina', { naziv: 'Količina', vrsta: 'broj', najmanje: 1, najvise: 20, korak: 1, zadano: 5 });
igra.postavka('poruke', { naziv: 'Prikaži poruke', zadano: true, promjena: v => igra.zapis('poruke', v) });

igra.na('dan', () => {
  mod.podaci.dana = (mod.podaci.dana || 0) + 1;
  if (mod.postavke.poruke) igra.poruka('Dana s ovim modom: ' + mod.podaci.dana);
});
```

### Sadržaj iz koda

- `igra.dodaj('predmeti', zapis)` ili `igra.dodaj({ predmeti: [ … ], konstante: { … } })` dodaje JSON sadržaj, korisno kad ga stvaraš petljom. Radi samo na početku koda.
- `igra.kljuc(odjeljak, kljuc)` vraća unutarnji ključ, a `igra.registar(odjeljak)` popis svih stavki u unutarnjem obliku.

JSON može pozvati tvoj kod:

- `igra.radnja('ime', x => { … })` daje korak `"kod:ime"` za sva polja s [koracima](#radnje). `x` ima `polje` i `kolonist` kad postoje.
- `igra.mjera('ime', () => broj)` daje mjeru `"kod:ime"` za [uvjete](#uvjeti) i tekst.

```js
for (const [kljuc, naziv, boja] of [['crveni', 'Crveni lampion', '#ff8f8f'], ['plavi', 'Plavi lampion', '#8fc7f2']])
  igra.dodaj('gradevine', { kljuc, naziv, boja, izgled: 'baklja', svjetlo: true, ljepota: 3, kartica: 'ukras', cijena: { drvo: 4 } });

igra.radnja('blagdan', () => {
  for (const k of igra.kolonisti) igra.potreba(k, 'zabava', 0.5);
  igra.poruka('Blagdan!');
});
igra.mjera('lampiona', () => igra.gradevine('crveni').length + igra.gradevine('plavi').length);
igra.dodaj('okidaci', { kljuc: 'puno', uvjeti: { 'kod:lampiona': 5 }, radi: 'kod:blagdan' });
```

### Komponente iz koda

`igra.komponenta(kljuc, opis)` stvara [komponentu](#komponente) koju građevina u JSON-u uključuje s `"komponente": { "kljuc": { … } }`. Sve funkcije su neobavezne i primaju `g`:

| `g` | Opis |
|---|---|
| `g.polje`, `g.kljuc` | Polje (kod većih gornje lijevo) i vrsta građevine |
| `g.parametri` | Parametri iz JSON-a, uz zadane iz `parametri` |
| `g.stanje` | Objekt ove građevine, čuva se u spremljenoj igri |
| `g.radi`, `g.struja` | Je li uključena i ima li struje |

| Funkcija | Kad se poziva |
|---|---|
| `sagradi(g)`, `makni(g)` | Građevina je dovršena ili nestaje |
| `tik(g, sati)` | Redovito dok je uključena |
| `kartica(g)` | Vraća tekst za karticu građevine |
| `gumbi: [ { naziv, uvjet(g), radi(g) } ]` | Gumbi na kartici |
| `crtaj(ctx, g, p)` | Crtanje iznad građevine, `p.sredina` je `{ x, y }` |
| `polja: { … }` | JSON polja koja komponenta uz to daje, npr. `{ svjetlo: true }` |

```js
igra.komponenta('kosnica', {
  parametri: { med: 2 },
  sagradi: g => { g.stanje.puna = 0; },
  tik: (g, sati) => { if (igra.temperatura(g.polje) > 12) g.stanje.puna = Math.min(1, g.stanje.puna + sati / 48); },
  kartica: g => 'Med: ' + Math.floor(g.stanje.puna * 100) + ' %',
  gumbi: [ { naziv: 'Izvadi med', uvjet: g => g.stanje.puna >= 1, radi: g => { g.stanje.puna = 0; igra.ispusti('bobice', g.parametri.med * 10, g.polje); } } ]
});
igra.dodaj('gradevine', { kljuc: 'kosnica', naziv: 'Košnica', izgled: 'bacva', kartica: 'farma', cijena: { drvo: 15 }, komponente: { kosnica: { med: 3 } } });
```

### Poslovi kolonista

`igra.posao(opis)` dodaje posao koji kolonisti sami biraju prema prioritetima.

| Polje | Opis |
|---|---|
| `kljuc`, `naziv` | |
| `posao` | [Posao](#poslovi) čiji prioritet vrijedi, `gradnja` |
| `vjestina` | Vještina koja ubrzava rad |
| `trazi(kolonist)` | Vraća `polje`, `{ polje, vaznost, … }` ili `null`. `vaznost` (−1000 do 1000) povećava prednost. Poziva se često, pa neka bude brzo. |
| `trajanje` | Sekundi rada, 4 |
| `vrijedi(kolonist, zadatak)` | `false` prekida posao |
| `radi(kolonist, zadatak, dt)` | Svaki korak rada. `true` završava ranije. |
| `gotovo(kolonist, zadatak)` | Posao je obavljen |
| `stanje`, `zvuk` | Tekst na kartici i zvuk rada |

```js
// Kolonisti sami skupljaju kamenje razbacano po travi oko mjesta slijetanja.
igra.posao({
  kljuc: 'skupi', naziv: 'Skuplja kamenje', posao: 'nosenje', trajanje: 2,
  trazi: kolonist => {
    const p = igra.poljeOd(kolonist);
    const i = igra.blizu(p, j => igra.objekt(j) === 'gromada', 12);
    return i < 0 ? null : { polje: i, vaznost: -50 };
  },
  vrijedi: (kolonist, z) => igra.objekt(z.polje) === 'gromada',
  gotovo: (kolonist, z) => { igra.objekt(z.polje, null); igra.ispusti('kamen', 4, z.polje); }
});
```

### Sustavi

`igra.sustav({ kljuc, svakih, radi, crtaj })` skraćeni je zapis za vlastito pravilo svijeta. `svakih` su sati igre ili `'otkucaj'`, `radi` prima protekle sate (ili `dt`), a `crtaj` je kao kuka `crtanje`.

### Karta

Kuka `karta` mijenja novu kartu prije slijetanja. Rezultat se sprema, pa postojeća karta ostaje ista i kad se mod promijeni ili isključi. Prostor oko mjesta slijetanja je zaštićen.

| Izraz | Opis |
|---|---|
| `karta.sirina`, `karta.mjesto`, `karta.biom` | 200, `[x, y]` slijetanja i ključ bioma |
| `karta.polje(x, y)`, `karta.xy(polje)` | |
| `karta.slucajno()` | Slučajan broj 0 do 1, isti za isto mjesto. Koristi ga umjesto `Math.random()`. |
| `karta.tlo(polje, vrijednost)` | Ključ iz `tla` |
| `karta.stijena(polje, vrijednost)` | 0 ništa, 1 stijena, ključ iz `rude`, 5 drveni i 6 kameni zid |
| `karta.voda(polje, dubina)` | 0 do 255. Iznad 150 je duboka. |
| `karta.plodnost(polje, vrijednost)` | 0 do 1 |
| `karta.objekt(polje, kljuc)` | Ključ iz `objekti` ili `null` |

Bez drugog podatka funkcija vraća sadašnju vrijednost.

```js
// Kružno jezero blizu mjesta slijetanja.
igra.na('karta', karta => {
  const [mx, my] = karta.mjesto, x0 = mx + 14, y0 = my, r = 4 + karta.slucajno() * 3;
  for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) {
    const d = Math.hypot(x, y);
    if (d < r) karta.voda(karta.polje(x0 + x, y0 + y), d < r - 1.5 ? 220 : 140);
    else if (d < r + 1.2) karta.tlo(karta.polje(x0 + x, y0 + y), 'pijesak');
  }
});
```

### Crtanje

`ctx` je `CanvasRenderingContext2D` preko cijele karte. `p.x(x)` i `p.y(y)` pretvaraju položaj u svijetu u točke zaslona, `p.z` je veličina polja u točkama, a `p.tekst(tekst, x, y, velicina, boja)` ispisuje natpis. Crtanje ne smije mijenjati stanje igre.

```js
igra.na('crtanje', (ctx, p) => {
  if (p.z < 14) return;
  for (const k of igra.kolonisti) if (k.hp < 0.4) {
    ctx.strokeStyle = '#ff6a5a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(p.x(k.x), p.y(k.y), p.z * 0.8, 0, 7); ctx.stroke();
  }
});
```

### Izmjena postojećih funkcija

| Poziv | Što radi |
|---|---|
| `igra.omotaj('ime', (izvorna, ...podaci) => { … })` | Tvoja se funkcija poziva umjesto izvorne, a izvornu možeš pozvati ili preskočiti |
| `igra.zamijeni('ime', (...podaci) => { … })` | Potpuna zamjena |
| `igra.unutra.ime` | Čita i mijenja bilo koji unutarnji objekt ili funkciju |

Ime može biti i funkcija u objektu, npr. `'EV.raid'`. Kad više modova omota istu funkciju, svaki dobiva prethodnu kao izvornu. Daj prednost omotu pred zamjenom.

```js
// Vjetrenjače daju 20 % više struje, a kolonisti se kreću brže po podu.
igra.omotaj('wind', izvorna => izvorna() * 1.2);
igra.omotaj('tcost', (izvorna, polje) => igra.unutra.C.flr.has(polje) ? izvorna(polje) * 0.8 : izvorna(polje));
```

Unutarnja imena nisu dio API-ja i mogu se promijeniti u novoj inačici igre. Najkorisnija:

| Ime | Što je |
|---|---|
| `G`, `C` | Stanje igre (`G.day`, `G.time`, `G.W` svijet, `G.map` karta) i trenutačna kolonija |
| `C.col`, `C.mob` | Kolonisti i stvorenja |
| `C.items`, `C.bld`, `C.flr`, `C.field`, `C.zone`, `C.bp`, `C.des` | Predmeti, građevine, podovi, polja, skladište, nacrti i naredbe, sve po polju |
| `C.tech`, `C.fire`, `C.net`, `C.rooms` | Znanja, požar, strujne mreže i sobe |
| `ITEM`, `BLD`, `REC`, `KIND`, `TECH`, `CROP`, `FACT`, `WP`, `TH`, `KON` | Popisi sadržaja i konstante |
| `think(c)`, `run(c, dt)`, `finish(c, posao)` | Odabir posla, rad i dovršetak |
| `workRate(c, radnja)`, `walk(c, dt)`, `feelings(c)` | Brzina rada, hod i osjećaji |
| `strike(a, b, oruzje, razina)`, `hurt(b, iznos, izvor)`, `kill(b, izvor)` | Borba |
| `simulate(dt)`, `climate(sati)`, `story()`, `social(sati)` | Korak igre, struja i toplina, odabir događaja, razgovori |
| `wind()`, `sunK()`, `outT()`, `raining()` | Vjetar, sunce, temperatura vani i kiša |
| `route(od, do, uz)`, `tcost(polje)`, `passable(polje)` | Put, cijena hoda i prohodnost |
| `genMap(planet, polje)`, `drawMap()`, `overlay()`, `hud()` | Karta, crtanje svijeta, crtanje oznaka i podaci na zaslonu |

Kolonist ima `id`, `n` (ime), `x`, `y`, `hp` (0 do 1), `food`, `rest`, `joy`, `mood`, `sk` (vještine: `sk.build.l` je razina), `tr` (osobine), `pr` (prioriteti), `wp` (oružje), `job`, `dn` (bez svijesti). Stvorenje ima `id`, `k` (vrsta), `x`, `y`, `hp`, a neprijatelj i `fac` (frakcija).

### Pregled funkcija

Stanje:

| Izraz | Opis |
|---|---|
| `igra.api` | Inačica API-ja, sada 4 |
| `igra.uKoloniji`, `igra.dan`, `igra.sat`, `igra.sati()` | Je li otvorena karta, dan, sat (0 do 24) i ukupno sati |
| `igra.brzina` | 0 do 3, može se i zadati |
| `igra.kolonisti`, `igra.stvorenja` | Popisi |
| `igra.neprijatelj(bice)` | |

Karta:

| Izraz | Opis |
|---|---|
| `igra.polje(x, y)`, `igra.xy(polje)`, `igra.poljeOd(bice)` | |
| `igra.udaljenost(a, b)` | Između bića ili polja |
| `igra.slobodno(polje)`, `igra.prohodno(polje)` | Bez ičega na polju, i može li se hodati |
| `igra.blizu(polje, uvjet, polumjer)` | Najbliže polje koje ispunjava uvjet ili −1 |
| `igra.dohvatljivo(bice, polje)`, `igra.put(od, do)` | Može li doći, i popis polja puta ili `null` |
| `igra.podKrovom(polje)`, `igra.temperatura(polje)`, `igra.struja(polje)` | Bez polja `temperatura()` je vanjska |
| `igra.gradevina(polje)`, `igra.gradevine(kljuc)` | Unutarnji ključ, i popis `{ polje, kljuc }` |
| `igra.postavi(kljuc, polje, okret)` | Postavlja gotovu građevinu, zid ili pod. Vraća `false` ako nema mjesta. |
| `igra.ukloni(polje)` | Miče građevinu, zid ili objekt |
| `igra.stijena(polje, vrijednost)`, `igra.objekt(polje, kljuc)` | Čita ili mijenja, `null` miče objekt |

Predmeti i bića:

| Izraz | Opis |
|---|---|
| `igra.ispusti(predmet, kolicina, polje)` | Bez polja padaju kod naselja |
| `igra.zaliha(predmet)`, `igra.potrosi(predmet, kolicina)` | `potrosi` vraća `false` ako nema dovoljno |
| `igra.predmet(polje)` | `{ kljuc, naziv, kolicina }` ili `null` |
| `igra.stvori(vrsta, polje)` | Životinja, bez polja na rubu karte |
| `igra.napad({ frakcija, nacin })`, `igra.dogadaj(kljuc)` | |
| `igra.ozlijedi(bice, iznos, izvor)` | Kolonistu 100 odgovara cijelom zdravlju |
| `igra.eksplozija(x, y, polumjer, steta)`, `igra.zapali(polje)` | |
| `igra.misao(kolonist, kljuc)`, `igra.potreba(kolonist, kljuc, promjena)` | `potreba` vraća razinu 0 do 1 |
| `igra.brojac(kljuc, vrijednost)`, `igra.znanje(kljuc)` | Bez vrijednosti samo čita |
| `igra.mjeri('predmet:drvo')` | Bilo koja [mjera](#uvjeti) |
| `igra.radi(koraci, { polje, kolonist })` | Izvodi [korake](#radnje) iz JSON-a |

Sučelje:

| Izraz | Opis |
|---|---|
| `igra.poruka(tekst, losa)`, `igra.dnevnik(tekst, losa)` | Kratka poruka, i poruka koja ostaje u dnevniku |
| `igra.zvuk(kljuc, x, y)`, `igra.kamera(x, y, zum)` | |
| `igra.prozor(naslov, sadrzaj, gumbi)` | `sadrzaj` je tekst, popis [dijelova prozora](#prozori) ili funkcija koja prima HTML element. `gumbi`: `[ { naziv, radi, istaknuto, zatvori } ]`. |
| `igra.zatvori()`, `igra.osvjezi()` | Zatvara prozor, i osvježava HUD i karticu |
| `igra.zapis(...)` | Ispis u konzolu i u **Modovi → Postavke → Zapisi moda** |

Tekst se u prozorima i porukama prikazuje doslovno. HTML pišeš samo kroz funkciju za `sadrzaj`; tekst iz podataka igre ondje postavljaj s `textContent`.

```js
igra.dodaj('gumbi', { kljuc: 'pregled', naziv: 'Pregled', ikona: 'M4 20V8l8-5 8 5v12z', akcija: 'kod:pregled' });
igra.radnja('pregled', () => {
  igra.prozor('Pregled kolonije', e => {
    for (const k of igra.kolonisti) {
      const r = document.createElement('p');
      r.textContent = k.n + ': ' + Math.round(k.mood * 100) + ' %';
      e.append(r);
    }
  }, [ { naziv: 'Pohvali sve', istaknuto: true, radi: () => igra.kolonisti.forEach(k => igra.potreba(k, 'zabava', 0.1)) } ]);
});
```

### Savjeti za kod

- `trazi`, `otkucaj`, `crtanje` i `osjecaji` pozivaju se često. Teže izračune radi u kuki `tik` i zapamti rezultat.
- `setTimeout` teče i dok igra stoji. Za vrijeme u igri koristi `tik` ili `igra.sati()`.
- Ne mijenjaj `C.bld` i `G.map` izravno ako postoji funkcija u `igra`, jer ona osvježava put, sobe i crtanje.
- Kod nije pod nadzorom čuvanja: ne spremaj lozinke ni osobne podatke.

### Cijeli primjer s kodom

Mod dodaje karticu u Gradi, građevinu od 2 × 2 polja, naredbu i granu istraživanja te mijenja postojeću funkciju `workRate`. Koristi i vlastitu komponentu, posao, postavke i podatke.

```json
{
  "id": "svjetionik",
  "naziv": "Svjetionik",
  "verzija": "1.0",
  "autor": "Lost Colony",
  "opis": "Probni mod: kartica u Gradi, građevina, naredba, grana istraživanja i izmjena jedne funkcije igre.",
  "api": 4,
  "grane": [ { "kljuc": "optika", "naziv": "Optika" } ],
  "istrazivanja": [
    { "kljuc": "lece", "naziv": "Leće", "grana": "optika", "bodovi": 60, "opis": "Otvara gradnju svjetionika." },
    { "kljuc": "zrcala", "naziv": "Zrcala", "grana": "optika", "bodovi": 120, "preduvjet": "lece", "opis": "Snop svjetionika nosi dvostruko dalje." }
  ],
  "kartice": [ { "kljuc": "svjetlo", "naziv": "Svjetlo", "iza": "dom" } ],
  "gradevine": [
    { "kljuc": "svjetionik", "naziv": "Svjetionik", "opis": "Noću ubrzava rad u blizini. Čuvar ga mora paliti.", "kartica": "svjetlo", "velicina": [2, 2], "cijena": { "kamen": 20, "drvo": 10 }, "rad": 10, "istrazivanje": "lece", "izgled": "vjetrenjaca_postolje", "svjetlo": true, "izdrzljivost": 200, "komponente": { "lampa": { "domet": 9 } } }
  ],
  "naredbe": [
    { "kljuc": "raskrci", "naziv": "Raskrči", "opis": "Prevuci preko trave i grmlja", "ikona": "berba", "boja": "#c8f08f", "cilj": { "objekti": ["visoka_trava", "grm", "poljsko_cvijece"] }, "posao": "berba", "trajanje": 1.5, "ukloni": true, "radi": "kod:raskrceno", "stanje": "Krči raslinje" }
  ],
  "kod": [
    "// Svijetli li svjetionik blizu ovog kolonista?",
    "const noc = () => igra.sat < 6 || igra.sat >= 19;",
    "const doseg = g => g.parametri.domet * (igra.znanje('zrcala') ? 2 : 1);",
    "const gori = [];",
    "",
    "igra.postavka('ubrzanje', { naziv: 'Ubrzanje rada (%)', vrsta: 'broj', najmanje: 0, najvise: 100, korak: 5, zadano: 25 });",
    "igra.postavka('snop', { naziv: 'Prikaži snop', zadano: true });",
    "",
    "igra.komponenta('lampa', {",
    "  parametri: { domet: 9 },",
    "  sagradi: g => { g.stanje.ulje = 6; igra.poruka('Svjetionik je upaljen.'); },",
    "  tik: (g, sati) => { if (noc()) g.stanje.ulje = Math.max(0, (g.stanje.ulje || 0) - sati); },",
    "  kartica: g => 'Ulje za ' + (g.stanje.ulje || 0).toFixed(1).replace('.', ',') + ' h, doseg ' + doseg(g),",
    "  gumbi: [ { naziv: 'Dolij ulje', uvjet: g => (g.stanje.ulje || 0) < 12, radi: g => { if (igra.potrosi('drvo', 2)) g.stanje.ulje = (g.stanje.ulje || 0) + 6; else igra.poruka('Treba 2 drva.', true); } } ],",
    "  crtaj: (ctx, g, p) => {",
    "    if (!mod.postavke.snop || !noc() || !(g.stanje.ulje > 0)) return;",
    "    const x = p.x(p.sredina.x), y = p.y(p.sredina.y), r = doseg(g) * p.z, a = igra.sati() * 4;",
    "    ctx.fillStyle = 'rgba(255,240,170,.3)';",
    "    ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a, a + 0.6); ctx.closePath(); ctx.fill();",
    "  }",
    "});",
    "",
    "// Popis upaljenih svjetionika osvježava se nekoliko puta u sekundi.",
    "igra.na('tik', () => {",
    "  gori.length = 0;",
    "  if (!noc()) return;",
    "  for (const z of igra.gradevine('svjetionik')) {",
    "    const s = igra.unutra.KO(z.polje).js?.svjetionik_lampa;",
    "    if (s && s.ulje > 0) gori.push(z.polje);",
    "  }",
    "});",
    "",
    "// Izmjena postojeće funkcije: brzina rada kolonista.",
    "igra.omotaj('workRate', (izvorna, kolonist, posao) => {",
    "  const brzina = izvorna(kolonist, posao);",
    "  const d = 9 * (igra.znanje('zrcala') ? 2 : 1);",
    "  return gori.some(i => igra.udaljenost(kolonist, i) <= d) ? brzina * (1 + mod.postavke.ubrzanje / 100) : brzina;",
    "});",
    "",
    "// Novi posao: kolonist sam dolijeva ulje kad ga ponestane.",
    "igra.posao({",
    "  kljuc: 'cuvar', naziv: 'Čuva svjetionik', posao: 'nosenje', trajanje: 3,",
    "  trazi: () => {",
    "    if (igra.zaliha('drvo') < 2) return null;",
    "    const z = igra.gradevine('svjetionik').find(z => !((igra.unutra.KO(z.polje).js?.svjetionik_lampa?.ulje ?? 0) > 1));",
    "    return z ? { polje: z.polje, vaznost: 20 } : null;",
    "  },",
    "  gotovo: (kolonist, z) => {",
    "    if (!igra.potrosi('drvo', 2)) return;",
    "    const js = igra.unutra.KO(z.polje).js ??= {};",
    "    (js.svjetionik_lampa ??= {}).ulje = 8;",
    "    mod.podaci.paljenja = (mod.podaci.paljenja || 0) + 1;",
    "  }",
    "});",
    "",
    "igra.radnja('raskrceno', x => {",
    "  mod.podaci.raskrceno = (mod.podaci.raskrceno || 0) + 1;",
    "  if (mod.podaci.raskrceno % 5 === 0) igra.ispusti('sijeno', 3, x.polje);",
    "});"
  ]
}
```

