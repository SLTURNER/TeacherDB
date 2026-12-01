// TeacherDB language pack — English.
// Language packs are plain .js files (instead of .json) so the app also works
// when opened directly from disk (file://), where browsers block fetch() of local files.
// To add a language: copy this file, translate the values, register it under a
// new code, and add a <script src="lang/xx.js"></script> tag in index.html.
window.LANG_PACKS = window.LANG_PACKS || {};
window.LANG_PACKS.en = {
  meta: { name: "English" },

  app: {
    title: "📚 TeacherDB",
    subtitle: "Teachers, subjects, class assignments & restrictions — stored locally in this browser"
  },

  header: {
    export: "⬇ Export JSON",
    import: "⬆ Import JSON",
    language: "Language"
  },

  nav: {
    dashboard: "📊 Dashboard",
    teachers: "👩‍🏫 Teachers",
    subjects: "📘 Subjects",
    classes: "🏫 Classes",
    assignments: "🗓 Assignments",
    cases: "⚖️ Cases & Restrictions"
  },

  common: {
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    cancel: "Cancel",
    resolve: "Resolve",
    viewAll: "View all",
    none: "none",
    choose: "— choose —",
    thName: "Name",
    thContact: "Contact",
    thSubjects: "Qualified subjects",
    thClasses: "Classes",
    thStatus: "Status",
    thRestrictions: "Restrictions",
    thTeacher: "Teacher",
    thClass: "Class",
    thSubject: "Subject",
    thType: "Type",
    thImpact: "Impact",
    thSince: "Since",
    thFrom: "From",
    thUntil: "Until",
    thCase: "Case",
    thAssignedTeachers: "Assigned teachers",
    thQualifiedTeachers: "Qualified teachers",
    thAssignedClasses: "Assigned classes"
  },

  dashboard: {
    statTeachers: "Teachers",
    statSubjects: "Subjects",
    statClasses: "Classes",
    statAssignments: "Assignments",
    statOpenCases: "Open cases",
    attention: "⚠️ Attention needed",
    allClear: "Nothing to flag — all assignments match teacher qualifications.",
    openCases: "Open cases & restrictions",
    noOpenCases: "No open cases. 🎉",
    startedTitle: "Get started",
    startedText: "The database is empty. Add your own teachers, subjects and classes from the tabs on the left, or load a small sample data set to explore how everything works.",
    loadSample: "Load sample data",
    warnUnqualified: "⚠️ {teacher} is assigned to teach {class} ({subject}) but is not qualified for that subject.",
    warnSerious: "🚫 {teacher} has an active serious restriction: “{title}”. Check before scheduling."
  },

  teachers: {
    title: "Teachers",
    add: "+ Add teacher",
    search: "Search teachers…",
    empty: "No teachers yet. Click “+ Add teacher”.",
    emptySearch: "No teachers match your search.",
    badgeClear: "Clear",
    badgeSerious: "Serious case",
    badgeOpenCase: "Open case",
    badgeActive: "Active",
    badgeInactive: "Inactive",
    modalAdd: "Add teacher",
    modalEdit: "Edit teacher",
    fName: "Full name *",
    fEmail: "Email",
    fPhone: "Phone",
    fStatus: "Status",
    fSubjects: "Qualified to teach",
    fSubjectsHelp: "Tick every subject this teacher is qualified to teach.",
    fNotes: "Notes",
    noSubjects: "No subjects defined yet — add some in the Subjects tab first.",
    errName: "Name is required."
  },

  subjects: {
    title: "Subjects",
    add: "+ Add subject",
    empty: "No subjects yet. Click “+ Add subject”.",
    nobody: "nobody qualified",
    modalAdd: "Add subject",
    modalEdit: "Edit subject",
    fName: "Subject name *",
    phName: "e.g. Mathematics",
    errName: "Subject name is required."
  },

  classes: {
    title: "Classes",
    add: "+ Add class",
    empty: "No classes yet. Click “+ Add class”.",
    nobody: "nobody assigned",
    modalAdd: "Add class",
    modalEdit: "Edit class",
    fName: "Class name *",
    phName: "e.g. 7A",
    fYear: "Year / grade (optional)",
    phYear: "e.g. Year 7",
    errName: "Class name is required."
  },

  assignments: {
    title: "Class assignments",
    hint: "who teaches which class and subject",
    add: "+ Add assignment",
    empty: "No assignments yet. Click “+ Add assignment”.",
    badgeOk: "OK",
    badgeInactive: "Teacher inactive",
    badgeRestricted: "Restricted",
    badgeUnqualified: "Not qualified",
    general: "— (general)",
    modalAdd: "Add assignment",
    modalEdit: "Edit assignment",
    fTeacher: "Teacher *",
    fClass: "Class *",
    fSubject: "Subject",
    fSubjectGeneral: "— general / not subject specific —",
    fSubjectHelp: "Leave empty if the assignment isn't tied to one subject.",
    errTeacher: "Choose a teacher.",
    errClass: "Choose a class.",
    errDuplicate: "That exact assignment already exists.",
    needBase: "Add at least one teacher and one class first.",
    delConfirm: "Delete this assignment?"
  },

  cases: {
    title: "Cases & restrictions",
    add: "+ Add case",
    empty: "No cases recorded. Use “+ Add case” to log a restriction, absence or note about a teacher.",
    emptyFilter: "No cases match this filter.",
    filterAll: "All",
    filterOpen: "Open only",
    filterResolved: "Resolved only",
    badgeOpen: "Open",
    badgeResolved: "Resolved",
    sevInfo: "Note only",
    sevMedium: "Restriction",
    sevHigh: "Serious restriction",
    modalAdd: "Add case",
    modalEdit: "Edit case",
    fTeacher: "Teacher *",
    fTitle: "Title *",
    fTitlePh: "e.g. Reduced timetable until March",
    fType: "Type",
    fImpact: "Impact",
    fStart: "Start date *",
    fEnd: "End date (optional)",
    fStatus: "Status",
    fDetails: "Details",
    fDetailsHelp: "Explain the restriction or case, e.g. “may not teach afternoon lessons”, “no practical/lab work”.",
    errTeacher: "Choose a teacher.",
    errTitle: "Title is required.",
    errStart: "Start date is required.",
    needTeacher: "Add at least one teacher first.",
    delConfirm: "Delete this case?"
  },

  types: {
    medical: "Medical / health",
    legal: "Legal / disciplinary",
    contractual: "Contractual",
    leave: "Leave of absence",
    workload: "Workload restriction",
    other: "Other"
  },

  confirm: {
    deleteTeacher: "Delete teacher “{name}”?\n\nThis also removes {assignments} assignment(s) and {cases} case(s) linked to them.",
    deleteSubject: "Delete subject “{name}”?\n\nIt will be removed from every teacher's qualifications and {assignments} assignment(s) using it will be deleted.",
    deleteClass: "Delete class “{name}”?\n\n{assignments} assignment(s) for this class will be removed.",
    loadSample: "Load sample data? This adds example teachers, subjects, classes, assignments and cases to the (currently empty) database.",
    importReplace: "Replace the current database with the imported file?",
    importBadFile: "This file doesn't look like a TeacherDB export.",
    importError: "Could not read the file: {error}"
  }
};
