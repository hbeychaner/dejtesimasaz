import treatments from './treatments.json';
export type Lang = 'cs' | 'en';
type L = Record<Lang, string>;

export const contact = {
  name: 'Tomáš Kubiena',
  phone: '+420 604 517 383',
  phoneHref: '+420604517383',
  email: 'info@dejtesimasaz.cz',
  street: 'Bělohorská 42',
  city: 'Praha 6 – Břevnov',
  map: 'https://maps.google.com/?q=Bělohorská+42,+Praha+6',
  mapy: 'https://mapy.cz/zakladni?q=Bělohorská%2042%2C%20Praha%206',
};

// Prices: [CS name, EN name, minutes, CZK]
// Derived from treatments.json (the one place prices are edited). Used for the structured data in <head>.
export const prices: [string, string, number, number][] = treatments.groups.flatMap((g) =>
  g.options.map((o): [string, string, number, number] => [
    o.cs ? `${g.cs} – ${o.cs}` : g.cs, o.en ? `${g.en} – ${o.en}` : g.en, o.min, o.price]));

export const services: { icon: string; name: L; text: L }[] = [
  { icon: 'M3 12c3-6 6-6 9 0s6 6 9 0',
    name: { cs: 'Švédská sportovní a regenerační masáž', en: 'Swedish sports & recovery massage' },
    text: { cs: 'Oblíbená a prověřená klasika, když vás bolí záda nebo máte ztuhlé svaly. Osvěží, rychleji odstraní únavu a bolest svalů, podpoří regeneraci a udrží svaly pružné. Na zatuhlá místa použiji důraznější hmaty a tlaky, aby se svaly lépe prohřály a prokrvily a rychleji povolily.',
            en: 'The popular, time-tested classic for back pain and stiff muscles. It refreshes you, clears away tiredness and sore muscles sooner, supports recovery and keeps your muscles supple. On tight, knotted spots I work with firmer pressure, so the tissue warms up, the blood flows and the muscle lets go faster.' } },
  { icon: 'M12 3v18M3 12h18',
    name: { cs: 'Baňkování', en: 'Cupping' },
    text: { cs: 'Velmi stará masérská metoda. Na akupunkturní body přikládám skleněné nebo plastové baňky. Podtlak prudce prokrví kůži a rychle uleví od bolesti, zejména zad, v místech, kde jsou svaly stažené křečí. Baňkování vždy předchází masáž.',
            en: 'A very old massage method. I place glass or plastic cups on acupuncture points, and the suction draws blood to the skin and quickly eases pain, especially in the back, where muscles are tight and cramped. Cupping is always preceded by a massage.' } },
  { icon: 'M7 20c0-6 2-10 5-13 3 3 5 7 5 13',
    name: { cs: 'Breussova masáž', en: 'Breuss massage' },
    text: { cs: 'Velmi jemná masáž zad se silným relaxačním účinkem. Zklidňuje, uvolňuje napětí i křeče a pomáhá povolit tělesné i psychické blokády. Po masáži přiložím na páteř hedvábný papír a rukama ji jemně prohřeji, aby třezalkový olej pronikl hlouběji.',
            en: 'A very gentle back massage with a deeply relaxing effect. It calms you, releases tension and cramps, and helps ease physical and emotional blocks. Afterwards I lay a sheet of silk paper along the spine and warm it gently with my hands, so the St John’s wort oil can sink in deeper.' } },
  { icon: 'M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-4 3-6 6-10z',
    name: { cs: 'Detoxikační medová masáž', en: 'Detoxifying honey massage' },
    text: { cs: 'Provádí se na zádech s čistým včelím medem bez chemických přísad. Pumpovacími hmaty pomáhám odvádět zátěž z tkání kolem páteře. Med se při práci mění, a proto ho nanáším opakovaně. Vyplatí se zajít na ni dvakrát do roka.',
            en: 'Done on the back with pure honey, with no additives. Using special pumping techniques, I help draw impurities out of the tissue around the spine. The honey changes as I work, so I apply it repeatedly. It’s worth having twice a year.' } },
  { icon: 'M4 8h16M4 16h16M8 4v16',
    name: { cs: 'Bambusová masáž', en: 'Bamboo massage' },
    text: { cs: 'Masáž zaměřená na lymfatický oběh. Tělo i obličej masíruji bambusovými tyčemi různých velikostí a BIO bambusovým olejem, který pokožku vyživuje, regeneruje a dodává jí pružnost. Působí silně a pomáhá ženám i mužům s celulitidou nebo otoky.',
            en: 'A massage focused on the lymphatic system. I work the body and face with bamboo sticks of different sizes and organic bamboo oil, which nourishes the skin, helps it recover and keeps it firm. It’s a powerful treatment that helps both women and men with cellulite or swelling.' } },
  { icon: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5 20c1-4 4-6 7-6s6 2 7 6',
    name: { cs: 'Antistresová masáž', en: 'Anti-stress massage' },
    text: { cs: 'Uvolňuje stres, který se nejvíc usazuje v trapézech a ramenou, proto se věnuji hlavě, krku, ramenům, dekoltu a obličeji. Pomáhá při migrénách a bolestech krční páteře a uvolňuje napětí v obličejových svalech, což prospívá i pleti. Používám kvalitní masážní a esenciální oleje s aromaterapeutickým účinkem. Skvěle funguje v kombinaci s masáží zad nebo chodidel jako hodinová terapie, anebo samostatně na 30 či 45 minut.',
            en: 'Eases the stress that settles mostly in the trapezius muscles and shoulders, so I focus on the head, neck, shoulders, décolleté and face. It helps with migraines and neck pain and relaxes the facial muscles, which is good for your skin too. I use high-quality massage and essential oils for their aromatherapy effect. It works beautifully combined with a back or foot massage as a one-hour treatment, or on its own for 30 or 60 minutes.' } },
  { icon: 'M5 20c0-8 4-14 14-16-1 10-6 15-14 16z',
    name: { cs: 'Reflexní a thajská masáž chodidel', en: 'Reflexology & Thai foot massage' },
    text: { cs: 'Ideální pro unavené nohy po celém dni na nohou. Odstraní tíhu a únavu, což ocení hlavně ti, kdo v práci hodně stojí nebo chodí. Tlačím na akupresurní body na ploskách a nártech, protože každý orgán má na chodidle svůj reflexní bod. Terapii spojuji s masáží lýtek a protažením a uvolněním prstů.',
            en: 'Ideal for tired legs after a long day on your feet. It takes away the heaviness and fatigue, which people who stand or walk a lot at work will especially appreciate. I press acupressure points on the soles and tops of the feet, since every organ has its own reflex point there. I combine this with a calf massage and with stretching and loosening the toes.' } },
  { icon: 'M3 15c4-8 14-8 18 0',
    name: { cs: 'Thajská olejová masáž', en: 'Thai oil massage' },
    text: { cs: 'Uvolňující relaxační masáž, která má odblokovat energii v těle a povolit klouby, svaly i šlachy. Podle energetických drah (meridiánů) masíruji celé tělo pomalými, táhlými hmaty, protažením a tlaky na reflexní body. Celé tělo včetně hlavy a obličeje ošetřuji kvalitními přírodními oleji.',
            en: 'A soothing, relaxing massage that aims to release blocked energy and loosen joints, muscles and tendons. Following the body’s energy lines (meridians), I work the whole body with slow, flowing movements, stretches and pressure on reflex points. Head and face are included, and I use quality natural oils throughout.' } },
  { icon: 'M8 18a4 4 0 1 1 8 0H8zM10 12a2 2 0 1 1 4 0',
    name: { cs: 'Masáž horkými lávovými kameny', en: 'Hot lava stone massage' },
    text: { cs: 'Speciální techniky s horkými kameny a aromaterapií mají silný terapeutický i relaxační účinek. Kameny pokládám na tělo, kde uvolňují důležitá energetická centra. Podporují krevní oběh a lymfatický systém, hluboce relaxují, prohřejí celé tělo a pomáhají s detoxikací. Skvělá je i na zimu.',
            en: 'Special techniques with hot stones and aromatherapy have a strong therapeutic and relaxing effect. I place the stones on the body, where they release the main energy centres. They stimulate circulation and the lymphatic system, relax you deeply, warm the whole body and support detoxification. A real winter favourite.' } },
  { icon: 'M4 14c2-8 14-8 16 0M8 18h8',
    name: { cs: 'Havajská masáž', en: 'Hawaiian massage' },
    text: { cs: 'Vychází ze speciálních havajských technik s vysokým terapeutickým i relaxačním účinkem. Střídám plynulé, jemné i hluboké hmaty, které provádím nejen prsty a dlaněmi, ale hlavně předloktím a lokty. Masíruji panenským kokosovým olejem s éterickými oleji pro hlubší uvolnění.',
            en: 'Based on traditional Hawaiian techniques with a strong therapeutic and relaxing effect. I alternate smooth, gentle and deep movements, using not only my fingers and palms but above all my forearms and elbows. I work with virgin coconut oil and essential oils for deeper relaxation.' } },
  { icon: 'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z',
    name: { cs: 'Těhotenská masáž', en: 'Pregnancy massage' },
    text: { cs: 'Má nastávajícím maminkám ulevit od bolesti v zatížených místech, jako jsou záda, šíje a hlava, a pomoci při otocích nohou a rukou nebo nevolnostech. Je velmi šetrná, jemná a naprosto bezpečná pro maminku i miminko. Používám olej, který pokožku příjemně hydratuje a pomáhá předcházet striím. Objednávejte se prosím až od čtvrtého měsíce těhotenství.',
            en: 'Designed to ease pain in the areas under the most strain during pregnancy, such as the back, neck and head, and to help with swollen legs and hands or nausea. It is very gentle and completely safe for mother and baby. I use an oil that moisturises the skin and helps prevent stretch marks. Please book from the fourth month of pregnancy.' } },
  { icon: 'M3 12l5 5L21 6',
    name: { cs: 'Kineziotaping', en: 'Kinesiotaping' },
    text: { cs: 'Fyzioterapeutická metoda, při které na postižená místa, nejčastěji klouby, vazy nebo šlachy, lepím elastické bavlněné pásky se speciálním přírodním lepidlem. Posunutí a fixace kůže do správné polohy zlepší proudění krve a lymfy, a zranění se tak rychleji hojí. Tejpy vás nijak neomezují a vydrží až pět dní. Hodí se i jako prevence při sportu, aby nedošlo k přetížení úponů nebo kloubů.',
            en: 'A physiotherapy method in which I apply elastic cotton tape with a special natural adhesive to the affected area, usually joints, ligaments or tendons. Holding the skin in the right position improves blood and lymph flow, so injuries heal faster. The tape doesn’t restrict your movement and stays on for up to five days. It also works as prevention in sport, protecting tendons and joints from overload.' } },
];

// Which booking groups (see booking.json) belong to each service card, in the same order as `services`.
// Cards with no group have no price list yet (shown as "on request").
export const serviceGroups: string[][] = [
  ['svedska', 'svedska-sportovni'], ['bankovani'], [], [], [], ['antistresova'],
  ['masaz-chodidel'], ['thajska-olejova'], ['lavove-kameny'], ['havajska'], ['tehotenska'], [],
];

export const gallery = ['dsc01458', 'dsc01411', 'dsc01424', 'dsc01391', 'dsc01396', 'dsc01409'];

// Photos for the "Studio U Marjánky" section (Studio panel). Order = order in the lightbox after the studio gallery.
export const studioPhotos = ['dsc01333', 'dsc01924', 'dsc01368', 'dsc01900', 'dsc01360', 'dsc01487'];

export const studioText = {
  cs: { h: 'Studio U Marjánky', p: [
    'Studio U Marjánky na Břevnově v Praze 6 je příjemným místem, kde pod jednou střechou působí několik samostatných profesionálů z oblasti péče o tělo, krásu a relaxaci.',
    'Kromě masáží zde najdete také služby v oblasti kosmetiky, manikúry a pedikúry. Masérnu sdílím se svým kolegou masérem, se kterým se v jejím využívání střídáme. Masérna je klidná, voní oleji a svíčkami a tramvaj Marjánka je minutu chůze.',
    'Každý z nás se věnuje svému oboru samostatně, s vlastním přístupem a zkušenostmi. Naším společným cílem je nabídnout vám příjemné prostředí a kvalitní služby, díky kterým si můžete dopřát péči o sebe, odpočinek i chvíle pro vlastní pohodu.',
  ] },
  en: { h: 'Studio U Marjánky', p: [
    'Studio U Marjánky in Břevnov, Prague 6, is a welcoming place where several independent professionals in body care, beauty and relaxation work under one roof.',
    'Besides massage, you’ll find cosmetics, manicure and pedicure. I share the massage room with a fellow massage therapist, and we take turns using it. The room is calm, scented with oils and candles, and the Marjánka tram stop is a minute’s walk away.',
    'Each of us works independently, with our own approach and experience. Our shared aim is a pleasant space and quality services, so you can enjoy some time for yourself, to rest and unwind.',
  ] },
};

// "Studio U Marjánky" page (/studio/): services under one roof, no personal data about colleagues yet.
export const studioPage = {
  cs: { title: 'Studio U Marjánky', eyebrow: 'Břevnov · Praha 6', h1a: 'Jedna adresa,', h1b: 'každý ve svém oboru.', nav: ['Masáže', 'Manikúra a pedikúra', 'Kosmetika', 'Studio'], navShort: ['Masáže', 'Nehty', 'Kosmetika', 'Studio'], home: 'Tomáš Kubiena – masáže', back: '← Zpět na web', lead: 'Pod jednou střechou na Břevnově v Praze 6 působí několik samostatných profesionálů z oblasti péče o tělo, krásy a relaxace.',
    sections: [
      { h: 'Masáže', img: 'dsc01458', p: 'Masérnu s vůní olejů a svíček sdílím s kolegou masérem, každý ji využíváme ve svých termínech. Přehled masáží, ceny a online objednání najdete na hlavní stránce.', cta: 'Masáže a ceník', href: '/#services' },
      { h: 'Manikúra a pedikúra', img: 'dsc01900', p: 'V prostorné přední místnosti studia najdete manikúru a pedikúru v péči samostatné kolegyně.' },
      { h: 'Kosmetika', img: 'dsc01487', p: 'Kosmetické ošetření má ve studiu vlastní klidnou místnost a vlastního odborníka.' },
    ],
    where: 'Kde nás najdete', whereP: 'Bělohorská 42, Praha 6 – Břevnov, minutu chůze od tramvajové zastávky Marjánka.', gallery: 'Ve studiu', book: 'Objednat masáž' },
  en: { title: 'Studio U Marjánky', eyebrow: 'Břevnov · Prague 6', h1a: 'One address,', h1b: 'each a specialist.', nav: ['Massage', 'Manicure & pedicure', 'Cosmetics', 'Studio'], navShort: ['Massage', 'Nails', 'Cosmetics', 'Studio'], home: 'Tomáš Kubiena – massage', back: '← Back to the site', lead: 'In Břevnov, Prague 6, several independent professionals in body care, beauty and relaxation work under one roof.',
    sections: [
      { h: 'Massage', img: 'dsc01458', p: 'I share the massage room, scented with oils and candles, with a fellow massage therapist, and we each use it at our own times. See the treatments, prices and online booking on the main page.', cta: 'Massages & prices', href: '/en/#services' },
      { h: 'Manicure and pedicure', img: 'dsc01900', p: 'The spacious front room of the studio is home to manicure and pedicure, run by an independent colleague.' },
      { h: 'Cosmetics', img: 'dsc01487', p: 'Cosmetic treatments have their own quiet room in the studio and their own specialist.' },
    ],
    where: 'Find us', whereP: 'Bělohorská 42, Prague 6 – Břevnov, a minute’s walk from the Marjánka tram stop.', gallery: 'Inside the studio', book: 'Book a massage' },
};

export const t = {
  cs: {
    htmlLang: 'cs', title: 'Masáže Praha 6 – Tomáš Kubiena | Dejte si masáž',
    desc: 'Certifikovaný masér Tomáš Kubiena na Praze 6 – Břevnově, přes dvanáct let praxe. Švédská, thajská a havajská masáž, baňkování, lávové kameny a další. Dárkové poukazy.',
    nav: { about: 'O mně', services: 'Masáže a ceník', servicesShort: 'Masáže', gallery: 'Masérna', contact: 'Kontakt' }, book: 'Objednat se', bookNav: 'Objednat', call: 'Zavolat', bookHint: 'Klepněte na délku masáže a rovnou se objednáte.', onRequest: 'Cena na dotaz, zavolejte prosím.', enlarge: 'Zvětšit fotografii', prev: 'Předchozí', next: 'Další', zoom: 'Přiblížit',
    eyebrow: 'Masérna na Praze 6 – Břevnov', h1a: 'Dejte si masáž.', h1b: 'Dopřejte si hodinku klidu.',
    lead: 'Jmenuji se Tomáš Kubiena a na Praze 6 masíruji už přes dvanáct let. Bolí vás záda, jste ve stresu, nebo máte ztuhlé svaly? Zavolejte mi a najdeme termín, který vám bude vyhovovat.',
    aboutH: 'Masáž není jen lehátko, olej a pár tahů', aboutP: [
      'Za ta léta jsem si ověřil, že abyste ode mě odcházeli opravdu uvolnění, potřebujete víc, než co nabízejí masáže ze slevových portálů. Přijďte se přesvědčit: dám si záležet, abych pochopil, s čím za mnou přicházíte, navrhl vám vhodnou terapii a nabil vás novou energií.',
      'K masážím mě přivedla zvídavost a touha porozumět tomu, jak lidské tělo funguje, jak je složité, a přitom přirozené. A pak je tu propojení psychiky a těla, oblast, kterou medicína zdaleka neprobádala. S takovými otázkami se obracím na Východ: Thajsko a celá jihovýchodní Asie jsou pro mě zdrojem inspirace k rovnováze těla i duše.',
      'Pořád se vzdělávám a zdokonaluji. Absolvoval jsem už desítku kurzů a certifikáty si můžete prohlédnout přímo v masérně.'],
    servicesH: 'Od klasiky po exotiku', servicesP: 'Bolí vás něco, nebo se jen chcete nechat hýčkat? Ozvěte se a společně vybereme masáž přesně pro vás.',
    contraH: 'Kdy masáž nelze', contra: 'Masáž neprovádím při cukrovce, vysokém krevním tlaku, v prvním trimestru těhotenství ani při zánětlivých, horečnatých a onkologických onemocněních. Dbejte prosím na hygienu a na masáž nechoďte s bradavicemi nebo plísní nohou.',
    pricesH: 'Ceník', min: 'min', czk: 'Kč',
    giftH: 'Dárkové poukazy', gift: 'Udělejte radost svým blízkým a darujte jim poukaz na masáž. Vypíšu ho na konkrétní masáž nebo na určitou částku a obdarovaný si pak sám vybere, na co kredit využije. Poukazy prodávám v masérně i online. Platí dvanáct měsíců od zakoupení. Platnost lze prodloužit jen při nemoci nebo jiných vážných komplikacích na vaší či mojí straně, vždy ale před jejím vypršením. Pokud se na domluvený termín nedostavíte a neomluvíte se alespoň 24 hodin předem, poukaz nebo jeho část propadá. Platbu za poukaz nelze vrátit.',
    galleryH: 'Studio U Marjánky', galleryP: 'Klidné prostředí, vůně olejů a svíček a tramvaj Marjánka na minutu chůze. Fotku zvětšíte kliknutím.',
    contactH: 'Objednejte se', contactP: 'Zavolejte mi nebo napište SMS, domluvíme se nejrychleji. Dáte-li přednost e-mailu, nezapomeňte uvést telefon, ozvu se vám.',
    find: 'Jak mě najdete', findP: 'Masérnu najdete pod Strahovským stadionem na Praze 6, kousek od tramvajové zastávky Marjánka. Pokud pojedete autem, můžete zaparkovat u hotelu Pyramida nebo v okolních ulicích.',
    privacy: 'Ochrana osobních údajů', rights: 'Všechna práva vyhrazena.',
  },
  en: {
    htmlLang: 'en', title: 'Massage in Prague 6 – Tomáš Kubiena | Dejte si masáž',
    desc: 'Certified massage therapist Tomáš Kubiena in Prague 6 (Břevnov), with over twelve years’ experience. Swedish, Thai and Hawaiian massage, cupping, hot stones and more. Gift vouchers available.',
    nav: { about: 'About', services: 'Massages & prices', servicesShort: 'Massages', gallery: 'Studio', contact: 'Contact' }, book: 'Book now', bookNav: 'Book', call: 'Call', bookHint: 'Tap a length to book that massage.', onRequest: 'Price on request, please call.', enlarge: 'Enlarge photo', prev: 'Previous', next: 'Next', zoom: 'Zoom',
    eyebrow: 'Massage studio · Prague 6, Břevnov', h1a: 'Time for a massage.', h1b: 'Take an hour of calm.',
    lead: 'I’m Tomáš Kubiena, and I’ve been working as a massage therapist in Prague 6 for over twelve years. Sore back, stress or tight muscles? Give me a call and we’ll find a time that works for you.',
    aboutH: 'More than a table and a bottle of oil', aboutP: [
      'Over the years I’ve learned that leaving truly relaxed takes more than a quick, discount-voucher kind of massage. Come and see for yourself: I take the time to understand what brings you in, suggest the right treatment and send you off feeling recharged.',
      'What first drew me to massage was curiosity: I wanted to understand how the human body works, so complex and yet so natural. Then there’s the connection between mind and body, which medicine has only begun to explore. For that I look East: Thailand and the rest of Southeast Asia are a constant source of inspiration for bringing body and mind into balance.',
      'I never stop learning. I’ve completed around ten courses, and my certificates hang in the studio.'],
    servicesH: 'From classics to the exotic', servicesP: 'Whether you’re in pain or simply want to treat yourself, get in touch and we’ll find the right massage for you.',
    contraH: 'When massage isn’t suitable', contra: 'I don’t offer massage if you have diabetes, high blood pressure, or an inflammatory, feverish or cancerous condition, or during the first trimester of pregnancy. Please arrive freshly washed, and not with warts or athlete’s foot.',
    pricesH: 'Prices', min: 'min', czk: 'CZK',
    giftH: 'Gift vouchers', gift: 'Give someone close to you a massage voucher. I can write it for a specific massage or for a set amount, and the recipient chooses how to use the credit. Vouchers are sold at the studio and online, and are valid for twelve months from purchase. The validity can be extended only in case of illness or other serious circumstances on either side, and always before it expires. If you miss an appointment without giving me at least 24 hours’ notice, the voucher, or the part of it for that session, is forfeited. Vouchers are non-refundable.',
    galleryH: 'Studio U Marjánky', galleryP: 'A calm space scented with oils and candles, a minute’s walk from the Marjánka tram stop. Tap a photo to enlarge it.',
    contactH: 'Get in touch', contactP: 'Call or text me and we’ll quickly find a time. If you prefer email, please include your phone number and I’ll call you back.',
    find: 'Finding the studio', findP: 'The studio is just below Strahov Stadium in Prague 6, a short walk from the Marjánka tram stop. If you’re coming by car, you can park by Hotel Pyramida or on the surrounding streets.',
    privacy: 'Privacy', rights: 'All rights reserved.',
  },
};

export const privacy = {
  cs: { title: 'Ochrana osobních údajů', back: '← Zpět na web', h: [
    ['Kdo údaje zpracovává', 'Správcem je Tomáš Kubiena, Bělohorská 42, Praha 6, e-mail info@dejtesimasaz.cz, tel. +420 604 517 383.'],
    ['Co tento web sbírá', 'Web sám nepoužívá cookies ani analytické či reklamní nástroje. Váš prohlížeč si pamatuje jen zvolený jazyk (CZ/EN), a to v úložišti vašeho zařízení. Obsah třetí strany se načte jen tehdy, když otevřete rezervační formulář (ověření, že nejste robot, viz níže).'],
    ['Online rezervace', 'Při rezervaci zadáváte jméno, e-mail, telefon a případně poznámku. Použiji je jen k potvrzení a provedení masáže. Rezervace se ukládá v rezervačním systému Cal.com, který pro mě údaje zpracovává, a e-maily o ní vám odesílá. Ochranu proti robotům zajišťuje služba Cloudflare Turnstile, která při zobrazení formuláře posoudí váš prohlížeč. Údaje o zdravotním stavu prosím do poznámky nepište. Údaje smažu, jakmile je nebudu potřebovat.'],
    ['Když mě kontaktujete', 'Když zavoláte, napíšete SMS nebo e-mail, použiji vaše telefonní číslo či e-mailovou adresu jen k domluvě termínu a k odpovědi. Nikomu je nepředávám a smažu je, jakmile je nebudu potřebovat.'],
    ['Odkazy na mapy', 'Odkazy na Google Maps a Mapy.cz otevírají služby třetích stran, které se řídí vlastními zásadami.'],
    ['Vaše práva', 'Máte právo na přístup ke svým údajům, jejich opravu nebo výmaz a právo podat stížnost u Úřadu pro ochranu osobních údajů (uoou.gov.cz).'],
  ] },
  en: { title: 'Privacy', back: '← Back to the site', h: [
    ['Who handles your data', 'The data controller is Tomáš Kubiena, Bělohorská 42, Prague 6, email info@dejtesimasaz.cz, phone +420 604 517 383.'],
    ['What this website collects', 'The site itself uses no cookies, analytics or advertising tools. Your browser remembers only the language you picked (CZ/EN), stored on your own device. Third-party content loads only if you open the booking form (the check that you are not a robot, see below).'],
    ['Online booking', 'When you book you enter your name, email, phone number and, if you like, a note. I use them only to confirm and carry out your massage. The booking is stored in the Cal.com booking system, which processes the data on my behalf and sends you the emails about it. Bot protection is provided by Cloudflare Turnstile, which assesses your browser when the form is shown. Please don’t write any health information in the note. I delete the data once I no longer need it.'],
    ['When you contact me', 'If you call, text or email me, I use your phone number or email address only to arrange your appointment and reply. I don’t share them with anyone, and I delete them once I no longer need them.'],
    ['Map links', 'The links to Google Maps and Mapy.cz open third-party services, which follow their own policies.'],
    ['Your rights', 'You have the right to access, correct or erase your data, and to complain to the Czech Office for Personal Data Protection (uoou.gov.cz).'],
  ] },
};

// Optional looping hero video (muted, no audio). Put files in public/video/ and fill these in; the photo is the poster/fallback.
export const heroVideo: { desktop: string; mobile?: string } | null = null; // e.g. { desktop: '/video/hero.mp4', mobile: '/video/hero-720.mp4' }

// Booking panel text (the booking itself is handled by Cal.com through our own small API, see /worker).
export const bookText = {
  cs: {
    h: 'Objednat se',
    intro: 'Vyberte masáž, délku a termín. Rezervace je závazná až po potvrzení masérem, odpověď dostanete e-mailem.',
    treatment: 'Druh masáže', length: 'Délka', date: 'Datum', time: 'Čas',
    pick: 'Vyberte…', pickFirst: 'Nejdřív vyberte masáž a délku.', loading: 'Načítám volné termíny…',
    none: 'V nejbližších týdnech nejsou volné termíny. Zavolejte prosím.', pickDate: 'Vyberte den.',
    name: 'Jméno a příjmení', email: 'E-mail', phone: 'Telefon', notes: 'Poznámka (nepovinné)',
    consent: 'Souhlasím se zpracováním údajů pro účely rezervace.', privacy: 'Zásady',
    submit: 'Odeslat rezervaci', sending: 'Odesílám…',
    policy: 'Platba na místě. Termín můžete změnit nebo zrušit nejpozději 24 hodin předem, později prosím volejte.',
    okH: 'Děkujeme, žádost je odeslána.', ok: 'Tomáš ji potvrdí e-mailem. Do té doby termín ještě není závazný.',
    again: 'Další rezervace',
    errors: {
      slot_taken: 'Tento termín mezitím někdo obsadil. Vyberte prosím jiný.',
      captcha: 'Potvrďte prosím, že nejste robot.',
      phone: 'Telefonní číslo nevypadá správně (například +420 777 123 456).',
      email: 'Tento e-mail nelze použít, zkontrolujte ho prosím.',
      too_many: 'Pro tuto masáž už máte dvě aktivní rezervace.',
      invalid: 'Zkontrolujte prosím vyplněné údaje.',
      generic: 'Něco se nepovedlo. Zkuste to prosím znovu, nebo zavolejte.',
    },
    fallback: 'Online rezervace se právě připravuje. Zatím prosím zavolejte, nebo použijte přímý odkaz:',
    fallbackLink: 'Rezervovat přes Cal.com',
  },
  en: {
    h: 'Book now',
    intro: 'Choose your massage, how long you’d like it to be, and a time. Your booking is confirmed once Tomáš accepts it, and you’ll hear back by email.',
    treatment: 'Massage', length: 'Length', date: 'Date', time: 'Time',
    pick: 'Choose…', pickFirst: 'Please choose a massage and length first.', loading: 'Loading available times…',
    none: 'There are no free times in the coming weeks. Please call.', pickDate: 'Pick a day.',
    name: 'Full name', email: 'Email', phone: 'Phone', notes: 'Note (optional)',
    consent: 'I agree to my details being used to handle this booking.', privacy: 'Privacy',
    submit: 'Send booking request', sending: 'Sending…',
    policy: 'Pay on site. You can change or cancel up to 24 hours ahead; after that, please call.',
    okH: 'Thank you, your request has been sent.', ok: 'Tomáš will confirm it by email. Until then the time is not yet guaranteed.',
    again: 'Make another booking',
    errors: {
      slot_taken: 'That time was just taken. Please pick another.',
      captcha: 'Please confirm you are not a robot.',
      phone: 'The phone number doesn’t look right (for example +420 777 123 456).',
      email: 'That email address can’t be used. Please check it.',
      too_many: 'You already have two active bookings for this massage.',
      invalid: 'Please check the details you entered.',
      generic: 'Something went wrong. Please try again, or call.',
    },
    fallback: 'Online booking is being set up. For now, please call, or use the direct link:',
    fallbackLink: 'Book via Cal.com',
  },
};

// Gift voucher purchase (payment by GoPay) and the page buyers land on afterwards.
export const voucherText = {
  cs: {
    h: 'Dárkový poukaz', buy: 'Koupit poukaz online',
    intro: 'Darujte hodinku klidu. Po zaplacení vám poukaz přijde e-mailem jako PDF, můžete ho vytisknout nebo přeposlat.',
    amount: 'Hodnota poukazu', recipient: 'Pro koho je poukaz', sender: 'Od koho (nepovinné)', message: 'Věnování (nepovinné)', email: 'Váš e-mail (sem pošleme poukaz)',
    terms: 'Podmínky poukazu', consent: 'Souhlasím s podmínkami poukazu a se zpracováním údajů.', privacy: 'Zásady',
    pay: 'Přejít k platbě', paying: 'Přesměrování na platbu…', secure: 'Platba proběhne zabezpečeně přes GoPay.',
    unavailable: 'Online prodej poukazů zatím není dostupný. Zavolejte prosím, poukaz rádi připravíme.',
    errors: {
      invalid: 'Zkontrolujte prosím vyplněné údaje.', captcha: 'Potvrďte prosím, že nejste robot.',
      payment: 'Platbu se nepodařilo zahájit. Zkuste to prosím znovu, nebo zavolejte.', unavailable: 'Online prodej poukazů zatím není dostupný. Zavolejte prosím.',
      generic: 'Něco se nepovedlo. Zkuste to prosím znovu, nebo zavolejte.',
    },
    thanks: { title: 'Dárkový poukaz', waiting: 'Čekáme na potvrzení platby…', sending: 'Platba je přijata, poukaz se odesílá…',
      done: 'Děkujeme! Poukaz jsme poslali na', spam: 'Pokud ho nevidíte, zkontrolujte prosím i složku nevyžádané pošty.', failed: 'Platba nebyla dokončena a nic vám nebylo účtováno.',
      lost: 'Objednávku se nepodařilo najít.', back: '← Zpět na web', again: 'Zkusit znovu' },
  },
  en: {
    h: 'Gift voucher', buy: 'Buy a voucher online',
    intro: 'Give someone an hour of calm. Once you’ve paid, the voucher arrives by email as a PDF you can print or forward.',
    amount: 'Voucher value', recipient: 'Who is it for?', sender: 'From (optional)', message: 'Message (optional)', email: 'Your email (we’ll send the voucher here)',
    terms: 'Voucher terms', consent: 'I agree to the voucher terms and to my details being used for this order.', privacy: 'Privacy',
    pay: 'Continue to payment', paying: 'Redirecting to payment…', secure: 'Payment is handled securely by GoPay.',
    unavailable: 'Buying vouchers online isn’t available yet. Please call and we’ll prepare one for you.',
    errors: {
      invalid: 'Please check the details you entered.', captcha: 'Please confirm you are not a robot.',
      payment: 'We couldn’t start the payment. Please try again, or call.', unavailable: 'Buying vouchers online isn’t available yet. Please call.',
      generic: 'Something went wrong. Please try again, or call.',
    },
    thanks: { title: 'Gift voucher', waiting: 'Waiting for the payment to be confirmed…', sending: 'Payment received, your voucher is on its way…',
      done: 'Thank you! We’ve sent your voucher to', spam: 'If you can’t see it, please check your spam folder too.', failed: 'The payment wasn’t completed and you haven’t been charged.',
      lost: 'We couldn’t find that order.', back: '← Back to the site', again: 'Try again' },
  },
};
