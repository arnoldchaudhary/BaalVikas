// Lightweight Nepal localization helpers (zero external dependencies)

const NPR_FORMATTER = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatNPR(amount) {
  const num = Number(amount) || 0;
  return `Rs. ${NPR_FORMATTER.format(Math.round(num * 100) / 100)}`;
}

// Verified Bikram Sambat (BS) month day counts for 2080–2086 BS (2023–2030 AD)
const BS_MONTH_DAYS = {
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2084: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2085: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2086: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
};

// Anchor: 2023-04-14 AD === 2080-01-01 BS (Baisakh 1, 2080)
const ANCHOR_UTC = Date.UTC(2023, 3, 14);
const MS_PER_DAY = 86400000;

const BS_MONTHS_EN = ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];
const BS_MONTHS_NE = ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'];

export function adToBS(dateInput = new Date()) {
  const iso = typeof dateInput === 'string'
    ? dateInput.slice(0, 10)
    : dateInput.toISOString().slice(0, 10);
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return null;

  let diffDays = Math.floor((Date.UTC(y, m - 1, d) - ANCHOR_UTC) / MS_PER_DAY);
  if (diffDays < 0) return null;

  for (let bsYear = 2080; bsYear <= 2086; bsYear++) {
    const months = BS_MONTH_DAYS[bsYear];
    for (let mi = 0; mi < 12; mi++) {
      if (diffDays < months[mi]) {
        return { year: bsYear, month: mi + 1, day: diffDays + 1 };
      }
      diffDays -= months[mi];
    }
  }
  return null;
}

export function formatDualDate(dateInput = new Date(), lang = 'en') {
  const iso = typeof dateInput === 'string'
    ? dateInput.slice(0, 10)
    : dateInput.toISOString().slice(0, 10);
  const bs = adToBS(iso);
  if (!bs) return iso;
  const monthName = (lang === 'ne' ? BS_MONTHS_NE : BS_MONTHS_EN)[bs.month - 1];
  return `${bs.day} ${monthName} ${bs.year} BS (${iso})`;
}

// Compact bilingual EN / नेपाली UI strings
export const I18N = {
  en: {
    brandSub: 'Montessori · Nepal',
    dashboard: 'Dashboard',
    students: 'Students',
    detection: 'Live View',
    dailyLog: 'Daily Log',
    leaderboard: 'Growth & Badges',
    messages: 'Messages',
    complaints: 'Complaints',
    fees: 'Fees (NPR)',
    audit: 'Audit Log',
    myChild: 'My Child',
    attendanceReports: 'Attendance',
    signOut: 'Sign Out',
    changePassword: 'Change Password',
    notice: 'Notice',
    search: 'Search',
    notifications: 'Notifications',
    addFee: '+ Add Fee',
    recordPayment: 'Record Payment',
    remindParent: 'Remind Parent',
    delete: 'Delete',
    paid: 'Paid',
    pending: 'Pending',
    partial: 'Partial',
    overdue: 'Overdue',
    all: 'All',
    collected: 'Collected',
    outstanding: 'Outstanding',
    totalFees: 'Total Fees',
    myFeeSummary: 'My Fee Summary',
    noFees: 'No fee records yet.',
  },
  ne: {
    brandSub: 'मोन्टेसरी · नेपाल',
    dashboard: 'ड्यासबोर्ड',
    students: 'विद्यार्थीहरू',
    detection: 'लाइभ दृश्य',
    dailyLog: 'दैनिक लग',
    leaderboard: 'प्रगति र ब्याज',
    messages: 'सन्देशहरू',
    complaints: 'गुनासोहरू',
    fees: 'शुल्क (रू)',
    audit: 'अडिट लग',
    myChild: 'मेरो बच्चा',
    attendanceReports: 'हाजिरी',
    signOut: 'साइन आउट',
    changePassword: 'पासवर्ड बदल्नुहोस्',
    notice: 'सूचना',
    search: 'खोज्नुहोस्',
    notifications: 'सूचनाहरू',
    addFee: '+ शुल्क थप्नुहोस्',
    recordPayment: 'भुक्तानी दर्ता',
    remindParent: 'स्मरण पठाउनुहोस्',
    delete: 'हटाउनुहोस्',
    paid: 'तिरियो',
    pending: 'बाँकी',
    partial: 'आंशिक',
    overdue: 'म्याद नाघेको',
    all: 'सबै',
    collected: 'संकलन',
    outstanding: 'तिर्न बाँकी',
    totalFees: 'कुल शुल्क',
    myFeeSummary: 'मेरो शुल्क विवरण',
    noFees: 'अहिलेसम्म शुल्क विवरण छैन।',
  },
};

export function t(key, lang = 'en') {
  return I18N[lang]?.[key] || I18N.en[key] || key;
}
