export const links = {
  email: 'sakshibhuyar477@gmail.com',
  phone: '+91 7020912467',
  linkedin: 'https://linkedin.com/in/sakshi-bhuyar08',
  github: 'https://github.com/sakshi-bhuyar08',
}

export const projects = [
  {
    title: 'RuralCare',
    site: 'ruralcare.app',
    shot: 'rural',
    desc: 'An AI-based healthcare navigation and referral system for rural communities. My MCA final-year project.',
    tags: ['Spring Boot', 'Microservices', 'JWT', 'React.js', 'Docker', 'Gemini API'],
    points: [
      'Four services behind an API Gateway, each with its own MySQL database, run with Docker Compose.',
      'Role-based access for patients, health workers and admins using Spring Security and JWT.',
      'Gemini-powered facility recommendations with a keyword fallback if the AI service is down.',
    ],
    url: 'https://github.com/sakshi-bhuyar08/Rural-Healthcare-Navigation-Referral-System',
  },
  {
    title: 'EV Charging Slot Booking Portal',
    site: 'chargespot.app',
    shot: 'ev',
    desc: 'A full-stack app to find EV stations, check live slot availability and book or cancel slots.',
    tags: ['Spring Boot', 'Hibernate', 'JPA', 'MySQL', 'REST APIs'],
    points: [
      'REST APIs for users, stations, slots, bookings, payments and reports, tested with Postman.',
      'Payments by UPI, card, net banking or wallet, plus booking history.',
      'Admin dashboard for station, user and revenue reports.',
    ],
    url: 'https://github.com/sakshi-bhuyar08/ev-charging-slot-booking-portal',
  },
]

export const skills = [
  { title: 'Backend', text: 'Core Java, Java 17, OOP, Spring Boot, Spring Security, JWT, REST APIs, microservices, API Gateway.' },
  { title: 'Frontend', text: 'React.js, JavaScript (ES6), HTML5, CSS3, Tailwind CSS, performance optimization.' },
  { title: 'Data and testing', text: 'MySQL, PostgreSQL, JDBC, Hibernate/JPA, JUnit 5, Mockito, Postman, Swagger.' },
  { title: 'Tools and AI', text: 'Docker, Docker Compose, Git, Maven, Google Gemini API, Claude, GitHub Copilot.' },
]

export const journey = [
  {
    title: 'Frontend Developer Intern',
    sub: 'WebCultivate Software Solutions · Feb 2025 – Present',
    items: [
      'Built responsive interfaces with React.js and Tailwind CSS.',
      'Created reusable components and improved site performance.',
      'Connected frontends to REST APIs on client projects.',
    ],
  },
  {
    title: 'Education',
    sub: 'Amravati, Maharashtra',
    items: [
      'MCA, P.R. Pote Patil College of Engineering and Management (2025 – Present)',
      'B.Sc. Computer Science, Vidyabharti Mahavidyalaya (July 2024)',
    ],
  },
  {
    title: 'Certifications',
    sub: 'Courses and events',
    items: [
      'Java Full Stack Developer, Kiran Academy, Pune (2024)',
      'Job Ready Virtual Internship, EduSkills (Oct – Dec 2025)',
      'Talent Battle, TECHELONS’26 (2026)',
    ],
  },
]
