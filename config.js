/**
 * Shared configuration for the Diagnostic Assessment & Instructor Dashboard.
 * After deploying Google Apps Script (see README-SETUP.md), paste your Web App URL below.
 *
 * NOTE: Never put your DASHBOARD_KEY in this file — enter it inside dashboard.html Settings
 * so students cannot view other students' responses.
 */
window.DIAG_CONFIG = {
  // Example: "https://script.google.com/macros/s/AKfycbx.../exec"
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyQ1vl9L2BYLH56xYe7dKB1RJX64yybwkcg85_7VAMszsxyu8RewX_MC-kOxQci8DXKBw/exec",

  // Optional: Override the public student form URL used for the QR code.
  // Leave empty to auto-detect index.html in the same folder when hosted.
  STUDENT_FORM_URL: "",

  // Course metadata displayed across pages
  COURSE_TITLE_AR: "التكنولوجيا الحديثة في الاشتغال على تاريخ المغرب والأندلس",
  PROGRAM_AR: "ماستر المغرب والأندلس: التاريخ وامتداداته",
  FACULTY_AR: "كلية الآداب والعلوم الإنسانية – تطوان",
  UNIVERSITY_AR: "جامعة عبد المالك السعدي",
  TEACHER_AR: "صفوان بودكو",
  SEMESTER_AR: "الأسدوس الأول (2026–2027)"
};
