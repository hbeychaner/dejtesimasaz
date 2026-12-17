export type Lang = 'cs' | 'en';

export const contact = {
  name: 'Tomáš Kubiena',
  phone: '+420 604 517 383',
  phoneHref: '+420604517383',
  email: 'info@dejtesimasaz.cz',
  street: 'Bělohorská 42',
  city: 'Praha 6 – Břevnov',
  map: 'https://maps.google.com/?q=Bělohorská+42,+Praha+6',
  mapy: 'https://mapy.cz/zakladni?q=Bělohorská%2042%2C%20Praha%206',
  mapEmbed: 'https://www.openstreetmap.org/export/embed.html?bbox=14.3830%2C50.0840%2C14.3980%2C50.0910&layer=mapnik&marker=50.0877%2C14.3905',
};

// Prices: [CS name, EN name, minutes, CZK]
export const prices: [string, string, number, number][] = [
  ['Švédská masáž – záda a šíje', 'Swedish massage – back & neck', 30, 600],
  ['Švédská masáž – částečná', 'Swedish massage – partial', 60, 1200],
  ['Švédská masáž – celková', 'Swedish massage – full body', 90, 1700],
  ['Švédská sportovní masáž', 'Swedish sports massage', 120, 2200],
  ['Thajská olejová masáž', 'Thai oil massage', 90, 1700],
  ['Baňkování', 'Cupping', 60, 1200],
  ['Havajská masáž – celková', 'Hawaiian massage – full body', 60, 1200],
  ['Masáž chodidel – nohy', 'Foot reflexology – feet', 30, 600],
  ['Masáž chodidel – nohy a šíje', 'Foot reflexology – feet & neck', 60, 1200],
  ['Antistresová masáž', 'Anti-stress massage', 30, 600],
  ['Antistresová masáž', 'Anti-stress massage', 60, 1200],
  ['Lávové kameny – celková', 'Hot lava stones – full body', 60, 1400],
  ['Lávové kameny – záda a šíje', 'Hot lava stones – back & neck', 30, 700],
  ['Těhotenská masáž', 'Pregnancy massage', 60, 1200],
];

type L = Record<Lang, string>;
export const services: { icon: string; name: L; text: L }[] = [
  { icon: 'M3 12c3-6 6-6 9 0s6 6 9 0', name: { cs: 'Švédská sportovní a regenerační', en: 'Swedish sports & recovery' },
    text: { cs: 'Ověřená klasika při bolesti zad a ztuhlých svalech. Urychluje regeneraci, zvyšuje elasticitu svalů a rychle uvolňuje napětí.', en: 'The proven classic for back pain and tight muscles. Speeds up recovery, restores elasticity and releases tension.' } },
  { icon: 'M12 3v18M3 12h18', name: { cs: 'Baňkování', en: 'Cupping' },
    text: { cs: 'Prastará metoda s podtlakovými baňkami na zádech. Prokrví tkáně a rychle uleví od svalových spasmů.', en: 'An ancient technique using suction cups on the back. Boosts circulation and quickly eases muscle spasms.' } },
  { icon: 'M5 20c0-8 4-14 14-16-1 10-6 15-14 16z', name: { cs: 'Thajská olejová', en: 'Thai oil massage' },
    text: { cs: 'Pomalé, táhlé hmaty, protažení a tlaky na reflexní body. Odblokuje energii a uvolní klouby, svaly i šlachy.', en: 'Slow, flowing strokes, stretching and pressure on reflex points. Frees energy and loosens joints, muscles and tendons.' } },
  { icon: 'M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-4 3-6 6-10z', name: { cs: 'Horké lávové kameny', en: 'Hot lava stones' },
    text: { cs: 'Teplo kamenů a aromaterapie hluboce relaxují, prohřejí celé tělo a podporují krevní oběh i detoxikaci.', en: 'Heated stones and aromatherapy deeply relax, warm the whole body and support circulation and detox.' } },
  { icon: 'M4 14c2-8 14-8 16 0M8 18h8', name: { cs: 'Havajská masáž', en: 'Hawaiian massage' },
    text: { cs: 'Plynulé měkké i hluboké techniky předloktím a lokty s panenským kokosovým olejem a éterickými oleji.', en: 'Fluid, soft-to-deep strokes using forearms and elbows with virgin coconut oil and essential oils.' } },
  { icon: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5 20c1-4 4-6 7-6s6 2 7 6', name: { cs: 'Antistresová', en: 'Anti-stress' },
    text: { cs: 'Hlava, krk, ramena a obličej. Pomáhá při migrénách a bolestech krční páteře, s kvalitními esenciálními oleji.', en: 'Head, neck, shoulders and face. Helps with migraines and neck pain, using quality essential oils.' } },
  { icon: 'M7 20c0-6 2-10 5-13 3 3 5 7 5 13', name: { cs: 'Masáž chodidel', en: 'Foot reflexology' },
    text: { cs: 'Reflexní a thajská masáž pro unavené nohy. Akupresura, masáž lýtek a protažení prstů.', en: 'Reflexology and Thai foot massage for tired legs. Acupressure, calf massage and toe stretching.' } },
  { icon: 'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.500-7 10-7 10z', name: { cs: 'Těhotenská masáž', en: 'Pregnancy massage' },
    text: { cs: 'Jemná a bezpečná masáž pro nastávající maminky od čtvrtého měsíce. Uleví zádům, šíji a otokům.', en: 'A gentle, safe massage for mums-to-be from the fourth month. Eases back, neck and swelling.' } },
  { icon: 'M4 8h16M4 16h16M8 4v16', name: { cs: 'Breuss, medová, bambusová', en: 'Breuss, honey, bamboo' },
    text: { cs: 'Speciální terapie: jemná Breussova masáž zad, detoxikační medová masáž a bambusová masáž proti celulitidě.', en: 'Specialty therapies: gentle Breuss back massage, detoxifying honey massage and bamboo massage against cellulite.' } },
  { icon: 'M3 12l5 5L21 6', name: { cs: 'Kinesiotaping', en: 'Kinesiotaping' },
    text: { cs: 'Elastické tejpy podporují hojení kloubů, vazů a šlach, aniž by omezovaly pohyb. Až pět dní nošení.', en: 'Elastic tape supports healing of joints, ligaments and tendons without limiting movement. Wearable up to five days.' } },
];

export const t = {
  cs: {
    htmlLang: 'cs', title: 'Masáže Praha 6 – Tomáš Kubiena | Dejte si masáž',
    desc: 'Certifikovaný masér Tomáš Kubiena na Praze 6 – Břevnově. Více než 12 let praxe: švédská, thajská, havajská masáž, baňkování, lávové kameny.',
    nav: { about: 'O mně', services: 'Masáže', prices: 'Ceník', gallery: 'Masérna', contact: 'Kontakt' }, book: 'Objednat se', call: 'Zavolat',
    eyebrow: 'Masérna na Praze 6 – Břevnově', h1a: 'Dejte si masáž.', h1b: 'Uvolněte tělo i hlavu.',
    lead: 'Jmenuji se Tomáš Kubiena a již více než dvanáct let masíruji na Praze 6. Bolí vás záda, jste ve stresu nebo máte ztuhlé svaly? Najdeme společně masáž, po které odejdete uvolnění.',
    stats: [['12+', 'let praxe'], ['10+', 'absolvovaných kurzů'], ['14', 'druhů masáží']],
    aboutH: 'Víc než lehátko, olej a pár tahů', aboutP: [
      'Za celou dobu, co se masážím věnuji, jsem si ověřil, že abyste odcházeli skutečně uvolněni, potřebujete něco víc, než co vám dají masáže ze slevových serverů.',
      'Dám si záležet, abych pochopil, s jakým problémem přicházíte, nabídl vám vhodnou terapii a nabil vás novou energií.',
      'K masážím mě přivedla zvídavost a touha poznat přirozené fungování lidského těla. Inspiraci hledám v Thajsku a jihovýchodní Asii a stále se vzdělávám – dokončil jsem desítku kurzů a certifikáty si můžete prohlédnout přímo v masérně.'],
    servicesH: 'Od klasiky až po exotiku', servicesP: 'Spojte se se mnou a společně vybereme tu nejvhodnější masážní terapii na míru.',
    contraH: 'Kdy masáž nedoporučuji', contra: 'Masáž se neprovádí při diabetu, hypertenzi, těhotenství v prvním trimestru, zánětlivých, horečnatých a onkologických onemocněních. Dbejte prosím na hygienu a nechoďte na proceduru s bradavicemi a plísněmi nohou.',
    pricesH: 'Ceník', min: 'min', czk: 'Kč',
    giftH: 'Dárkové poukazy', gift: 'Udělejte radost svým blízkým. Poukaz vypíšeme na konkrétní masáž nebo v určité hodnotě. Koupíte ho přímo v masérně. Platí 3 měsíce od zakoupení; prodloužení je možné jen při nemoci či vážných komplikacích, vždy před vypršením. Neomluvená absence (méně než 24 hodin předem) znamená propadnutí poukazu. Refundace není možná.',
    galleryH: 'Masérna pod Strahovským stadionem', galleryP: 'Klidné prostředí s vůní olejů a svíček, minutu chůze od tramvaje Marjánka.',
    rentH: 'Pronájem prostor', rent: 'V budově masérny nabízím k pronájmu další místnost (cca 17 m² s výhledem do ulice) – vhodná pro kadeřnici/kadeřníka, barbera, manikérku či pedikérku. Je tu pračka, sušička a internet. Preferuji kolegy, kteří svou práci mají rádi.',
    contactH: 'Objednejte se', contactP: 'Zavolejte nebo napište SMS – domluvíme termín nejrychleji. Při e-mailu prosím uveďte telefon, zavolám vám.',
    find: 'Jak mě najdete', findP: 'Masérna je pod Strahovským stadionem, kousek od tramvajové zastávky Marjánka. Autem můžete parkovat u hotelu Pyramida nebo v okolních ulicích.',
    other: { label: 'English', href: '/en/' }, privacy: 'Zásady ochrany osobních údajů', rights: 'Všechna práva vyhrazena.',
  },
  en: {
    htmlLang: 'en', title: 'Massage Prague 6 – Tomáš Kubiena | Dejte si masáž',
    desc: 'Certified massage therapist Tomáš Kubiena in Prague 6 – Břevnov. 12+ years of experience: Swedish, Thai, Hawaiian, cupping, hot stones.',
    nav: { about: 'About', services: 'Massages', prices: 'Prices', gallery: 'Studio', contact: 'Contact' }, book: 'Book now', call: 'Call',
    eyebrow: 'Massage studio in Prague 6 – Břevnov', h1a: 'Treat yourself.', h1b: 'Let body and mind unwind.',
    lead: "I'm Tomáš Kubiena and I have been giving massages in Prague 6 for over twelve years. Back pain, stress or stiff muscles? Together we'll find a massage that leaves you truly relaxed.",
    stats: [['12+', 'years of experience'], ['10+', 'courses completed'], ['14', 'massage types']],
    aboutH: 'More than a table, oil and a few strokes', aboutP: [
      "Over the years I've learned that to leave truly relaxed, you need something more than a discount-voucher massage can give you.",
      "I take the time to understand what brings you in, suggest the right therapy, and send you off recharged.",
      "Curiosity and a wish to understand how the human body works brought me to massage. I draw inspiration from Thailand and Southeast Asia and keep learning – I've completed around ten courses, and the certificates are on display in the studio."],
    servicesH: 'From classic to exotic', servicesP: "Get in touch and we'll choose the therapy that suits you best.",
    contraH: 'When massage is not advised', contra: 'Massage is not performed with diabetes, hypertension, first-trimester pregnancy, or inflammatory, feverish or oncological conditions. Please observe good hygiene and do not come with warts or foot fungus.',
    pricesH: 'Prices', min: 'min', czk: 'CZK',
    giftH: 'Gift vouchers', gift: 'Delight someone close to you. Vouchers can be issued for a specific massage or a set value and are bought at the studio. Valid for 3 months; extensions only in case of illness or serious complications, and always before expiry. Missing an appointment without 24 hours’ notice forfeits the voucher. No refunds.',
    galleryH: 'The studio below Strahov Stadium', galleryP: 'A calm space scented with oils and candles, one minute from the Marjánka tram stop.',
    rentH: 'Space for rent', rent: 'The building also has another room for rent (about 17 m², street view) – ideal for a hairdresser, barber, manicurist or pedicurist. Washer, dryer and internet included. I prefer colleagues who love their work.',
    contactH: 'Book a session', contactP: 'Call or text me and we will find a time quickly. If you e-mail, please leave a phone number and I will call you back.',
    find: 'Finding me', findP: 'The studio is below Strahov Stadium, a short walk from the Marjánka tram stop. By car, park near Hotel Pyramida or in nearby streets.',
    other: { label: 'Čeština', href: '/' }, privacy: 'Privacy policy', rights: 'All rights reserved.',
  },
};

// Optional looping hero video (muted, no audio). Put files in public/video/ and fill these in; the photo is the poster/fallback.
export const heroVideo: { desktop: string; mobile?: string } | null = null; // e.g. { desktop: '/video/hero.mp4', mobile: '/video/hero-720.mp4' }

export const privacy = {
  cs: { title: 'Zásady ochrany osobních údajů', back: '← Zpět na web', h: [
    ['Kdo údaje zpracovává', 'Správcem je Tomáš Kubiena, Bělohorská 42, Praha 6, e-mail info@dejtesimasaz.cz, tel. +420 604 517 383.'],
    ['Co tento web sbírá', 'Nic. Web nepoužívá cookies, analytické ani reklamní nástroje a nenačítá obsah od třetích stran. Jediné, co si váš prohlížeč pamatuje, je zvolený jazyk (CZ/EN) v lokálním úložišti vašeho zařízení; ten neopouští váš počítač ani telefon.'],
    ['Když mě kontaktujete', 'Pokud zavoláte, napíšete SMS nebo e-mail, použiji vaše telefonní číslo či e-mail jen k domluvě termínu masáže a k odpovědi. Údaje nepředávám dalším osobám a mažu je, jakmile přestanou být potřeba.'],
    ['Odkazy na mapy', 'Odkazy na Google Maps a Mapy.cz otevírají služby třetích stran, které se řídí vlastními zásadami.'],
    ['Vaše práva', 'Máte právo na přístup k údajům, jejich opravu či výmaz a právo podat stížnost u Úřadu pro ochranu osobních údajů (uoou.gov.cz).'],
  ] },
  en: { title: 'Privacy policy', back: '← Back to the site', h: [
    ['Who processes your data', 'The controller is Tomáš Kubiena, Bělohorská 42, Prague 6, e-mail info@dejtesimasaz.cz, phone +420 604 517 383.'],
    ['What this website collects', 'Nothing. The site uses no cookies, no analytics or advertising tools, and loads nothing from third parties. The only thing your browser remembers is the language you chose (CZ/EN), stored locally on your device; it never leaves your computer or phone.'],
    ['When you contact me', 'If you call, text or e-mail, I use your phone number or e-mail address only to arrange your appointment and to reply. I do not share it with anyone and delete it once it is no longer needed.'],
    ['Map links', 'Links to Google Maps and Mapy.cz open third-party services that follow their own policies.'],
    ['Your rights', 'You have the right to access, correct or erase your data, and to complain to the Czech Office for Personal Data Protection (uoou.gov.cz).'],
  ] },
};
