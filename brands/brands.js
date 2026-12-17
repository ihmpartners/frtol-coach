// White-label brands. Add one entry per presenter.
// The app picks a brand from the page address (#skyline), then DEFAULT_BRAND.
//
//   id           short name used in the address and for saved progress
//   name         school or presenter brand shown in the header
//   presenter    presenter's name, shown on the home screen and certificate
//   tagline      one line under the brand name
//   logo         optional image (data: URI or file path). Without one, the initials are used
//   initials     letters for the generated logo badge
//   colors       primary (header, buttons), accent (highlights), ground (page background)
//   passMark     practice exam pass mark in %. The app never allows less than 85
//   examQuestions  number of questions per sitting, drawn from the bank (0 or missing = all)
//   examMinutes  time limit for the exam (0 or missing = untimed)
//   courseFirst  true = the exam stays locked until every course section is passed
//   invigilator  the single invigilator students are put forward to on passing

export const DEFAULT_BRAND = 'skyline';

export const brands = {
  skyline: {
    id: 'skyline',
    name: 'Skyline Flight Training',
    presenter: 'Sam Carter',
    tagline: 'FRTOL theory, at your own pace',
    initials: 'SF',
    colors: { primary: '#1557c9', accent: '#ff6b2c', ground: '#eef3fb' },
    passMark: 85,
    examQuestions: 0,
    examMinutes: 0,
    courseFirst: true,
    invigilator: { name: 'Alex Morgan', role: 'Radiotelephony examiner', email: 'exams@skyline.example', phone: '01234 567890' }
  },
  northfield: {
    id: 'northfield',
    name: 'Northfield Aero Club',
    presenter: 'Jo Patel',
    tagline: 'Get radio ready before your practical',
    initials: 'NA',
    colors: { primary: '#b3122e', accent: '#1f2a44', ground: '#fbf1f2' },
    passMark: 90,
    examQuestions: 12,
    examMinutes: 20,
    courseFirst: true,
    invigilator: { name: 'Chris Hughes', role: 'Radiotelephony examiner', email: 'rt@northfield.example', phone: '09876 543210' }
  }
};
