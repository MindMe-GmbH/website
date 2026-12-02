/* =========================================================================
   MindMe! — i18n dictionaries (EN / DE / IT)
   Full translations for all three languages. DE/IT written for review by
   Antonino (native IT, fluent DE) — adjust nuance as needed.
   Keys in I18N_HTML may contain inline markup and are set via innerHTML.
   ========================================================================= */

const I18N_HTML = new Set(["hero.title", "colors.caption", "beta.needs", "flyer.big", "flyer.other", "flyer.contact"]);

const EN = {
  "nav.about":   "About",
  "nav.beta":    "Beta",
  "nav.team":    "Team",
  "nav.concept": "Concept",
  "nav.contact": "Contact",

  "hero.title":  'Cognitive Enrichment for <span class="accent">Dogs</span>',
  "hero.sub":    "A touchscreen platform for adaptive cognitive stimulation, built on more than a decade of neuroscience research.",
  "hero.cta_beta": "Become a beta tester",
  "hero.cta1":   "Watch the concept",
  "hero.cta2":   "Contact us",

  "caps.eyebrow":   "Inside the device",
  "caps.brain.t":   "Cognitive games",
  "caps.brain.d":   "Advanced activities developed to rigorous scientific standards, refined over more than a decade of research with primates.",
  "caps.track.t":   "Performance tracking",
  "caps.track.d":   "Every session is recorded, so you can follow your dog's progress and wellbeing over time.",
  "caps.self.t":    "Independent play",
  "caps.self.d":    "Adaptive games your dog plays whenever they like, at their own pace, with no training or handler needed.",

  "about.tag": "Lola in action",

  "colors.caption": 'Customisable: <span class="accent">make it yours</span>',
  "preorder.cta":   "Pre-order",
  "preorder.note":  "Sign up and we'll send you one email as soon as pre-orders start – no newsletter, no spam.",

  "beta.title": "Become a beta tester",
  "beta.p":     "Free at-home dog study in the Göttingen area. Your dog plays brain games on the touchscreen, and the device, setup and support are free. Devices go out in waves: sign up and we'll be in touch as soon as a spot opens.",
  "beta.cta":   "Sign up in 2 minutes",
  "beta.needs": "<strong>You'll need:</strong> to live in or around Göttingen · Wi-Fi · a smartphone",
  "beta.poster_alt": "Study poster: Wanted, curious dogs (and their humans). Free touchscreen brain games at home in the Göttingen area. Opens the sign-up form.",

  /* recruiting flyer (HTML rebuild of the Hundestudie poster) — .pi = dotless ı that gets a paw as its dot */
  "flyer.tag":      "DOG STUDY · GÖTTINGEN",
  "flyer.wanted":   "Wanted:",
  "flyer.big":      'cur<span class="pi">ı</span>ous<br />dogs<span class="fl-aside">(and their<br />humans)</span>',
  "flyer.polaroid": "LOLA IN ACTION",
  "flyer.tagline":  "Brain games on a touchscreen – free, at home.",
  "flyer.c1.t":     "Free",
  "flyer.c1.d":     "Device, setup and support cost you nothing.",
  "flyer.c2.t":     "Adapts",
  "flyer.c2.d":     "Games automatically get easier or trickier, depending on how your dog plays.",
  "flyer.c3.t":     "Personal report",
  "flyer.c3.d":     "At the end you'll see how your dog played and learned.",
  "flyer.cta.t":    "Save your spot.",
  "flyer.cta.d":    "Devices go out in rounds – we'll be in touch as soon as a spot opens.",
  "flyer.other":    "<strong>Deutsch?</strong> Kostenlose Hundestudie bei dir zu Hause – scannen &amp; anmelden.",
  "flyer.contact":  "<strong>Questions? fschneider@dpz.eu</strong> <small>· dpz.eu</small>",
  "flyer.scan":     "SCAN & SIGN UP",

  "concept.eyebrow": "The concept",
  "concept.title":   "Felix explains the idea",
  "concept.lead":    "Grab a coffee and let Felix walk you through the thinking behind MindMe!.",
  "concept.note":    "Video narration is in German for now.",
  "concept.beta.title": "Insights into the beta test",
  "concept.beta.lead":  "90 seconds from our 2026 study: real dogs, real homes around Göttingen.",

  "team.eyebrow": "The team",
  "team.title":   "Built by neuroscience",
  "team.anto.name": "Antonino Calapai",
  "team.anto.role": "Cofounder",
  "team.anto.bio":  "Neuroscientist specialising in autonomous systems for cognitive and behavioural science.",
  "team.felix.name": "Felix Schneider",
  "team.felix.role": "Cofounder",
  "team.felix.bio":  "Neuroscientist specialising in social decision making and sensory processing for cognitive and behavioural science.",

  "contact.eyebrow":  "Contact",
  "contact.title":    "Get in touch",
  "contact.lead":     "Questions, partnerships, or press? Send us a note and we'll get back to you.",
  "contact.name":     "Name",
  "contact.email":    "Email",
  "contact.message":  "Message",
  "contact.send":     "Send message",
  "contact.privacy":  "Your details are stored securely and used only to respond to your message. A full privacy policy will follow.",
  "contact.ok":       "Thanks, your message is on its way.",
  "contact.err":      "Something went wrong. Please email us instead.",
  "contact.mailto":   "Opening your email app, just press send to finish.",

  "footer.impressum": "Impressum",
  "footer.privacy":   "Privacy policy",
  "footer.rights":    "Germany 2026",
  "footer.totop":     "Back to top",
};

const DE = Object.assign({}, EN, {
  "nav.about":   "Über uns",
  "nav.beta":    "Beta",
  "nav.team":    "Team",
  "nav.concept": "Konzept",
  "nav.contact": "Kontakt",

  "hero.title":  'Kognitive Bereicherung für <span class="accent">Hunde</span>',
  "hero.sub":    "Eine Touchscreen Plattform für adaptive kognitive Stimulation, basierend auf über einem Jahrzehnt neurowissenschaftlicher Forschung.",
  "hero.cta_beta": "Werde Beta Tester",
  "hero.cta1":   "Konzept ansehen",
  "hero.cta2":   "Kontakt",

  "caps.eyebrow":   "Unser Gerät",
  "caps.brain.t":   "Kognitive Spiele",
  "caps.brain.d":   "Anspruchsvolle Aktivitäten nach strengen wissenschaftlichen Standards, verfeinert über mehr als ein Jahrzehnt Forschung mit Primaten.",
  "caps.track.t":   "Performance tracking",
  "caps.track.d":   "Jede Sitzung wird aufgezeichnet, sodass du die Fortschritte und das Wohlbefinden deines Hundes verfolgen kannst.",
  "caps.self.t":    "Eigenständiges Spielen",
  "caps.self.d":    "Adaptive Spiele, die dein Hund spielt wann immer er möchte, in seinem eigenen Tempo, ganz ohne Training oder Betreuung.",

  "about.tag": "Lola in Aktion",

  "colors.caption": 'Anpassbar: <span class="accent">ganz nach deinem Geschmack</span>',
  "preorder.cta":   "Vorbestellen",
  "preorder.note":  "Trag dich ein und wir schicken dir eine E-Mail, sobald die Vorbestellung startet – kein Newsletter, kein Spam.",

  "beta.title": "Werde Beta Tester",
  "beta.p":     "Kostenlose Hundestudie bei dir zu Hause im Raum Göttingen. Dein Hund spielt Denkspiele am Touchscreen; Gerät, Aufbau und Betreuung sind gratis. Die Geräte werden in Runden vergeben: Trag dich ein und wir melden uns, sobald ein Platz frei ist.",
  "beta.cta":   "Anmeldung in 2 Minuten",
  "beta.needs": "<strong>Du brauchst:</strong> Wohnort im Raum Göttingen · WLAN · Smartphone",
  "beta.poster_alt": "Studienplakat: Gesucht, neugierige Hunde (und ihre Menschen). Kostenlose Denkspiele am Touchscreen bei dir zu Hause im Raum Göttingen. Öffnet das Anmeldeformular.",

  "flyer.tag":      "HUNDESTUDIE · GÖTTINGEN",
  "flyer.wanted":   "Gesucht:",
  "flyer.big":      'neug<span class="pi">ı</span>er<span class="pi">ı</span>ge<br />Hunde<span class="fl-aside">(Und ihre<br />Menschen)</span>',
  "flyer.polaroid": "LOLA IN ACTION",
  "flyer.tagline":  "Denkspiele am Touchscreen – kostenlos bei euch zu Hause.",
  "flyer.c1.t":     "Kostenlos",
  "flyer.c1.d":     "Gerät, Aufbau und Betreuung sind für euch gratis.",
  "flyer.c2.t":     "Passt sich an",
  "flyer.c2.d":     "Die Spiele werden automatisch leichter oder kniffliger – je nachdem, wie dein Hund spielt.",
  "flyer.c3.t":     "Persönlicher Bericht",
  "flyer.c3.d":     "Am Ende siehst du, wie dein Hund gespielt und gelernt hat.",
  "flyer.cta.t":    "Jetzt Platz sichern.",
  "flyer.cta.d":    "Geräte werden in Runden vergeben – wir melden uns, sobald ein Platz frei ist.",
  "flyer.other":    "<strong>English?</strong> Free at-home dog study – scan to sign up.",
  "flyer.contact":  "<strong>Fragen? fschneider@dpz.eu</strong> <small>· dpz.eu</small>",
  "flyer.scan":     "SCANNEN & ANMELDEN",

  "concept.eyebrow": "Das Konzept",
  "concept.title":   "Felix erklärt die Idee",
  "concept.lead":    "Hol dir einen Kaffee und lass dir von Felix die Motivation hinter MindMe! erklären.",
  "concept.note":    "Die Videovertonung ist vorerst nur auf Deutsch.",
  "concept.beta.title": "Einblicke in den Beta Test",
  "concept.beta.lead":  "90 Sekunden aus unserer Studie 2026: echte Hunde, echtes Zuhause im Raum Göttingen.",

  "team.eyebrow": "Das Team",
  "team.title":   "Von Neurowissenschaftlern entwickelt",
  "team.anto.role": "Gründer",
  "team.anto.bio":  "Neurowissenschaftler mit Schwerpunkt auf autonomen Systemen für die kognitive und verhaltensbezogene Forschung.",
  "team.felix.role": "Gründer",
  "team.felix.bio":  "Neurowissenschaftler mit Schwerpunkt auf sozialer Entscheidungsfindung und sensorischer Verarbeitung für die kognitive und verhaltensbezogene Forschung.",

  "contact.eyebrow":  "Kontakt",
  "contact.title":    "Schreib uns",
  "contact.lead":     "Fragen, Kooperationen oder Presse? Schreib uns eine Nachricht und wir melden uns.",
  "contact.name":     "Name",
  "contact.email":    "E-Mail",
  "contact.message":  "Nachricht",
  "contact.send":     "Nachricht senden",
  "contact.privacy":  "Deine Daten werden sicher gespeichert und nur verwendet, um auf deine Nachricht zu antworten. Eine vollständige Datenschutzerklärung folgt.",
  "contact.ok":       "Danke, deine Nachricht ist unterwegs.",
  "contact.err":      "Etwas ist schiefgelaufen. Bitte schreib uns stattdessen eine E-Mail.",
  "contact.mailto":   "Dein Mailprogramm wird geöffnet, bitte zum Abschluss auf Senden klicken.",

  "footer.impressum": "Impressum",
  "footer.privacy":   "Datenschutz",
  "footer.rights":    "Deutschland 2026",
  "footer.totop":     "Nach oben",
});

const IT = Object.assign({}, EN, {
  "nav.about":   "Chi siamo",
  "nav.beta":    "Beta",
  "nav.team":    "Team",
  "nav.concept": "Concetto",
  "nav.contact": "Contatti",

  "hero.title":  'Arricchimento cognitivo per <span class="accent">cani</span>',
  "hero.sub":    "Una piattaforma touchscreen per la stimolazione cognitiva adattiva, basata su oltre un decennio di ricerca neuroscientifica.",
  "hero.cta_beta": "Diventa beta tester",
  "hero.cta1":   "Guarda il concetto",
  "hero.cta2":   "Contattaci",

  "caps.eyebrow":   "Il dispositivo",
  "caps.brain.t":   "Giochi cognitivi",
  "caps.brain.d":   "Attività avanzate sviluppate secondo rigorosi standard scientifici, perfezionate in oltre un decennio di ricerca sui primati.",
  "caps.track.t":   "Monitoraggio dei progressi",
  "caps.track.d":   "Ogni sessione viene registrata, così puoi seguire i progressi e il benessere del tuo cane nel tempo.",
  "caps.self.t":    "Gioco autonomo",
  "caps.self.d":    "Giochi adattivi a cui il tuo cane gioca quando vuole, al proprio ritmo, senza bisogno di addestramento o supervisione.",

  "about.tag": "Lola in azione",

  "colors.caption": 'Personalizzabile: <span class="accent">rendilo tuo</span>',
  "preorder.cta":   "Preordina",
  "preorder.note":  "Iscriviti e ti manderemo una sola email appena si aprono i preordini – niente newsletter, niente spam.",

  "beta.title": "Diventa beta tester",
  "beta.p":     "Studio gratuito a domicilio per cani nella zona di Göttingen. Il tuo cane gioca a giochi cognitivi sul touchscreen; dispositivo, installazione e assistenza sono gratuiti. I dispositivi vengono assegnati a turni: iscriviti e ti contatteremo appena si libera un posto.",
  "beta.cta":   "Iscriviti in 2 minuti",
  "beta.needs": "<strong>Requisiti:</strong> residenza nella zona di Göttingen · Wi-Fi · smartphone",
  "beta.poster_alt": "Locandina dello studio: cercasi cani curiosi (e i loro umani). Giochi cognitivi gratuiti sul touchscreen a casa tua nella zona di Göttingen. Apre il modulo di iscrizione.",

  "flyer.tag":      "STUDIO SUI CANI · GÖTTINGEN",
  "flyer.wanted":   "Cercasi:",
  "flyer.big":      'can<span class="pi">ı</span><br />cur<span class="pi">ı</span>os<span class="pi">ı</span><span class="fl-aside">(e i loro<br />umani)</span>',
  "flyer.polaroid": "LOLA IN AZIONE",
  "flyer.tagline":  "Giochi cognitivi su touchscreen – gratis, a casa.",
  "flyer.c1.t":     "Gratuito",
  "flyer.c1.d":     "Dispositivo, installazione e assistenza sono gratuiti.",
  "flyer.c2.t":     "Si adatta",
  "flyer.c2.d":     "I giochi diventano più facili o più difficili, in base a come gioca il tuo cane.",
  "flyer.c3.t":     "Report personale",
  "flyer.c3.d":     "Alla fine vedrai come il tuo cane ha giocato e imparato.",
  "flyer.cta.t":    "Prenota un posto.",
  "flyer.cta.d":    "I dispositivi sono assegnati a turni – ti avvisiamo appena c'è un posto libero.",
  "flyer.other":    "<strong>English?</strong> Free at-home dog study – scan to sign up.",
  "flyer.contact":  "<strong>Domande? fschneider@dpz.eu</strong> <small>· dpz.eu</small>",
  "flyer.scan":     "SCANSIONA E ISCRIVITI",

  "concept.eyebrow": "Il concetto",
  "concept.title":   "Felix spiega l'idea",
  "concept.lead":    "Prendi un caffè e lascia che Felix ti illustri l'idea dietro MindMe!.",
  "concept.note":    "La narrazione del video è per ora solo in tedesco.",
  "concept.beta.title": "Uno sguardo al beta test",
  "concept.beta.lead":  "90 secondi dal nostro studio 2026: cani veri, case vere nella zona di Göttingen.",

  "team.eyebrow": "Il team",
  "team.title":   "Costruito dalle neuroscienze",
  "team.anto.role": "Cofondatore",
  "team.anto.bio":  "Neuroscienziato specializzato in sistemi autonomi per la ricerca cognitiva e comportamentale.",
  "team.felix.role": "Cofondatore",
  "team.felix.bio":  "Neuroscienziato specializzato nel processo decisionale sociale e nell'elaborazione sensoriale per la ricerca cognitiva e comportamentale.",

  "contact.eyebrow":  "Contatti",
  "contact.title":    "Mettiti in contatto",
  "contact.lead":     "Domande, collaborazioni o stampa? Scrivici un messaggio e ti risponderemo.",
  "contact.name":     "Nome",
  "contact.email":    "Email",
  "contact.message":  "Messaggio",
  "contact.send":     "Invia messaggio",
  "contact.privacy":  "I tuoi dati sono conservati in modo sicuro e usati solo per risponderti. Seguirà un'informativa completa sulla privacy.",
  "contact.ok":       "Grazie, il tuo messaggio è in arrivo.",
  "contact.err":      "Qualcosa è andato storto. Scrivici via email.",
  "contact.mailto":   "Apertura dell'app email, premi invia per completare.",

  "footer.impressum": "Note legali",
  "footer.privacy":   "Privacy",
  "footer.rights":    "Germania 2026",
  "footer.totop":     "Torna su",
});

const I18N = { en: EN, de: DE, it: IT };
const I18N_LANGS = ["en", "de", "it"];
const I18N_DEFAULT = "en";
