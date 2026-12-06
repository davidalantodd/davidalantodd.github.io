import saic from '../assets/logos/saic.png'
import njpc from '../assets/logos/njpc.png'
import multiverse from '../assets/logos/multiverse.png'
import emerson from '../assets/logos/emerson.jpg'
import wellesley from '../assets/logos/wellesley.jpg'
import uga from '../assets/logos/uga.jpg'
import umd from '../assets/logos/umd.jpg'

// Each stop on the river trail, newest first, since the walk goes upstream from today toward where it started.
// `bird` is the bird spotted at that bend, usually the official bird of the place David was working.
// `stats` are the quick read; `notes` are the full original bullets.

export const ROLES = [
  {
    years: '2025 – present',
    title: 'Full Stack Developer',
    org: 'SAIC',
    logo: saic,
    url: 'https://www.saic.com/',
    bird: { name: 'wood thrush', note: "D.C.'s official bird", call: 'thrush', symbol: 'songbird', viewBox: '0 0 30 22', colors: { '--body': '#a0703c', '--belly': '#f4ece0', '--head': '#b07a40', '--wing': '#8a5a2c' } },
    notes: [
      'Design and deliver full-stack features with C#/.NET, Vue, and PostgreSQL on an agile team, and support them in production.',
      'Sped up image rendering across multiple applications by building client-side caching.',
      'Cut initial page load time by lazy loading detail data until a user needs it.',
      'Write front-end tests (Jest) on a team with high coverage standards; fixed inaccurate coverage reports by documenting a Babel-to-V8 migration for all front-end apps.',
      'Built a new feature end to end, from the database schema and API layer to an easy-to-use interface.',
    ],
  },
  {
    years: '2022 – 2025',
    title: 'Software Engineering Instructor',
    org: 'Multiverse',
    logo: multiverse,
    url: 'https://www.multiverse.io',
    bird: { name: 'great blue heron', note: 'the patient teacher of the river', call: 'croak', symbol: 'heron', viewBox: '0 0 40 60', colors: {} },
    stats: [
      ['165+', 'technical workshops taught'],
      ['77', 'apprentices mentored'],
      ['23 → 95', 'apprentice NPS'],
      ['4.84/5', 'AI coaching session satisfaction'],
    ],
    notes: [
      "Rebuilt the backend curriculum in C#/.NET for the 2 of 10 apprentices whose teams used it, building API endpoints secured with encryption, basic auth, JWTs, and OAuth.",
      "Built a proof-of-concept MCP server (TypeScript, GitHub OAuth, Supabase, hosted on Cloudflare) that surfaces AI adoption tips and impact stories inside developers’ IDEs.",
      "Taught 165+ technical workshops for junior engineers on JavaScript/Node, React, OOP, REST APIs, databases, security, TDD, UI, Docker, CI/CD, and cloud.",
      "Designed a data structures and algorithms challenge series to strengthen junior engineers’ fundamentals, raising the client ROI score from 4.8 to 5.4/6.",
      "Led Multiverse's first SWE apprentice cohort with HP; all 4 were hired full-time on program completion.",
      "Helped Gannett teams adopt GitHub and Microsoft Copilot during a 6-month AI enablement secondment: 60+ sessions, 4.84/5 session satisfaction, and a 4.71/5 coaching score.",
      "Mentored 77 software engineering apprentices across 11 partner companies (Cisco, AMEX, Verizon, HP, and others) through 107+ code reviews, boosting apprentice NPS from 23 to 95.",
      "Ran 76+ progress reviews and 166+ coaching meetings with apprentices and their managers, raising manager NPS from 7 to 69.",
      "Cut project feedback and progress review time by 50% by building internal automation tools in Coda with teammates.",
      "Kept my technical and teaching skills sharp with Advent of Code and self-study projects.",
    ],
  },
  {
    years: '2024',
    title: 'Volunteer Software Engineer',
    org: "New Jersey Parents' Caucus",
    logo: njpc,
    url: 'https://newjerseyparentscaucus.org/',
    bird: { name: 'American goldfinch', note: "New Jersey's state bird", call: 'chip', symbol: 'songbird', viewBox: '0 0 30 22', colors: { '--body': '#f2d02b', '--belly': '#f7e27a', '--wing': '#222', '--cap': '#222', '--beak': '#e8a23c' } },
    notes: [
      'Contributed code and code reviews on the technical team using JavaScript/TypeScript, React, Node, MongoDB, and Vercel.',
      "Built and maintained a central hub for the New Jersey Parents' Caucus's services, including mental health evaluations, family intake, and a referral database.",
      'Built a bulk delete feature so admins can remove many resources at once, with a confirmation modal and snackbar alerts, cutting database maintenance time.',
      'Improved data quality by returning a 409 response from the auth microservice and alerting users in the UI when they try to sign up with an email that’s already registered.',
    ],
  },
  // the turtle log marks the switch from higher ed to software
  { log: true },
  {
    years: '2020 – 2022',
    title: 'Associate Director of Student Transitions',
    org: 'Emerson College',
    logo: emerson,
    url: 'https://www.emerson.edu',
    bird: { name: 'black-capped chickadee', note: "Massachusetts' state bird", call: 'chickadee', symbol: 'chickadee', viewBox: '0 0 64 56', colors: {} },
    stats: [
      ['1,300+', 'new students onboarded each year'],
      ['95.66%', 'FS101 evaluation score'],
      ['1,334', 'active users on Wisr'],
    ],
    notes: [
      'Ran onboarding for 1,300+ new undergraduate students each year, with 82% satisfaction and a 9% year-over-year gain in success metrics in 2021.',
      'Led a 25-person cross-departmental onboarding committee, bringing in subject matter experts from across campus.',
      'Wrote job descriptions and led recruiting and hiring for an onboarding team of 120+.',
      'Ran and improved a 40-session training curriculum for the onboarding team, covering DEI, teamwork, and CliftonStrengths.',
      'Expanded DEI learning and development for 70+ employees across the organization.',
      'Facilitated Faces of Emerson, a DEI workshop for 30 participants during onboarding.',
      'Taught FS101: Emersion, a 20-person, 1-credit onboarding class, with a 95.66% evaluation score.',
      'Used Canvas LMS to run student onboarding: 723 completions and a 72% pass rate.',
      'Launched Wisr with IT in 2020, a virtual onboarding platform with 1,334 active users.',
    ],
  },
  {
    years: '2017 – 2020',
    title: 'Advisor for New Student Programs',
    org: 'Wellesley College',
    logo: wellesley,
    url: 'https://www.wellesley.edu',
    bird: { name: 'wood duck', note: 'a common sight on New England ponds', call: 'quack', symbol: 'duck', viewBox: '0 0 34 20', wide: true, colors: { '--body': '#9a7a62', '--wing': '#4a5a8a', '--head': '#2f7a54', '--crest': '#2f7a54', '--ring': '#fff', '--beak': '#d0623c' } },
    stats: [
      ['700+', 'new students onboarded'],
      ['83%', 'satisfaction in 2019'],
      ['70+', 'onboarding team hired'],
    ],
    notes: [
      'Designed and ran onboarding programs for 700+ new undergraduate students, with 83% satisfaction in 2019.',
      'Served on a 6-person cross-departmental committee that aligned recruiting and training processes for 200+ student staff.',
      'Wrote job descriptions and led sourcing, recruiting, and hiring for an onboarding team of 70+.',
      'Led a committee on new student onboarding, bringing in subject matter experts and campus partners.',
      'Managed technology and social media platforms with campus partners, including Workday, Guidebook, Drupal, Nelnet, Mailchimp, Instagram, Handshake, and Wellesley-specific apps.',
      'Evaluated and benchmarked programs to keep them aligned with the college’s goals.',
    ],
  },
  {
    years: '2015 – 2017',
    title: 'Assistant Director of Visitor Experience',
    org: 'Emerson College',
    logo: emerson,
    url: 'https://www.emerson.edu',
    bird: { name: 'mallard', note: "Boston's Make Way for Ducklings bird", call: 'quack', symbol: 'duck', viewBox: '0 0 34 20', wide: true, colors: { '--body': '#b8b0a2', '--wing': '#6a7a9a', '--head': '#2f6e3e', '--ring': '#fff', '--beak': '#e8c33c' } },
    stats: [
      ['17,000+', 'prospective students and families'],
      ['45+', 'recruitment team led'],
    ],
    notes: [
      'Ran the full hiring process for a recruitment team of 45+, tracking results against set metrics.',
      'Designed and evaluated the recruitment team’s training curriculum with campus partners.',
      'Ran program assessments and tracked data to keep programs aligned with the college’s goals.',
      'Built the recruitment and marketing strategy for 17,000+ prospective students and families, including campus tours, information sessions, and class visits.',
      'Managed logistics for large-scale student recruitment events.',
      "Co-led eQual, Emerson's LGBTQ+ staff ERG, and served on the Enrollment Management Diversity Committee.",
    ],
  },
  {
    years: '2015',
    title: 'College Student Affairs Administration, M.Ed.',
    org: 'The University of Georgia',
    logo: uga,
    url: 'https://www.uga.edu',
    bird: { name: 'brown thrasher', note: "Georgia's state bird", call: 'trill', symbol: 'songbird', viewBox: '0 0 30 22', colors: { '--body': '#a5542b', '--belly': '#f0e0c0', '--head': '#a5542b', '--wing': '#8a4422', '--tail': '#8a4422' } },
    notes: [
      'Earned an M.Ed. in College Student Affairs Administration while working as a graduate assistant in the UGA LGBT Pride Center.',
      'Durable/soft skills: staff development, student counseling, training & development, team building, higher education, student development, diversity & inclusion, orientation programs, and student affairs.',
    ],
  },
  {
    years: '2013',
    title: 'Computer Science (B.S.) and Theatre (B.A.)',
    org: 'The University of Maryland',
    logo: umd,
    url: 'https://www.umd.edu',
    bird: { name: 'Baltimore oriole', note: "Maryland's state bird", call: 'thrush', symbol: 'songbird', viewBox: '0 0 30 22', colors: { '--body': '#f08a24', '--belly': '#f6a24a', '--head': '#1f1f1f', '--wing': '#1f1f1f', '--tail': '#1f1f1f' } },
    notes: [
      'Earned dual degrees in Computer Science (B.S.) and Theatre (B.A.).',
      'Technical skills: Object-Oriented Programming, Java, C, Ruby, OCaml, Matlab, Data Structures, and Algorithms.',
      'Coursework: Object Oriented Programming I & II, Low-Level Programming Concepts, Discrete Structures, Organization of Programming Languages, Computer Organization, Algorithms, Advanced Data Structures, Human-Computer Interaction, Computer Systems Architecture, Image Processing (Computer Vision), Programming Language Technologies and Paradigms, Cryptology, Computer and Network Security.',
    ],
  },
]

// the tech life list: `often` marks the tools David uses regularly
export const LIFE_LIST = [
  ['Vue.js', true],
  ['C#', true],
  ['.NET', true],
  ['PostgreSQL', true],
  ['AWS', true],
  ['Docker', true],
  ['JavaScript', true],
  ['Node.js', true],
  ['HTML5', true],
  ['CSS3', true],
  ['Bootstrap', true],
  ['Git', true],
  ['Jest', true],
  ['TypeScript'],
  ['React'],
  ['Angular'],
  ['Express'],
  ['Java'],
  ['Spring'],
  ['Python'],
  ['Ruby'],
  ['Go'],
  ['C'],
  ['OCaml'],
  ['MySQL'],
  ['Postman'],
  ['MATLAB'],
]
