import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown, ArrowRight, Check, Mail, MapPin,
  Menu, Moon, Phone, Send, Sun, Waves, X
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const copy = {
  en: {
    nav: ['Story', 'Lessons', 'Journey', 'Crew', 'FAQ'], book: 'Book a lesson',
    eyebrow: 'Mobile surf school · Wijk aan Zee',
    heroA: 'Your first wave', heroB: 'changes everything.',
    heroText: 'Personal coaching. North Sea energy. A warm surf community that welcomes every level.',
    discover: 'Discover the lessons', certified: 'ISA certified', mobile: 'Mobile surf school', safe: 'Safety first',
    storyKicker: 'OUR STORY', storyA: 'More than standing', storyB: 'on a board.',
    storyText: 'Mr Duke is a mobile surf school built around one simple belief: surfing is for everyone. We create the space to build confidence, embrace a challenge and feel the unforgettable rush of riding a wave.',
    storyText2: 'Our experienced instructors guide you at your pace, with professional technique, a relaxed atmosphere and safety at the heart of every session.',
    stats: [
      ['01', 'PROFESSIONAL STANDARD', 'Certified & prepared', 'ISA-aligned coaching, aquatic rescue knowledge and water safety at the heart of every session.'],
      ['02', 'OPEN TO EVERYONE', 'Your level is welcome', 'A calm first paddle or focused technique work—the coaching meets you exactly where you are.'],
      ['03', 'THE MR DUKE WAY', 'Progress without pressure', 'A relaxed surf atmosphere where confidence, connection and real enjoyment come first.']
    ],
    timelineKicker: 'OUR TIMELINE', timelineA: 'Built wave', timelineB: 'by wave.', timelineIntro: 'A story shaped by the ocean, professional care and a community that reaches beyond the beach.',
    timeline: [
      ['ORIGINS', 'A school without walls', 'Mr Duke grows from a love of the ocean into a mobile surf school, bringing personal coaching to the North Sea coast.'],
      ['PROFESSIONAL STANDARDS', 'Safety before everything', 'ISA membership, aquatic rescue and water-safety qualifications shape every lesson in and out of the sea.'],
      ['2024', 'Making waves beyond the beach', 'The community raises €1,500 toward a borehole in Mvuma, Zimbabwe, and collects clothes for local children.'],
      ['TODAY', 'The next wave is yours', 'Mr Duke continues to welcome individuals, groups, schools and organisations into a supportive surf community.']
    ],
    lessonsKicker: 'LESSONS', lessonsA: 'Three ways', lessonsB: 'to catch it.',
    lessonsIntro: 'First time or refining your technique—we shape the session around you.',
    lessonItems: [
      { tag: '01 / TOGETHER', title: 'Group lessons', text: 'Friends, families and colleagues learning together in a dynamic, relaxed beach session.', meta: 'Shared energy · Expert guidance' },
      { tag: '02 / PERSONAL', title: 'Private coaching', text: 'One-to-one attention, adapted to your level and focused on confident, meaningful progress.', meta: 'Your pace · Your wave' },
      { tag: '03 / COMMUNITY', title: 'Schools & teams', text: 'Safe, engaging surf experiences for school trips, sports days and team activities.', meta: 'Custom programmes available' }
    ],
    journeyKicker: 'THE JOURNEY', journeyA: 'Real moments.', journeyB: 'Salt included.',
    journeyIntro: 'No staged perfection. Just brave first paddles, shared stoke and the moment it clicks.',
    processKicker: 'THE SESSION', processA: 'From shore', processB: 'to more.',
    process: [
      ['01', 'Choose your session', 'Tell us who you are surfing with and what you want to learn. We will help shape the right lesson.'],
      ['02', 'Meet at the beach', 'We check conditions, fit your equipment and begin with a clear safety briefing and warm-up.'],
      ['03', 'Find your rhythm', 'Technique on the sand becomes confidence in the water, with your coach close by.'],
      ['04', 'Ride it home', 'Leave with new skills, sea-salted memories and a very good reason to come back.']
    ],
    crewKicker: 'THE CREW', crewA: 'Calm guidance.', crewB: 'Real stoke.',
    crewText: 'Passionate instructors, professionally qualified in ISA coaching, aquatic rescue and water safety. You are in experienced hands—in and out of the water.',
    safetyTitle: 'Safe hands. Open water.', safetyText: 'We combine professional standards with the relaxed surf atmosphere that makes learning feel natural.',
    isa: 'International Surfing Association member', rescue: 'Aquatic rescue & water safety', pace: 'Coaching adapted to your pace',
    quoteKicker: 'WHY MR DUKE', quoteA: 'The warmest part', quoteB: 'of the North Sea.',
    quote: 'Confidence grows differently when you feel supported. We celebrate every attempt, every small breakthrough and every first wave.',
    quoteName: 'The Mr Duke promise', quoteRole: 'PROGRESS WITHOUT PRESSURE',
    reviews: [
      ['Confidence grows differently when you feel supported. We celebrate every attempt, every small breakthrough and every first wave.', 'The Mr Duke promise', 'PROGRESS WITHOUT PRESSURE', 'BRAND PROMISE'],
      ['I arrived feeling nervous about the water and left wanting to book the next session. The guidance felt calm, personal and never rushed.', 'Sample testimonial', 'CONCEPT COPY · REPLACE BEFORE LAUNCH', 'PLACEHOLDER'],
      ['The whole group felt included, even though everyone started at a different level. Clear coaching, good energy and a genuinely memorable day.', 'Sample testimonial', 'CONCEPT COPY · REPLACE BEFORE LAUNCH', 'PLACEHOLDER']
    ],
    outreachKicker: 'BEYOND THE BREAK', outreachA: 'Making waves', outreachB: 'where they matter.',
    outreachText: 'Our community reaches beyond the shoreline. During the 2024 surf season, Mr Duke raised €1,500 toward a borehole in Mvuma, Zimbabwe, supporting access to water and sanitation. Clothes were collected for local children too—and this is only the beginning.',
    follow: 'Follow the journey',
    ratesKicker: 'SESSIONS', ratesA: 'The right lesson.', ratesB: 'Made personal.',
    ratesIntro: 'Tell us what you need and we will confirm the best format and current availability. No unverified rates, no surprises.',
    rateCards: [
      ['GROUP', 'Share the stoke', 'For friends, families and small groups.', ['Expert instruction', 'Quality equipment', 'Relaxed atmosphere']],
      ['PRIVATE', 'Focused progress', 'Personal guidance for your exact level.', ['One-to-one attention', 'Technique refinement', 'Confidence at your pace']],
      ['SCHOOLS / TEAMS', 'A day to remember', 'Custom programmes for organisations.', ['Safe & supportive', 'Flexible group formats', 'Tailored planning']]
    ],
    enquire: 'Ask about this session',
    faqKicker: 'QUESTIONS', faqA: 'Every', faqB: 'answer.', faqIntro: 'Still curious? Send us a note and we will be happy to help.',
    faqs: [
      ['I have never surfed. Is that a problem?', 'Not at all. Beginners are welcome. Your coach adapts the session to your confidence, fitness and experience.'],
      ['What should I bring?', 'Bring swimwear, a towel, sunscreen and something warm for afterwards. We will confirm equipment details with your booking.'],
      ['Where do the lessons take place?', 'Mr Duke is a mobile surf school based around Wijk aan Zee, Beverwijk. The exact meeting point depends on conditions and is confirmed before your session.'],
      ['What happens when the weather changes?', 'Surfing depends on the sea. Safety always comes first, so we assess conditions and contact you if timing or location needs to change.'],
      ['Can I book for a school or organisation?', 'Yes. We create engaging, supportive programmes for school trips, sports days, teams and other organisations.'],
      ['Are the instructors qualified?', 'Mr Duke works to professional surf education and safety standards, with ISA, aquatic rescue and water safety qualifications.']
    ],
    contactKicker: 'BOOK YOUR SESSION', contactA: 'Meet us', contactB: 'at the beach.',
    location: 'Wijk aan Zee · Beverwijk', name: 'Your name', email: 'Email address', choose: 'Choose your session', message: 'Tell us about you and when you would like to surf…', send: 'Send request', formNote: 'Frontend preview — sending will be connected in the next phase.',
    select: ['Private lesson', 'Group lesson', 'School / organisation'],
    footerText: 'A mobile surf school sharing confidence, community and the love of the ocean.', explore: 'Explore', connect: 'Connect', legal: 'KVK 86269615', rights: 'Mr Duke Surf School. All rights reserved.'
  },
  nl: {
    nav: ['Verhaal', 'Lessen', 'Reis', 'Team', 'FAQ'], book: 'Boek een les',
    eyebrow: 'Mobiele surfschool · Wijk aan Zee',
    heroA: 'Je eerste golf', heroB: 'verandert alles.',
    heroText: 'Persoonlijke coaching. Noordzee-energie. Een warme surfcommunity voor ieder niveau.',
    discover: 'Ontdek de lessen', certified: 'ISA-gecertificeerd', mobile: 'Mobiele surfschool', safe: 'Veiligheid voorop',
    storyKicker: 'ONS VERHAAL', storyA: 'Meer dan staan', storyB: 'op een board.',
    storyText: 'Mr Duke is een mobiele surfschool vanuit één overtuiging: surfen is voor iedereen. We geven je de ruimte om zelfvertrouwen op te bouwen, een uitdaging aan te gaan en de onvergetelijke kick van een golf te beleven.',
    storyText2: 'Onze ervaren instructeurs begeleiden je op jouw tempo, met professionele techniek, een ontspannen sfeer en veiligheid als basis van elke sessie.',
    stats: [
      ['01', 'PROFESSIONELE STANDAARD', 'Gecertificeerd & voorbereid', 'ISA-gerichte coaching, reddingskennis en waterveiligheid vormen de basis van elke sessie.'],
      ['02', 'OPEN VOOR IEDEREEN', 'Jouw niveau is welkom', 'Een rustige eerste peddel of gericht werken aan techniek—de coaching begint precies waar jij bent.'],
      ['03', 'DE MR DUKE-MANIER', 'Vooruitgang zonder druk', 'Een ontspannen surfsfeer waarin zelfvertrouwen, verbinding en echt plezier vooropstaan.']
    ],
    timelineKicker: 'ONZE TIJDLIJN', timelineA: 'Golf voor golf', timelineB: 'opgebouwd.', timelineIntro: 'Een verhaal gevormd door de oceaan, professionele zorg en een community die verder reikt dan het strand.',
    timeline: [
      ['OORSPRONG', 'Een school zonder muren', 'Mr Duke groeit vanuit liefde voor de oceaan uit tot een mobiele surfschool met persoonlijke coaching aan de Noordzeekust.'],
      ['PROFESSIONELE STANDAARD', 'Veiligheid boven alles', 'ISA-lidmaatschap en kwalificaties in redding en waterveiligheid bepalen elke les in en buiten zee.'],
      ['2024', 'Golven maken voorbij het strand', 'De community haalt €1.500 op voor een waterput in Mvuma, Zimbabwe, en zamelt kleding in voor lokale kinderen.'],
      ['VANDAAG', 'De volgende golf is van jou', 'Mr Duke verwelkomt individuen, groepen, scholen en organisaties in een ondersteunende surfcommunity.']
    ],
    lessonsKicker: 'LESSEN', lessonsA: 'Drie manieren', lessonsB: 'om hem te pakken.',
    lessonsIntro: 'Eerste keer of je techniek verfijnen—wij stemmen de sessie af op jou.',
    lessonItems: [
      { tag: '01 / SAMEN', title: 'Groepslessen', text: 'Vrienden, families en collega’s leren samen tijdens een dynamische, ontspannen strandsessie.', meta: 'Samen energie · Deskundige begeleiding' },
      { tag: '02 / PERSOONLIJK', title: 'Privécoaching', text: 'Eén-op-één aandacht, afgestemd op jouw niveau en gericht op zelfverzekerde vooruitgang.', meta: 'Jouw tempo · Jouw golf' },
      { tag: '03 / COMMUNITY', title: 'Scholen & teams', text: 'Veilige, inspirerende surfervaringen voor schoolreizen, sportdagen en teamactiviteiten.', meta: 'Programma’s op maat' }
    ],
    journeyKicker: 'DE REIS', journeyA: 'Echte momenten.', journeyB: 'Zout inbegrepen.',
    journeyIntro: 'Geen opgevoerde perfectie. Wel moedige eerste pogingen, gedeelde stoke en het moment waarop alles klopt.',
    processKicker: 'DE SESSIE', processA: 'Van het strand', processB: 'naar meer.',
    process: [
      ['01', 'Kies je sessie', 'Vertel ons met wie je surft en wat je wilt leren. Wij helpen de juiste les samen te stellen.'],
      ['02', 'Ontmoet ons op het strand', 'We bekijken de omstandigheden, passen materiaal en starten met veiligheid en een warming-up.'],
      ['03', 'Vind je ritme', 'Techniek op het zand wordt vertrouwen in het water, met je coach dichtbij.'],
      ['04', 'Neem de golf mee', 'Ga naar huis met nieuwe skills, zilte herinneringen en een goede reden om terug te komen.']
    ],
    crewKicker: 'HET TEAM', crewA: 'Rustige begeleiding.', crewB: 'Echte stoke.',
    crewText: 'Gepassioneerde instructeurs, professioneel gekwalificeerd in ISA-coaching, aquatische redding en waterveiligheid. Je bent in ervaren handen—in en buiten het water.',
    safetyTitle: 'Veilige handen. Open water.', safetyText: 'We combineren professionele standaarden met de ontspannen surfsfeer waarin leren vanzelf voelt.',
    isa: 'Lid van International Surfing Association', rescue: 'Aquatische redding & waterveiligheid', pace: 'Coaching op jouw tempo',
    quoteKicker: 'WAAROM MR DUKE', quoteA: 'Het warmste deel', quoteB: 'van de Noordzee.',
    quote: 'Zelfvertrouwen groeit anders wanneer je je gesteund voelt. We vieren elke poging, elke kleine doorbraak en elke eerste golf.',
    quoteName: 'De belofte van Mr Duke', quoteRole: 'VOORUITGANG ZONDER DRUK',
    reviews: [
      ['Zelfvertrouwen groeit anders wanneer je je gesteund voelt. We vieren elke poging, elke kleine doorbraak en elke eerste golf.', 'De belofte van Mr Duke', 'VOORUITGANG ZONDER DRUK', 'MERKBELOFTE'],
      ['Ik kwam onzeker over het water aan en ging weg met zin in de volgende sessie. De begeleiding voelde rustig, persoonlijk en nooit gehaast.', 'Voorbeeldtestimonial', 'CONCEPTTEKST · VERVANGEN VOOR LANCERING', 'PLACEHOLDER'],
      ['De hele groep voelde zich betrokken, ook al begon iedereen op een ander niveau. Heldere coaching, goede energie en een dag om te onthouden.', 'Voorbeeldtestimonial', 'CONCEPTTEKST · VERVANGEN VOOR LANCERING', 'PLACEHOLDER']
    ],
    outreachKicker: 'VOORBIJ DE BRANDING', outreachA: 'Golven maken', outreachB: 'waar het telt.',
    outreachText: 'Onze community reikt verder dan de kust. Tijdens het surfseizoen van 2024 haalde Mr Duke €1.500 op voor een waterput in Mvuma, Zimbabwe, voor water en sanitatie. Ook werd kleding ingezameld voor lokale kinderen—en dit is pas het begin.',
    follow: 'Volg de reis',
    ratesKicker: 'SESSIES', ratesA: 'De juiste les.', ratesB: 'Persoonlijk gemaakt.',
    ratesIntro: 'Vertel wat je nodig hebt en wij bevestigen de beste vorm en actuele beschikbaarheid. Geen onbevestigde prijzen, geen verrassingen.',
    rateCards: [
      ['GROEP', 'Deel de stoke', 'Voor vrienden, families en kleine groepen.', ['Deskundige instructie', 'Kwaliteitsmateriaal', 'Ontspannen sfeer']],
      ['PRIVÉ', 'Gerichte progressie', 'Persoonlijke begeleiding op jouw niveau.', ['Eén-op-één aandacht', 'Techniek verfijnen', 'Zelfvertrouwen op jouw tempo']],
      ['SCHOLEN / TEAMS', 'Een dag om te onthouden', 'Programma’s op maat voor organisaties.', ['Veilig & ondersteunend', 'Flexibele groepsvormen', 'Planning op maat']]
    ],
    enquire: 'Vraag naar deze sessie',
    faqKicker: 'VRAGEN', faqA: 'Elk', faqB: 'antwoord.', faqIntro: 'Nog nieuwsgierig? Stuur ons een bericht. We helpen je graag.',
    faqs: [
      ['Ik heb nog nooit gesurft. Is dat een probleem?', 'Helemaal niet. Beginners zijn welkom. Je coach past de sessie aan op jouw vertrouwen, conditie en ervaring.'],
      ['Wat moet ik meenemen?', 'Neem zwemkleding, een handdoek, zonnebrand en iets warms voor daarna mee. We bevestigen de materiaaldetails bij je boeking.'],
      ['Waar vinden de lessen plaats?', 'Mr Duke is een mobiele surfschool rond Wijk aan Zee, Beverwijk. De precieze ontmoetingsplek hangt af van de omstandigheden en wordt vooraf bevestigd.'],
      ['Wat gebeurt er als het weer verandert?', 'Surfen hangt af van de zee. Veiligheid staat voorop, dus we beoordelen de omstandigheden en nemen contact op als tijd of locatie verandert.'],
      ['Kan ik boeken voor een school of organisatie?', 'Ja. We maken inspirerende, ondersteunende programma’s voor schoolreizen, sportdagen, teams en andere organisaties.'],
      ['Zijn de instructeurs gekwalificeerd?', 'Mr Duke werkt volgens professionele standaarden voor surfonderwijs en veiligheid, met ISA-, reddings- en waterveiligheidskwalificaties.']
    ],
    contactKicker: 'BOEK JE SESSIE', contactA: 'Ontmoet ons', contactB: 'op het strand.',
    location: 'Wijk aan Zee · Beverwijk', name: 'Je naam', email: 'E-mailadres', choose: 'Kies je sessie', message: 'Vertel over jezelf en wanneer je wilt surfen…', send: 'Verstuur aanvraag', formNote: 'Frontendpreview — verzenden wordt in de volgende fase gekoppeld.',
    select: ['Privéles', 'Groepsles', 'School / organisatie'],
    footerText: 'Een mobiele surfschool die zelfvertrouwen, community en liefde voor de oceaan deelt.', explore: 'Ontdek', connect: 'Contact', legal: 'KVK 86269615', rights: 'Mr Duke Surf School. Alle rechten voorbehouden.'
  }
};

const gallery = [
  ['/images/surfer.webp', 'FRAME 01'], ['/images/first-wave.webp', 'FRAME 02'],
  ['/images/coach-water.webp', 'FRAME 03'], ['/images/surfer-blue.webp', 'FRAME 04'],
  ['/images/kid-wave.webp', 'FRAME 05'], ['/images/ocean-start.webp', 'FRAME 06']
];

const SectionTitle = ({ kicker, a, b, light = false }) => (
  <div className={`section-title ${light ? 'light' : ''}`}>
    <span className="kicker">— &nbsp; {kicker}</span>
    <h2>{a}<br/><em>{b}</em></h2>
  </div>
);

function Loader({ onDone }) {
  useEffect(() => { const timer = setTimeout(onDone, 1950); return () => clearTimeout(timer); }, [onDone]);
  return <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: .8, ease: [0.76, 0, 0.24, 1] }}>
    <div className="loader-ring"><img src="/images/logo.png" alt="Mr Duke" /></div>
    <div className="loader-name">MR DUKE <span>SURF SCHOOL</span></div>
    <div className="loader-progress"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.65, ease: 'easeInOut' }} /></div>
    <div className="loader-count">Wijk aan Zee · NL</div>
  </motion.div>;
}

function Nav({ t, lang, setLang, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const links = ['story', 'lessons', 'journey', 'crew', 'faq'];
  return <header className="nav-wrap">
    <a href="#top" className="brand" aria-label="Mr Duke home"><img src="/images/logo.png" alt=""/><span>Mr Duke<small>Surf School</small></span></a>
    <nav className={open ? 'open' : ''} aria-label="Primary navigation">
      {t.nav.map((item, i) => <a key={item} href={`#${links[i]}`} onClick={() => setOpen(false)}>{item}</a>)}
    </nav>
    <div className="nav-actions">
      <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle colour theme">{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</button>
      <button className="lang" onClick={() => setLang(lang === 'en' ? 'nl' : 'en')}>{lang === 'en' ? 'NL' : 'EN'}</button>
      <a className="pill pill-orange nav-cta" href="#contact">{t.book}<ArrowRight size={16}/></a>
      <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}

function Hero({ t }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  return <section className="hero" id="top" ref={ref}>
    <motion.div className="hero-photo" style={{ y }}><img src="/images/hero-coaching.webp" alt="Surf coach guiding a student in the North Sea"/></motion.div>
    <div className="hero-shade"/><div className="orb orb-one"/><div className="orb orb-two"/>
    <div className="hero-content">
      <motion.span className="kicker" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>— &nbsp; {t.eyebrow}</motion.span>
      <h1><motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: .25, duration: .9, ease: [0.16,1,0.3,1] }}>{t.heroA}</motion.span><br/><motion.em initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: .38, duration: .9, ease: [0.16,1,0.3,1] }}>{t.heroB}</motion.em></h1>
      <div className="hero-bottom">
        <p>{t.heroText}</p><a className="pill pill-orange magnetic" href="#lessons">{t.discover}<ArrowDown size={17}/></a>
      </div>
    </div>
    <div className="hero-badges"><span><Check/> {t.certified}</span><span><MapPin/> {t.mobile}</span><span><Waves/> {t.safe}</span></div>
    <div className="scroll-hint"><i/>{'SCROLL'}</div>
  </section>;
}

function Story({ t }) {
  return <section className="story section cream" id="story"><div className="story-grid">
    <SectionTitle kicker={t.storyKicker} a={t.storyA} b={t.storyB}/>
    <div className="story-copy reveal"><p className="lead">{t.storyText}</p><p>{t.storyText2}</p><a href="https://isasurf.org/" target="_blank" rel="noreferrer" className="text-link">International Surfing Association <ArrowRight/></a></div>
    <div className="story-image reveal"><img src="/images/into-water.webp" alt="Coach and young surfers entering the North Sea"/><span>Wijk aan Zee<br/>North Sea</span></div>
    <div className="stats reveal">{t.stats.map(([number, tag, title, text]) => <div key={number}><span className="stat-number">{number}</span><div className="stat-body"><small>{tag}</small><h3>{title}</h3><p>{text}</p></div><span className="stat-rule"/></div>)}</div>
  </div></section>;
}

function HistoryTimeline({ t }) {
  return <section className="history section cream" id="timeline">
    <div className="history-heading"><SectionTitle kicker={t.timelineKicker} a={t.timelineA} b={t.timelineB}/><p>{t.timelineIntro}</p></div>
    <div className="history-rail">{t.timeline.map(([label, title, text], index) => <article className={`history-item ${index % 2 ? 'right' : 'left'} reveal`} key={label}>
      <span className="history-node"/><div className="history-copy"><em>{label}</em><h3>{title}</h3><p>{text}</p></div>
    </article>)}</div>
  </section>;
}

function Lessons({ t, onSelect }) {
  const imgs = ['/images/group.webp', '/images/hero-coaching.webp', '/images/school.webp'];
  const bookingIndex = [1, 0, 2];
  const chooseLesson = (index) => {
    onSelect(bookingIndex[index]);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return <section className="lessons section navy" id="lessons"><div className="section-head">
    <SectionTitle kicker={t.lessonsKicker} a={t.lessonsA} b={t.lessonsB} light/><p>{t.lessonsIntro}</p>
  </div><div className="lesson-grid">{t.lessonItems.map((item, i) => <motion.article className="lesson-card reveal" key={item.title} whileHover={{ y: -10 }}>
    <img src={imgs[i]} alt=""/><div className="card-gradient"/><div className="lesson-tag">{item.tag}</div><button type="button" onClick={() => chooseLesson(i)} aria-label={`${t.enquire}: ${item.title}`}><ArrowRight/></button>
    <div className="lesson-copy"><h3>{item.title}</h3><p>{item.text}</p><small>{item.meta}</small><button className="lesson-select" type="button" onClick={() => chooseLesson(i)}>{t.enquire}<ArrowRight/></button></div>
  </motion.article>)}</div></section>;
}

function Journey({ t }) {
  const trackRef = useRef(null);
  const drag = useRef({ active: false, x: 0, left: 0 });
  const move = direction => trackRef.current?.scrollBy({ left: direction * Math.min(window.innerWidth * .72, 520), behavior: 'smooth' });
  const pointerDown = event => {
    const track = trackRef.current;
    drag.current = { active: true, x: event.clientX, left: track.scrollLeft };
    track.setPointerCapture?.(event.pointerId);
    track.classList.add('dragging');
  };
  const pointerMove = event => {
    if (!drag.current.active) return;
    trackRef.current.scrollLeft = drag.current.left - (event.clientX - drag.current.x) * 1.15;
  };
  const pointerUp = event => {
    drag.current.active = false;
    trackRef.current?.releasePointerCapture?.(event.pointerId);
    trackRef.current?.classList.remove('dragging');
  };
  return <section className="journey section cream" id="journey"><div className="section-head">
    <SectionTitle kicker={t.journeyKicker} a={t.journeyA} b={t.journeyB}/><p>{t.journeyIntro}</p>
  </div><div className="gallery-track" ref={trackRef} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>{gallery.map(([src,label], i) => <figure className={`gallery-item g${i+1}`} key={src}><img src={src} alt="A moment from a Mr Duke surf lesson" draggable="false"/><figcaption>{label}</figcaption></figure>)}</div>
  <div className="gallery-nav"><div className="drag-note"><ArrowRight/> DRAG OR SWIPE TO EXPLORE</div><div><button onClick={() => move(-1)} aria-label="Previous gallery image">←</button><button onClick={() => move(1)} aria-label="Next gallery image">→</button></div></div></section>;
}

function Process({ t }) {
  return <section className="process section cream"><SectionTitle kicker={t.processKicker} a={t.processA} b={t.processB}/>
    <div className="timeline">{t.process.map(([num,title,text]) => <div className="step reveal" key={num}><span>{num}</span><i/><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
  </section>;
}

function Crew({ t }) {
  return <section className="crew section navy" id="crew"><div className="crew-grid"><div>
    <SectionTitle kicker={t.crewKicker} a={t.crewA} b={t.crewB} light/><p className="crew-lead">{t.crewText}</p>
    <div className="checks"><span><Check/>{t.isa}</span><span><Check/>{t.rescue}</span><span><Check/>{t.pace}</span></div>
  </div><div className="crew-photo reveal"><img src="/images/coach-sand.webp" alt="Mr Duke surf coach teaching on the beach"/><div className="float-card"><Waves/><div><strong>{t.safetyTitle}</strong><span>{t.safetyText}</span></div></div></div></div></section>;
}

function Promise({ t }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const move = direction => {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
  };
  const updateActive = () => {
    const track = trackRef.current;
    if (track) setActive(Math.round(track.scrollLeft / track.clientWidth));
  };
  return <section className="promise section navy"><div className="promise-grid"><SectionTitle kicker={t.quoteKicker} a={t.quoteA} b={t.quoteB} light/>
    <div className="promise-carousel reveal"><div className="promise-track" ref={trackRef} onScroll={updateActive}>{t.reviews.map(([quote, name, role, label], index) => <article className="quote-card" key={`${name}-${index}`}>
      <div className="quote-top"><div className="quote-mark">”</div><small>{label}</small></div><blockquote>{quote}</blockquote><div className="quote-author"><div><strong>{name}</strong><span>{role}</span></div><span className="review-count">{String(index + 1).padStart(2, '0')} / {String(t.reviews.length).padStart(2, '0')}</span></div>
    </article>)}</div><div className="promise-controls"><div><button onClick={() => move(-1)} aria-label="Previous testimonial">←</button><button onClick={() => move(1)} aria-label="Next testimonial">→</button></div><div className="promise-dots">{t.reviews.map((_, index) => <button className={active === index ? 'active' : ''} onClick={() => trackRef.current?.scrollTo({ left: index * trackRef.current.clientWidth, behavior: 'smooth' })} aria-label={`Go to testimonial ${index + 1}`} key={index}/>)}</div></div></div>
  </div></section>;
}

function Outreach({ t }) {
  return <section className="outreach section cream"><div className="outreach-photo reveal"><img src="/images/community.webp" alt="Mr Duke community surf group"/><span>COMMUNITY<br/>2024</span></div><div className="outreach-copy">
    <SectionTitle kicker={t.outreachKicker} a={t.outreachA} b={t.outreachB}/><p>{t.outreachText}</p><a className="pill pill-dark" href="https://www.instagram.com/mrdukesurfschool" target="_blank" rel="noreferrer">{t.follow}<ArrowRight size={17}/></a>
  </div></section>;
}

function Rates({ t }) {
  return <section className="rates section navy"><div className="section-head"><SectionTitle kicker={t.ratesKicker} a={t.ratesA} b={t.ratesB} light/><p>{t.ratesIntro}</p></div>
    <div className="rates-grid">{t.rateCards.map(([tag,title,text,features], i) => <article className={`rate-card ${i === 1 ? 'featured' : ''} reveal`} key={tag}><small>{tag}</small><h3>{title}</h3><p>{text}</p><strong>{i === 2 ? 'CUSTOM' : 'ON REQUEST'}</strong><ul>{features.map(x => <li key={x}><Check/>{x}</li>)}</ul><a href="#contact">{t.enquire}<ArrowRight/></a></article>)}</div>
  </section>;
}

function Faq({ t }) {
  const [active, setActive] = useState(0);
  return <section className="faq section navy" id="faq"><div className="faq-intro"><SectionTitle kicker={t.faqKicker} a={t.faqA} b={t.faqB} light/><p>{t.faqIntro}</p></div>
    <div className="faq-list">{t.faqs.map(([q,a],i) => <div className={`faq-item ${active === i ? 'active' : ''}`} key={q}><button onClick={() => setActive(active === i ? -1 : i)}><span>{q}</span><i>{active === i ? '−' : '+'}</i></button><AnimatePresence initial={false}>{active === i && <motion.p initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }}>{a}</motion.p>}</AnimatePresence></div>)}</div>
  </section>;
}

function Contact({ t, type, setType }) {
  const [sent, setSent] = useState(false);
  const submit = e => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 2800); };
  return <section className="contact section cream" id="contact"><div className="contact-info"><SectionTitle kicker={t.contactKicker} a={t.contactA} b={t.contactB}/>
    <div className="contact-lines"><a href="https://maps.google.com/?q=Wijk+aan+Zee+Beverwijk" target="_blank" rel="noreferrer"><MapPin/>{t.location}</a><a href="tel:+31642316253"><Phone/>+31 64 231 6253</a><a href="mailto:mrdukesurf@gmail.com"><Mail/>mrdukesurf@gmail.com</a></div>
    <div className="mini-image"><img src="/images/beach.webp" alt="Mr Duke surf session at the beach"/></div>
  </div><form className="contact-form" onSubmit={submit}><div className="input-row"><label><span>{t.name}</span><input required placeholder="Aloha, I am…"/></label><label><span>{t.email}</span><input required type="email" placeholder="you@email.nl"/></label></div>
    <fieldset><legend>{t.choose}</legend><div className="choices">{t.select.map((x,i) => <button type="button" className={type===i?'active':''} onClick={() => setType(i)} key={x}>{x}</button>)}</div></fieldset>
    <label className="message"><span>{t.message}</span><textarea required rows="4"/></label><div className="form-bottom"><small>{t.formNote}</small><button className="pill pill-dark" type="submit">{sent ? <><Check/> Received</> : <>{t.send}<Send size={16}/></>}</button></div>
  </form></section>;
}

function Footer({ t }) {
  return <footer><div className="footer-word">See you <em>on the tide.</em></div><div className="footer-grid"><div><div className="brand footer-brand"><img src="/images/logo.png" alt=""/><span>Mr Duke<small>Surf School</small></span></div><p>{t.footerText}</p></div>
    <div><small>{t.explore}</small><a href="#story">{t.nav[0]}</a><a href="#lessons">{t.nav[1]}</a><a href="#journey">{t.nav[2]}</a><a href="#crew">{t.nav[3]}</a><a href="#faq">FAQ</a></div>
    <div><small>{t.connect}</small><a href="https://www.instagram.com/mrdukesurfschool" target="_blank" rel="noreferrer">Instagram ↗</a><a href="http://www.youtube.com/@MrDukeSurfSchool" target="_blank" rel="noreferrer">YouTube ↗</a><a href="mailto:mrdukesurf@gmail.com">Email ↗</a></div>
    <div className="newsletter"><small>NEWSLETTER</small><p>Season notes, session news and North Sea stories.</p><label><input type="email" placeholder="you@email.nl"/><button aria-label="Subscribe"><Send/></button></label></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {t.rights}</span><span>{t.legal}</span><a href="#top">BACK TO TOP ↑</a></div></footer>;
}

export default function App() {
  const [loading, setLoading] = useState(() => !new URLSearchParams(window.location.search).has('skipLoader')); const [lang, setLang] = useState('en'); const [theme, setTheme] = useState('dark'); const [lessonType, setLessonType] = useState(0);
  const t = copy[lang];
  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.lang = lang; }, [theme, lang]);
  useEffect(() => {
    if (loading) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set('.reveal, .section-title, .nav-wrap, .hero-photo img', { clearProps: 'all' });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.from('.nav-wrap', { y: -24, duration: 1.1, ease: 'power4.out' });
      gsap.fromTo('.hero-photo img', { scale: 1.06 }, { scale: 1, duration: 2.1, ease: 'power3.out' });
      gsap.utils.toArray('.reveal:not(.lesson-card)').forEach(el => gsap.fromTo(el, { y: 64, opacity: 0 }, { y: 0, opacity: 1, duration: 1.15, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      gsap.utils.toArray('.lesson-grid').forEach(grid => gsap.fromTo(grid.children, { y: 70, opacity: 0, scale: .985 }, { y: 0, opacity: 1, scale: 1, duration: 1.15, stagger: .11, ease: 'power4.out', scrollTrigger: { trigger: grid, start: 'top 84%', once: true } }));
      gsap.utils.toArray('.section-title').forEach(el => gsap.from(el, { y: 44, opacity: 0, duration: 1.05, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
      gsap.utils.toArray('.story-image img, .crew-photo>img, .outreach-photo img').forEach(img => gsap.fromTo(img, { scale: 1.075 }, { scale: 1, duration: 1.65, ease: 'power3.out', scrollTrigger: { trigger: img, start: 'top 87%', once: true } }));
    });
    return () => ctx.revert();
  }, [loading, lang]);
  return <><AnimatePresence>{loading && <Loader onDone={() => setLoading(false)}/>}</AnimatePresence>{!loading && <motion.main>
    <Nav t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme}/><Hero t={t}/><Story t={t}/><HistoryTimeline t={t}/><Lessons t={t} onSelect={setLessonType}/><Journey t={t}/><Process t={t}/><Crew t={t}/><Promise t={t}/><Outreach t={t}/><Rates t={t}/><Faq t={t}/><Contact t={t} type={lessonType} setType={setLessonType}/><Footer t={t}/>
  </motion.main>}</>;
}
