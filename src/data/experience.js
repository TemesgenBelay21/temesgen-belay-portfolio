// Experience entries. `group` decides which block of the Experience page an entry sits in.
import pic4 from '../assets/images/profile/profile_pic_4.jpg'

export const experienceIntro =
  'Beyond personal projects, I have applied my skills in real settings: building official websites for organizations and completing a development internship where I built a full-stack application. Each experience sharpened how I plan my work, communicate with the people involved and deliver results that others rely on, from the first requirement to the final release.'

export const experience = [
  {
    id: 'et-cam',
    group: 'Leadership',
    org: 'ET-CAM',
    role: 'Co-founder and Leader',
    period: '2023 – Present',
    type: 'Business leadership',
    photo: pic4,
    photoAlt: 'Temesgen Belay in a suit and burgundy tie',
    text: 'I co-founded ET-CAM, a digital marketing agency in Addis Ababa offering social media, branding, web development and content production, and I lead it today. The work sits where technology meets business: helping organizations present themselves online and reach their customers. It has built my skills in planning, client communication and taking responsibility beyond the code.',
    link: { label: 'Visit et-cam.com.et', href: 'https://et-cam.com.et' },
  },
  {
    id: 'association',
    group: 'Leadership',
    org: 'St. Estifanos Association',
    role: 'Leader',
    period: '2024 – Present',
    type: 'Organizational leadership',
    text: 'I lead the association, with responsibility for planning, coordination and organizational development. The role is non-technical, and it has strengthened how I communicate, document decisions and work toward shared goals. I also developed the association’s website, which is listed under Projects.',
    link: { label: 'See the website', to: '/projects' },
  },
  {
    id: 'bole-wereda',
    group: 'Professional work',
    org: 'Bole Wereda 1',
    role: 'Website Developer',
    period: '2026',
    type: 'Website development',
    summary:
      'Developed the bilingual official website for Bole Wereda 1, presenting its services and contact details to residents.',
    text: 'I developed the official website for Bole Wereda 1, part of the Addis Ababa City Administration. It is a bilingual site in English and Amharic with light and dark modes, built to present the wereda’s services, contact information and frequently asked questions to residents.',
    tech: ['React', 'Vite', 'CSS Modules'],
    link: { label: 'View the project', to: '/projects' },
  },
  {
    id: 'harmony',
    group: 'Professional work',
    org: 'Harmony Wood and Metal Works PLC',
    role: 'Website Developer',
    period: '2025',
    type: 'Website development',
    summary:
      'Developed the official website for a woodworks company, giving the business a professional presence online.',
    text: 'I developed the official website for Harmony Wood and Metal Works PLC, a woodworks company, giving the business a professional presence online at harmonywoodworksplc.com.',
    link: { label: 'Visit harmonywoodworksplc.com', href: 'https://harmonywoodworksplc.com/' },
  },
  {
    id: 'codealpha',
    group: 'Professional work',
    org: 'CodeAlpha',
    role: 'Frontend Developer',
    period: 'June 30 – July 18, 2025',
    type: 'Internship',
    summary:
      'Built a full-stack Todo List application with Angular and Spring Boot during a three-week internship.',
    text: 'A three-week internship, working Monday to Friday, eight hours a day. I built a Todo List management application with Angular on the frontend and Java Spring Boot on the backend, using PostgreSQL for data, JWT authentication, Maven for builds and Postman to test the API.',
    tech: ['Angular', 'Spring Boot', 'PostgreSQL', 'Maven', 'Postman'],
  },
]
