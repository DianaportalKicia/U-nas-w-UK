// Szkic do wklejenia do dane.js – 2026-12-04
// UWAGA: tresc zawiera zwykły HTML; sekcje zgodne z plikami .md
const nowe_artykuly = [
  {
    id: "weekend-z-polskim-akcentem-koncert-kold-barnsley-oxford-bedford",
    tytul: "Weekend z polskim akcentem: „Koncert Kold” z kolędami w Barnsley, Oksfordzie i Bedford",
    kategoria: "rozrywka",
    data: "2026-12-04",
    lead: "Według serwisu Ents24 „Koncert Kold” z kolędami i piosenkami zagrają w grudniu w Barnsley (18.12), Oksfordzie (19.12) i Bedford (20.12).",
    tresc: `<p>Według Ents24 Adam Kalinowski i Mateusz Psonak zagrają koncert świąteczny w kilku miastach Anglii.</p><ul><li>18.12.2026, 19:30 – Barnsley, Cortonwood Comeback Community Centre</li><li>19.12.2026, 19:30 – Oksford, St Barnabas Church</li><li>20.12.2026, 19:00 – Bedford, St Paul’s Church</li></ul><p>Cena od ok. 31,32 £ (stan na 4.12.2026, może się zmienić). Bilety sprzedaje Eventim. Nie potwierdzono terminów u organizatora – sprawdź je przed zakupem.</p><div class="co-to-znaczy"><h2>Co to oznacza dla Polaków w UK?</h2><p>Polskie wydarzenia świąteczne odbywają się nie tylko w Londynie. Bilety kupuj u oficjalnego sprzedawcy.</p></div>`,
    zrodla: [
      { nazwa: "Ents24 – Koncert Kold, Barnsley", url: "https://www.ents24.com/barnsley-events/cortonwood-comeback-community-centre/koncert-kold/7560655" },
      { nazwa: "Ents24 – Koncert Kold, Oxford", url: "https://www.ents24.com/oxford-events/st-barnabas-church/koncert-kold/7560656" },
      { nazwa: "Ents24 – Koncert Kold, Bedford", url: "https://www.ents24.com/bedford-events/st-pauls-church-bedford/koncert-kold/7560860" }
    ],
    status: "DO SPRAWDZENIA"
  }
  // Pozostałe artykuły (dodatkowy-jezyk-u-lekarza-gp-po-brytyjsku, dodatkowy-kuchnia-zupa-ogorkowa-z-brytyjskiego-marketu)
  // – treść w plikach .md; tekst bez faktów do weryfikacji źródłowej.
];

const nowe_zarty = [
  "Zimą w UK mam dwa stany pogody: „jeszcze ciemno” i „już ciemno”. Kalendarz trzyma się tylko dzięki świątecznym lampkom sąsiadów.",
  "Brytyjczyk powiedział mi, że mój angielski jest „really good”. Po godzinie rozmowy dodał: „Where are you from, by the way?”. Chyba jednak był „really good, but”.",
  "Pierwszy rok w UK kupowałem choinkę na święta. Dziesiąty rok kupuję już tylko sztuczną i mówię, że to „eco”.",
  "W polskim domu Mikołaj przychodzi 6 grudnia z prezentem. W brytyjskim na prezenty trzeba poczekać do 25-go, więc dzieci mają dwa tygodnie, by wymyślić, jak to skomentować w szkole.",
  "Gdy w pracy ktoś mówi „let’s catch up in the new year”, wiem, że spotkamy się najpóźniej na Wielkanoc albo wcale."
];

// Piątek – wydarzenia: tylko te potwierdzone w serwisie biletowym (Ents24), nie u organizatora.
const nowe_wydarzenia = [
  { nazwa: "Koncert Kold (A. Kalinowski, M. Psonak)", data: "2026-12-18", miasto: "Barnsley", miejsce: "Cortonwood Comeback Community Centre", opis: "Koncert z kolędami i piosenkami, godz. 19:30. DO SPRAWDZENIA u organizatora.", link: "https://www.ents24.com/barnsley-events/cortonwood-comeback-community-centre/koncert-kold/7560655" },
  { nazwa: "Koncert Kold (A. Kalinowski, M. Psonak)", data: "2026-12-19", miasto: "Oksford", miejsce: "St Barnabas Church", opis: "Koncert z kolędami i piosenkami, godz. 19:30. DO SPRAWDZENIA u organizatora.", link: "https://www.ents24.com/oxford-events/st-barnabas-church/koncert-kold/7560656" },
  { nazwa: "Koncert Kold (A. Kalinowski, M. Psonak)", data: "2026-12-20", miasto: "Bedford", miejsce: "St Paul’s Church", opis: "Koncert z kolędami i piosenkami, godz. 19:00. DO SPRAWDZENIA u organizatora.", link: "https://www.ents24.com/bedford-events/st-pauls-church-bedford/koncert-kold/7560860" }
];
