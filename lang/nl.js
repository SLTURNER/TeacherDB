// TeacherDB language pack — Nederlands (Dutch). Example pack demonstrating
// how to add a language: see lang/en.js for instructions.
window.LANG_PACKS = window.LANG_PACKS || {};
window.LANG_PACKS.nl = {
  meta: { name: "Nederlands" },

  app: {
    title: "📚 TeacherDB",
    subtitle: "Leerkrachten, vakken, klasindelingen & beperkingen — lokaal opgeslagen in deze browser"
  },

  header: {
    export: "⬇ JSON exporteren",
    import: "⬆ JSON importeren",
    language: "Taal"
  },

  nav: {
    dashboard: "📊 Dashboard",
    teachers: "👩‍🏫 Leerkrachten",
    subjects: "📘 Vakken",
    classes: "🏫 Klassen",
    assignments: "🗓 Indelingen",
    cases: "⚖️ Dossiers & beperkingen"
  },

  common: {
    edit: "Bewerken",
    delete: "Verwijderen",
    save: "Opslaan",
    cancel: "Annuleren",
    resolve: "Afsluiten",
    viewAll: "Alles bekijken",
    none: "geen",
    choose: "— kies —",
    thName: "Naam",
    thContact: "Contact",
    thSubjects: "Bevoegde vakken",
    thClasses: "Klassen",
    thStatus: "Status",
    thRestrictions: "Beperkingen",
    thTeacher: "Leerkracht",
    thClass: "Klas",
    thSubject: "Vak",
    thType: "Type",
    thImpact: "Impact",
    thSince: "Sinds",
    thFrom: "Van",
    thUntil: "Tot",
    thCase: "Dossier",
    thAssignedTeachers: "Toegewezen leerkrachten",
    thQualifiedTeachers: "Bevoegde leerkrachten",
    thAssignedClasses: "Toegewezen klassen"
  },

  dashboard: {
    statTeachers: "Leerkrachten",
    statSubjects: "Vakken",
    statClasses: "Klassen",
    statAssignments: "Indelingen",
    statOpenCases: "Open dossiers",
    attention: "⚠️ Aandachtspunten",
    allClear: "Niets aan te merken — alle indelingen komen overeen met de bevoegdheden van de leerkrachten.",
    openCases: "Open dossiers & beperkingen",
    noOpenCases: "Geen open dossiers. 🎉",
    startedTitle: "Aan de slag",
    startedText: "De database is leeg. Voeg zelf leerkrachten, vakken en klassen toe via de tabs links, of laad een kleine set voorbeeldgegevens om te ontdekken hoe alles werkt.",
    loadSample: "Voorbeeldgegevens laden",
    warnUnqualified: "⚠️ {teacher} is ingedeeld voor {class} ({subject}) maar is niet bevoegd voor dat vak.",
    warnSerious: "🚫 {teacher} heeft een actieve ernstige beperking: “{title}”. Controleer dit vóór het plannen."
  },

  teachers: {
    title: "Leerkrachten",
    add: "+ Leerkracht toevoegen",
    search: "Leerkrachten zoeken…",
    empty: "Nog geen leerkrachten. Klik op “+ Leerkracht toevoegen”.",
    emptySearch: "Geen leerkrachten gevonden voor deze zoekopdracht.",
    badgeClear: "Geen",
    badgeSerious: "Ernstig dossier",
    badgeOpenCase: "Open dossier",
    badgeActive: "Actief",
    badgeInactive: "Inactief",
    modalAdd: "Leerkracht toevoegen",
    modalEdit: "Leerkracht bewerken",
    fName: "Volledige naam *",
    fEmail: "E-mail",
    fPhone: "Telefoon",
    fStatus: "Status",
    fSubjects: "Bevoegd voor",
    fSubjectsHelp: "Vink elk vak aan waarvoor deze leerkracht bevoegd is.",
    fNotes: "Notities",
    noSubjects: "Er zijn nog geen vakken — voeg eerst vakken toe in het tabblad Vakken.",
    errName: "Naam is verplicht."
  },

  subjects: {
    title: "Vakken",
    add: "+ Vak toevoegen",
    empty: "Nog geen vakken. Klik op “+ Vak toevoegen”.",
    nobody: "niemand bevoegd",
    modalAdd: "Vak toevoegen",
    modalEdit: "Vak bewerken",
    fName: "Naam van het vak *",
    phName: "bijv. Wiskunde",
    errName: "Naam van het vak is verplicht."
  },

  classes: {
    title: "Klassen",
    add: "+ Klas toevoegen",
    empty: "Nog geen klassen. Klik op “+ Klas toevoegen”.",
    nobody: "niemand ingedeeld",
    modalAdd: "Klas toevoegen",
    modalEdit: "Klas bewerken",
    fName: "Naam van de klas *",
    phName: "bijv. 7A",
    fYear: "Jaar / graad (optioneel)",
    phYear: "bijv. Jaar 7",
    errName: "Naam van de klas is verplicht."
  },

  assignments: {
    title: "Klasindelingen",
    hint: "wie geeft welke les in welke klas",
    add: "+ Indeling toevoegen",
    empty: "Nog geen indelingen. Klik op “+ Indeling toevoegen”.",
    badgeOk: "OK",
    badgeInactive: "Leerkracht inactief",
    badgeRestricted: "Beperkt",
    badgeUnqualified: "Niet bevoegd",
    general: "— (algemeen)",
    modalAdd: "Indeling toevoegen",
    modalEdit: "Indeling bewerken",
    fTeacher: "Leerkracht *",
    fClass: "Klas *",
    fSubject: "Vak",
    fSubjectGeneral: "— algemeen / niet vakgebonden —",
    fSubjectHelp: "Laat leeg als de indeling niet aan één vak gekoppeld is.",
    errTeacher: "Kies een leerkracht.",
    errClass: "Kies een klas.",
    errDuplicate: "Deze indeling bestaat al.",
    needBase: "Voeg eerst minstens één leerkracht en één klas toe.",
    delConfirm: "Deze indeling verwijderen?"
  },

  cases: {
    title: "Dossiers & beperkingen",
    add: "+ Dossier toevoegen",
    empty: "Geen dossiers geregistreerd. Gebruik “+ Dossier toevoegen” om een beperking, afwezigheid of notitie over een leerkracht vast te leggen.",
    emptyFilter: "Geen dossiers voor dit filter.",
    filterAll: "Alle",
    filterOpen: "Alleen open",
    filterResolved: "Alleen afgesloten",
    badgeOpen: "Open",
    badgeResolved: "Afgesloten",
    sevInfo: "Louter ter info",
    sevMedium: "Beperking",
    sevHigh: "Ernstige beperking",
    modalAdd: "Dossier toevoegen",
    modalEdit: "Dossier bewerken",
    fTeacher: "Leerkracht *",
    fTitle: "Titel *",
    fTitlePh: "bijv. Gereduceerd uurrooster tot maart",
    fType: "Type",
    fImpact: "Impact",
    fStart: "Begindatum *",
    fEnd: "Einddatum (optioneel)",
    fStatus: "Status",
    fDetails: "Details",
    fDetailsHelp: "Leg de beperking of het dossier uit, bijv. “geen les meer na de middag”, “geen practica”.",
    errTeacher: "Kies een leerkracht.",
    errTitle: "Titel is verplicht.",
    errStart: "Begindatum is verplicht.",
    needTeacher: "Voeg eerst minstens één leerkracht toe.",
    delConfirm: "Dit dossier verwijderen?"
  },

  types: {
    medical: "Medisch / gezondheid",
    legal: "Wettelijk / tucht",
    contractual: "Contractueel",
    leave: "Verlof",
    workload: "Werklastbeperking",
    other: "Andere"
  },

  confirm: {
    deleteTeacher: "Leerkracht “{name}” verwijderen?\n\nDit verwijdert ook {assignments} indeling(en) en {cases} dossier(s) van deze leerkracht.",
    deleteSubject: "Vak “{name}” verwijderen?\n\nHet vak wordt uit alle bevoegdheden verwijderd en {assignments} indeling(en) die het gebruiken worden verwijderd.",
    deleteClass: "Klas “{name}” verwijderen?\n\n{assignments} indeling(en) voor deze klas worden verwijderd.",
    loadSample: "Voorbeeldgegevens laden? Dit voegt voorbeeldleerkrachten, -vakken, -klassen, -indelingen en -dossiers toe aan de (momenteel lege) database.",
    importReplace: "De huidige database vervangen door het geïmporteerde bestand?",
    importBadFile: "Dit bestand lijkt geen TeacherDB-export.",
    importError: "Kan het bestand niet lezen: {error}"
  }
};
