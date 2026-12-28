<p align="center"><img src="icon-512.png" width="160" alt="Lost Colony"></p>

<h1 align="center">Lost Colony</h1>

<p align="center">Simulacija kolonije na planetu od heksagona, izrađena za mobitel.<br>Odaberi jedno polje na nepoznatom planetu i pretvori ga u dom.</p>

<p align="center"><b><a href="https://kow097.github.io/Lost-Colony/">▶ Zaigraj</a></b> · <a href="#instalacija">Instalacija</a> · <a href="#kako-se-igra">Kako se igra</a> · <a href="MODOVI.md">Modovi</a></p>

<p align="center"><img src="slika-1.jpg" width="240" alt="Glavni izbornik s planetom"> <img src="slika-2.jpg" width="240" alt="Naselje s radionicama i poljem"> <img src="slika-3.jpg" width="240" alt="Stablo znanja"></p>

## O igri

Šačica ljudi sletjela je na planet s kojeg nema povratka. Ti im ne upravljaš izravno: određuješ što treba napraviti, a kolonisti posao obavljaju prema svojim vještinama, prioritetima i raspoloženju. Zima, glad, bolesti i napadači pobrinut će se da plan nikad ne prođe sasvim glatko.

- **Živ planet.** Svaki heksagon karta je od 200 × 200 polja s vlastitim podnebljem, od leda do kišne šume.
- **Ljudi, a ne jedinice.** Kolonisti imaju prošlost, osobine, prijateljstva, ljubavi i slomove.
- **Gradnja i proizvodnja.** Sobe, struja, grijanje, radionice, polja, stoka i pet grana istraživanja.
- **Frakcije.** Trgovina, karavane, zadaci, napadi, opsade i osvajanje naselja.
- **Pet početaka i tri pripovjedača**, od mirnog do nemilosrdnog.
- **Modovi** koji mogu promijeniti gotovo sve u igri, u običnom JSON-u bez programiranja ili uz JavaScript. [Upute](MODOVI.md)
- **Deset jezika:** hrvatski, engleski, srpski, slovenski, njemački, talijanski, španjolski, francuski, portugalski i poljski.
- **Bez interneta, oglasa i računa.** Nakon prvog otvaranja igra radi i izvan mreže.

## Instalacija

Igru možeš igrati izravno u pregledniku ili je instalirati kao aplikaciju.

| Uređaj | Postupak |
|---|---|
| **Android** (Chrome) | Otvori igru, zatim izbornik ⋮ i **Dodaj na početni zaslon** ili **Instaliraj aplikaciju**. |
| **iPhone i iPad** (Safari) | Otvori igru, dodirni **Dijeli**, zatim **Dodaj na početni zaslon**. |
| **Računalo** (Chrome, Edge) | Otvori igru i klikni ikonu za instalaciju u adresnoj traci. |

Potreban je preglednik s podrškom za WebGL 2. Nova inačica preuzima se sama kad igru pokreneš s internetskom vezom.

### Inačice

| Inačica | Namjena |
|---|---|
| [**Lost Colony**](https://kow097.github.io/Lost-Colony/index.html) | Igra za sve igrače. |
| [**Lost Colony DEV**](https://kow097.github.io/Lost-Colony/dev.html) | Ista igra s razvojnim alatima u Postavkama: pokretanje događaja, zalihe, brzi rad i slobodan zum. |

Obje se mogu instalirati na isti uređaj. Spremljene igre, postavke i modovi svake inačice odvojeni su.

## Kako se igra

### Prvi dan

1. **Odaberi mjesto.** U novoj igri biraš početak i koloniste, a zatim polje na planetu. Za prvu igru uzmi blago podneblje.
2. **Označi skladište.** `Naredi` → `Skladište`, pa povuci pravokutnik blizu kolonista.
3. **Nasijeci drva.** `Naredi` → `Sječa`, pa prevuci preko stabala.
4. **Sagradi sobu.** `Gradi` → `Drveni zid`, dodaj vrata i ležajeve. Krov nastaje sam kad je soba zatvorena.
5. **Zasij polje.** Krumpir posijan prvih dana sprječava glad.
6. **Pripremi obranu.** Izradi oružje i postavi vreće prije prvih napada.

Ciljevi i vodič vode te kroz početak. Možeš ih isključiti u Postavkama.

### Upravljanje

| Radnja | Dodir | Tipkovnica i miš |
|---|---|---|
| Pomicanje karte | Jedan prst | Povlačenje, `W` `A` `S` `D` ili strelice |
| Zum | Dva prsta | Kotačić |
| Podaci o polju, osobi ili životinji | Dodir | Klik |
| Označavanje odabranim alatom | Povlačenje jednim prstom | Povlačenje |
| Stanka | Tipka ❚❚ | `Razmaknica` |
| Brzina | 1×, 2×, 3× | `1` `2` `3` |
| Odustani ili izbornik | Tipka ☰ | `Esc` |

### Korisno je znati

- **Poslovi:** pod Upravljanje odredi tko što radi prvo. Najbolji kuhar neka kuha, a ne nosi kamenje.
- **Hrana:** kvari se. Hladna soba čuva je dulje, a kuhani obrok bolji je od sirove hrane.
- **Raspoloženje:** vlastita soba, stol, zabava i čistoća sprječavaju slomove.
- **Uzbuna:** jednim dodirom odabire sve borce. Vreće i zidovi daju zaklon.
- **Planine:** ostavi oslonac unutar pet polja od iskopa, inače se strop ruši.
- **Kraj igre:** istraži Dalekosežni signal i drži odašiljač pod strujom 72 sata.

Podrobniji savjeti nalaze se u igri, pod **Pomoć**.

## Modovi

Mod može dodati, izmijeniti, zamijeniti i ukloniti gotovo sve u igri: predmete, oružja, građevine, recepte, istraživanja, usjeve, životinje, ljude i njihove potrebe, bolesti, neprijatelje, biome, događaje, početke igre, zvukove, crteže, tekstove i brojke svih pravila. Mijenja i sučelje: kartice, naredbe, gumbe, prozore, izbornike, HUD i prečace.

Građevine se slažu od gotovih i vlastitih komponenti, mogu zauzimati više polja i okretati se, a događaji mogu imati izbore, brojače i okidače.

Tko zna programirati, modu može dodati i JavaScript: nove poslove kolonista, sustave, izgled karte, crtanje i izmjenu bilo koje funkcije igre. Takav mod radi tek kad ga igrač dopusti, a ako pogriješi, igra ga zaustavi i nastavi bez njega. Mod je JSON koji u igri dodaš pod **Modovi**, kao datoteku ili zalijepljen kod.

- **Više modova zajedno.** Redoslijed mijenjaš strelicama. Mod može tražiti drugi mod i koristiti njegov sadržaj, a igra upozorava na sukobe.
- **Osnovni sadržaj kao primjer.** Sve što igra ima možeš preuzeti u istom obliku u kojem se pišu modovi.
- **Bez straha za spremljene igre.** Prije učitavanja s drukčijim modovima igra sprema kopiju. Ako se s modom ne može pokrenuti, nudi pokretanje bez modova.

Sve potrebno nalazi se u datoteci **[MODOVI.md](MODOVI.md)**: upute korak po korak, opis svih polja, popis postojećeg sadržaja i cijeli primjer moda.

**Mod ti može napraviti i AI.** Ubaci `MODOVI.md` u bilo koji AI chat i opiši što želiš, na primjer:

> Prema uputama iz privitka napravi mod koji dodaje pčele, košnicu i med.

Dobiveni JSON kopiraj u igru pod **Modovi → Zalijepi kod**.

## Spremanje

Igra se sprema sama, na uređaju na kojem igraš. Broj spremljenih igara nije ograničen. Svaku možeš izvesti u datoteku i učitati na drugom uređaju. Brisanjem podataka preglednika brišu se i spremljene igre, pa važne kolonije povremeno izvezi.

## Tehnologija

HTML, CSS, JavaScript i WebGL 2, bez vanjskih knjižnica. Cijela igra stane u jednu HTML datoteku. Grafika, zvuk i glazba nastaju u kodu.

Font [Fredoka](https://github.com/hafontia/Fredoka-One) koristi se pod licencom [SIL Open Font License 1.1](OFL.txt) i dopunjen je slovima za hrvatski i poljski.
