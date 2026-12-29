// All website data is here. To add something, copy one block and edit it.
// Schemes and dates change. Check the official link before updating anything.

// Eligibility checker: real schemes. Levels: 1-12 = class, 13-16 = degree year 1-4.
// inc = highest family income (₹ a year). pro = only Diploma / professional courses.
// src "official" = read on the government page; "other" = from other websites, confirm it.
const schemes = [
  { type: "Scholarship", name: "Rajarshi Shahu Maharaj Fee Scholarship (EBC)", lv: [11, 16], state: "Maharashtra", cat: ["General"], inc: 800000, pro: true, src: "official",
    gives: "Boys: 50% of tuition and exam fee. Girls: 100%.", notes: ["Admission through CAP. Not for deemed or private universities.", "No other scholarship. Only 2 children per family. 50% attendance."], docs: ["Class 10 and later marksheets", "Domicile certificate", "Income certificate", "CAP document"], link: "https://mahadbt.maharashtra.gov.in" },
  { type: "Scholarship", name: "Panjabrao Deshmukh Hostel Allowance", lv: [11, 16], state: "Maharashtra", inc: 800000, pro: true, src: "other",
    gives: "Up to ₹30,000 a year for hostel costs.", notes: ["You must live in a hostel."], docs: ["Income certificate", "Hostel proof", "Marksheets"], link: "https://mahadbt.maharashtra.gov.in" },
  { type: "Scholarship", name: "Post-Matric Scholarship for SC Students", lv: [11, 16], state: "Maharashtra", cat: ["SC"], inc: 250000, src: "other",
    gives: "Help with fees and a monthly allowance.", notes: ["For Scheduled Caste and Neo-Buddhist students."], docs: ["Caste certificate", "Income certificate", "Marksheets"], link: "https://mahadbt.maharashtra.gov.in" },
  { type: "Scholarship", name: "Post-Matric Scholarship for ST Students", lv: [11, 16], state: "Maharashtra", cat: ["ST"], inc: 250000, src: "other",
    gives: "Help with fees and a monthly allowance.", notes: [], docs: ["Caste certificate", "Income certificate", "Marksheets"], link: "https://mahadbt.maharashtra.gov.in" },
  { type: "Scholarship", name: "Post-Matric Scholarship for OBC, VJNT and SBC", lv: [11, 16], state: "Maharashtra", cat: ["OBC", "VJNT", "SBC"], src: "other", unsure: true,
    gives: "Help with fees and a monthly allowance.", notes: ["Websites give different income limits. Check the official page."], docs: ["Caste certificate", "Income certificate", "Marksheets"], link: "https://mahadbt.maharashtra.gov.in" },
  { type: "Scholarship", name: "Savitribai Phule Scholarship (VJNT and SBC girls)", lv: [8, 10], state: "Maharashtra", cat: ["VJNT", "SBC"], girl: true, src: "other",
    gives: "A small monthly scholarship.", notes: ["Ask your school to apply."], docs: ["Caste certificate", "Bonafide certificate"], link: "https://mahadbt.maharashtra.gov.in" },
  { type: "Exam", name: "Maharashtra Scholarship Exam (Class 4 and 7)", lv: [4, 4], also: 7, state: "Maharashtra", src: "other", last: "2026-12-31",
    gives: "A scholarship for students who do well. Exam on 21 February 2027.", notes: ["Apply through your school. Late fee applies now."], docs: ["School details", "Photo"], link: "https://puppssmsce.in" },
  { type: "Exam", name: "NMMS Scholarship Exam", lv: [7, 8], inc: 350000, marks: 55, marksLow: 50, src: "other",
    gives: "₹12,000 a year after you pass.", notes: ["The exam is in Class 8, at government or aided schools.", "The 2026-27 exam was on 20 December 2026. Prepare for the next one."], docs: ["Class 7 marksheet", "Income certificate"], link: "https://www.mscepune.in" },
  { type: "Scholarship", name: "AICTE Pragati Scholarship for Girls", lv: [11, 14], inc: 800000, girl: true, pro: true, src: "official",
    gives: "About ₹50,000 a year.", notes: ["Technical diploma or degree: 1st year, or 2nd year lateral entry.", "Up to two girls per family. The 2026-27 window may be closed.", "The amount is taken from a college notice: confirm it."], docs: ["Admission proof", "Income certificate", "Marksheets"], link: "https://scholarships.gov.in" },
  { type: "Scholarship", name: "Central Sector Scholarship", lv: [13, 13], inc: 450000, src: "other", unsure: true,
    gives: "₹12,000 a year for degree students.", notes: ["You need to be above the 80th percentile in your Class 12 board. This is not the same as 80% marks.", "2026-27 applications are closed."], docs: ["Class 12 marksheet", "Income certificate"], link: "https://scholarships.gov.in" },
  { type: "Scholarship", name: "Sitaram Jindal Foundation Scholarship", lv: [11, 16], src: "other", unsure: true,
    gives: "Monthly scholarship from a trust.", notes: ["Marks and income limits depend on the course."], docs: ["Marksheets", "Income certificate", "Bonafide certificate"], link: "https://www.sitaramjindalfoundation.org" },
];

// Admission routes and entrance exams (no marks cut-off here: check each website)
const routes = [
  { type: "Route", name: "Class 11: Science, Commerce or Arts", lv: [10, 10], gives: "Junior college admission after Class 10.", link: "https://mahafyjcadmissions.in", state: "Maharashtra" },
  { type: "Route", name: "Polytechnic Diploma", lv: [10, 10], gives: "3-year technical diploma after Class 10.", link: "https://dte.maharashtra.gov.in", state: "Maharashtra" },
  { type: "Route", name: "ITI Trade Course", lv: [10, 10], gives: "Job skills such as electrician or fitter.", link: "https://admission.dvet.gov.in", state: "Maharashtra" },
  { type: "Exam", name: "MHT CET", lv: [12, 12], gives: "Engineering and pharmacy in Maharashtra.", link: "https://cetcell.mahacet.org", state: "Maharashtra" },
  { type: "Exam", name: "JEE Main", lv: [12, 12], gives: "Engineering at NITs, IIITs and more (needs Physics, Chemistry, Maths).", link: "https://jeemain.nta.nic.in" },
  { type: "Exam", name: "NEET-UG", lv: [12, 12], gives: "MBBS, BDS and AYUSH (needs Physics, Chemistry, Biology).", link: "https://neet.nta.nic.in" },
  { type: "Exam", name: "CUET-UG", lv: [12, 12], gives: "Degrees at central universities, any stream.", link: "https://cuet.nta.nic.in" },
  { type: "Exam", name: "CLAT", lv: [12, 12], gives: "Law at national law universities.", link: "https://consortiumofnlus.ac.in" },
  { type: "Exam", name: "NDA", lv: [12, 12], gives: "Join the defence forces after Class 12.", link: "https://upsc.gov.in" },
  { type: "Route", name: "BA, BCom, BSc degree admission", lv: [12, 12], gives: "Apply on the university or college website.", link: "https://www.ugc.gov.in" },
  { type: "Exam", name: "CUET-PG", lv: [15, 16], gives: "Master's degrees at central universities.", link: "https://exams.nta.ac.in" },
  { type: "Exam", name: "GATE", lv: [15, 16], gives: "M.Tech and some government company jobs.", link: "https://gate2027.iitm.ac.in" },
  { type: "Exam", name: "CAT", lv: [15, 16], gives: "MBA at IIMs and other colleges.", link: "https://iimcat.ac.in" },
];

// Career guide: [icon, title, what it is, where it leads]
const careers = {
  "After 10th": [
    ["🔬", "Science (11th-12th)", "Physics, Chemistry, with Maths or Biology.", "Engineering, medical, pharmacy, research."],
    ["📊", "Commerce (11th-12th)", "Accounts, economics, business.", "CA, BCom, BBA, banking."],
    ["🎨", "Arts (11th-12th)", "History, politics, languages, psychology.", "Law, civil services, teaching, media, design."],
    ["⚙️", "Polytechnic Diploma", "3 years of technical study.", "Junior engineer jobs, or direct 2nd year of engineering."],
    ["🔧", "ITI", "6 months to 2 years of job skills.", "Electrician, fitter, apprenticeships."],
  ],
  "After 12th": [
    ["🏗️", "Science with Maths", "BE, BTech, BSc, BCA, NDA.", "Exams: JEE, MHT CET, NDA."],
    ["🩺", "Science with Biology", "MBBS, BDS, AYUSH, nursing, pharmacy, BSc.", "Exams: NEET, MHT CET."],
    ["💼", "Commerce", "BCom, BBA, CA, CS.", "Jobs in accounts, finance and business."],
    ["⚖️", "Arts", "BA, law, journalism, design, teaching.", "Exams: CLAT, CUET and others."],
    ["🏛️", "Any stream", "Government job exams, hotel management, skill courses.", "Choose by interest, not by pressure."],
  ],
};

// Study abroad exams
const abroadExams = [
  { name: "IELTS / TOEFL / PTE", use: "English test, asked by many universities.", link: "https://ielts.org" },
  { name: "SAT", use: "For bachelor's degrees, mainly in the USA.", link: "https://satsuite.collegeboard.org" },
  { name: "GRE", use: "For many master's and PhD courses.", link: "https://www.ets.org/gre" },
  { name: "GMAT", use: "For MBA and business courses.", link: "https://www.mba.com" },
  { name: "NEET-UG", use: "Needed by Indian students who want to study MBBS abroad.", link: "https://neet.nta.nic.in" },
];

// Study abroad scholarships
const abroadMoney = [
  { name: "National Overseas Scholarship", by: "Government of India", link: "https://nosmsje.gov.in",
    rules: ["SC, De-notified / Nomadic tribes, landless farm labourers, traditional artisans", "Master's or PhD abroad", "At least 60% marks, age under 35", "Family income up to ₹8 lakh a year"],
    docs: ["Marksheets and degree", "Caste certificate", "Income certificate", "Passport", "Offer letter, if you have one"] },
  { name: "Rajarshi Shahu Maharaj Foreign Scholarship", by: "Government of Maharashtra", link: "https://sjsa.maharashtra.gov.in/en/scheme/rajarshi-shahu-maharaj-scholarship-to-scheduled-castes-students-for-higher-education-in-abroad/",
    rules: ["Scheduled Caste students from Maharashtra", "PG or PhD at a QS top 200 university", "Age up to 35 (PG) or 40 (PhD)", "Family income under ₹8 lakh a year"],
    docs: ["Offer letter", "Caste certificate", "Domicile certificate", "Income certificate", "Marksheets"] },
  { name: "J N Tata Endowment", by: "Tata trust (this is a loan)", link: "https://jntataendowment.org",
    rules: ["Indian citizen, age up to 45", "At least 60% in degree studies", "Postgraduate, PhD or postdoc abroad", "Loan up to ₹20 lakh, must be repaid"],
    docs: ["Marksheets", "Identity proof", "Admission or application details"] },
  { name: "K C Mahindra Scholarship", by: "K. C. Mahindra Education Trust (this is a loan)", link: "https://kcmet.org/what-we-do-Scholarship-Grants.aspx",
    rules: ["Indian citizen with a first-class degree", "Postgraduate study", "Interest-free loan: up to ₹5 lakh, ₹10 lakh for the top 3"],
    docs: ["Degree and transcripts", "Admission or application proof", "Identity proof"] },
];

// Top universities (last = last date to apply, YYYY-MM-DD)
const usDocs = ["School marksheets (Class 9 to 12)", "Teacher and counsellor recommendations", "Essays and activities list", "SAT or ACT score, if required", "English test score, if asked", "Family income papers for financial aid"];
const commonApp = ["Create an account on commonapp.org", "Fill profile, family and activities", "Write your essays", "Invite teachers to send recommendations", "Pay the fee or ask for a waiver, then submit", "Submit the financial aid forms separately"];
const ucas = ["Create an account on ucas.com", "Choose up to 5 courses", "Answer the 3 personal statement questions", "Add your school's reference", "Pay £34.50 and submit"];
const ownPortal = ["Create an account on the university's application website", "Choose your course", "Upload marksheets and documents", "Pay the application fee and submit", "Watch your email for offers and next steps"];
const unis = [
  { country: "USA", name: "MIT", last: "2027-01-04", link: "https://mitadmissions.org",
    need: ["Excellent marks, especially maths and science", "SAT or ACT required, taken by 31 December 2026"],
    money: "Need-blind for Indians too. Meets full financial need. Aid forms due 15 February 2027.",
    steps: ["Apply on MIT's own portal, not Common App", ...commonApp.slice(1)] },
  { country: "USA", name: "Harvard University", last: "2027-01-01", link: "https://college.harvard.edu/admissions",
    need: ["Top marks and strong activities", "SAT or ACT required"], money: "Need-blind for international students.", steps: commonApp },
  { country: "USA", name: "Yale University", last: "2027-01-02", link: "https://admissions.yale.edu",
    need: ["Top marks and strong activities", "SAT or ACT required"], money: "Need-blind, meets full financial need.", steps: commonApp },
  { country: "USA", name: "Princeton University", last: "2027-01-01", link: "https://admission.princeton.edu",
    need: ["Top marks and strong activities", "SAT or ACT optional for 2027"], money: "Need-blind, meets full financial need.", steps: commonApp },
  { country: "USA", name: "Stanford University", last: "", link: "https://admission.stanford.edu",
    need: ["Top marks and strong activities", "SAT or ACT required"], money: "Aid for international students is limited. Read the rules before applying.", steps: commonApp },
  { country: "UK", name: "University of Oxford", last: "2026-10-15", link: "https://www.ox.ac.uk/admissions/undergraduate",
    need: ["Very high Class 12 marks", "Some courses have an admission test and interview"], money: "Few full scholarships for Indian bachelor's students.", steps: ucas },
  { country: "UK", name: "University of Cambridge", last: "2026-10-15", link: "https://www.undergraduate.study.cam.ac.uk",
    need: ["Very high Class 12 marks", "Admission test for some courses, plus interview"], money: "Check the Cambridge Trust for funding.", steps: ucas },
  { country: "UK", name: "Imperial College London", last: "2027-01-13", link: "https://www.imperial.ac.uk/study",
    need: ["Very high marks in science subjects", "English test may be needed"], money: "Limited scholarships. Check Imperial's website.", steps: ucas },
  { country: "Canada", name: "University of Toronto", last: "2027-01-15", link: "https://future.utoronto.ca",
    need: ["Strong Class 12 marks", "English proof"], money: "Lester B. Pearson full scholarship. For 2027 it closed in October 2026; it needs a school nomination.", steps: ownPortal },
  { country: "Canada", name: "University of British Columbia", last: "2027-01-15", link: "https://you.ubc.ca",
    need: ["Strong Class 12 marks", "English proof"], money: "International Scholars awards closed on 15 November 2026.", steps: ownPortal },
  { country: "Singapore", name: "National University of Singapore", last: "2027-02-17", link: "https://www.nus.edu.sg/oam",
    need: ["Very strong Class 12 results", "CBSE/ISC: no SAT. State boards: SAT needed"], money: "You are considered for some scholarships with your application. Fee S$20.", steps: ownPortal },
  { country: "Australia", name: "University of Melbourne", last: "2027-05-31", link: "https://study.unimelb.edu.au",
    need: ["Good Class 12 marks", "English proof"], money: "Indian students may get 20% off tuition. Date shown is for the July 2027 start.", steps: ownPortal },
  { country: "Switzerland", name: "ETH Zurich", last: "2027-03-31", link: "https://ethz.ch/en/studies",
    need: ["Indian Class 12 alone is usually not enough: admission to the same subject at an Indian university, plus ETH's entrance exam", "German level C1"], money: "Tuition about CHF 2,190 per semester. Living costs are high.", steps: ownPortal },
  { country: "Germany", name: "TU Munich", last: "", link: "https://www.tum.de/en/studies",
    need: ["Class 12 alone is usually not enough: check the foundation course (Studienkolleg) route", "APS certificate and language proof"], money: "Tuition €2,300 to €3,400 per semester for non-EU students from winter 2027.", steps: ownPortal },
];

// State scholarships and trusts
const stateMoney = [
  { state: "Maharashtra", name: "MahaDBT scholarships", by: "Government of Maharashtra", link: "https://mahadbt.maharashtra.gov.in",
    rules: ["Many schemes on one portal", "Rules depend on category, course and income", "Example: Rajarshi Shahu Maharaj fee scheme has a ₹8 lakh income limit"],
    docs: ["Domicile certificate", "Income certificate", "Marksheets", "Bank account details"] },
  { state: "Uttar Pradesh", name: "UP Scholarship", by: "Government of Uttar Pradesh", link: "https://scholarship.up.gov.in",
    rules: ["For students from Uttar Pradesh", "Rules depend on class, category and income"],
    docs: ["Domicile certificate", "Income certificate", "Marksheets", "Fee receipt"] },
  { state: "Karnataka", name: "SSP scholarships", by: "Government of Karnataka", link: "https://ssp.karnataka.gov.in",
    rules: ["One portal for many state schemes", "Rules and last dates differ by department"],
    docs: ["Student ID", "Income and caste certificate, if asked", "Marksheets"] },
  { state: "West Bengal", name: "Swami Vivekananda Merit-cum-Means", by: "Government of West Bengal", link: "https://svmcm.wb.gov.in",
    rules: ["West Bengal domicile", "Class 11 and above", "Usually 60% marks (differs for some courses)", "Family income up to ₹2.5 lakh a year"],
    docs: ["Marksheets", "Income certificate", "Domicile proof", "Admission receipt"] },
  { state: "Gujarat", name: "Digital Gujarat Scholarship", by: "Government of Gujarat", link: "https://www.digitalgujarat.gov.in",
    rules: ["For students from Gujarat", "Rules depend on class, category and income"],
    docs: ["Domicile certificate", "Income certificate", "Marksheets", "Bank account details"] },
  { state: "Rajasthan", name: "Rajasthan Scholarship Portal", by: "Government of Rajasthan", link: "https://sje.rajasthan.gov.in/Scholarship_Portal.aspx",
    rules: ["For students from Rajasthan", "Rules depend on class, category and income"],
    docs: ["Domicile certificate", "Income certificate", "Marksheets", "Bank account details"] },
  { state: "Bihar", name: "PMS Online Bihar", by: "Government of Bihar", link: "https://pmsonline.bih.nic.in",
    rules: ["For students from Bihar", "Rules depend on class, category and income"],
    docs: ["Domicile certificate", "Income certificate", "Marksheets", "Bank account details"] },
  { state: "Madhya Pradesh", name: "MP Scholarship Portal", by: "Government of Madhya Pradesh", link: "https://scholarshipportal.mp.gov.in",
    rules: ["For students from Madhya Pradesh", "Rules depend on class, category and income"],
    docs: ["Domicile certificate", "Income certificate", "Marksheets", "Bank account details"] },
  { state: "Telangana", name: "Telangana ePASS", by: "Government of Telangana", link: "https://telanganaepass.cgg.gov.in",
    rules: ["For students from Telangana", "Rules depend on class, category and income"],
    docs: ["Domicile certificate", "Income certificate", "Marksheets", "Bank account details"] },
  { state: "All", name: "Sitaram Jindal Foundation", by: "Trust (all India)", link: "https://www.sitaramjindalfoundation.org",
    rules: ["Class 11 to postgraduate, ITI and diploma", "Marks and income limits depend on the course"],
    docs: ["Marksheets", "Income certificate", "Bonafide certificate"] },
  { state: "All", name: "National Scholarship Portal", by: "Government of India", link: "https://scholarships.gov.in",
    rules: ["Central and some state schemes", "Each scheme has its own rules"],
    docs: ["Identity proof", "Marksheets", "Income certificate", "Bank account details"] },
];