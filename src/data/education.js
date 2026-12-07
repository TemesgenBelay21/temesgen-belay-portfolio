import aastuLogo from '../assets/images/general/aastu.jpg'
import alxLogo from '../assets/images/general/alx_logo.jpg'
import udacityLogo from '../assets/images/general/udacity_logo.png'
import alxFoundations from '../assets/images/certificates/alx-professional-foundations.jpg'
import alxCyber from '../assets/images/certificates/alx-cyber-security.jpg'
import udacityAndroid from '../assets/images/certificates/udacity-android-development.jpg'

export const educationIntro = {
  title: 'Learning that shows up in the work',
  text: 'My formal training in Software Engineering at Addis Ababa Science and Technology University gives me the foundations, and professional programs add to them. Together they keep my skills broad and current.',
}

// Each row: round logo + name on the left, paragraph on the right.
// `short` is used on Home, `full` on the Education page.
export const learning = [
  {
    id: 'aastu',
    name: 'AASTU',
    sub: 'Software Engineering',
    logo: aastuLogo,
    logoAlt: 'AASTU logo',
    short:
      'Addis Ababa Science and Technology University is a public university in Addis Ababa focused on science, technology and engineering education. I study Software Engineering there and am currently in my fourth year. The program builds the foundations behind my work: programming, software engineering practice and the computing principles underneath them.',
    full:
      'Addis Ababa Science and Technology University is a public university in Addis Ababa focused on science, technology and engineering education. I study Software Engineering there and am currently in my fourth year. The program builds the foundations behind my work: programming, software engineering practice and the computing principles underneath them. I apply that knowledge directly in the projects and systems I build.',
  },
  {
    id: 'alx',
    name: 'ALX',
    sub: 'Professional programmes',
    logo: alxLogo,
    logoAlt: 'ALX logo',
    short:
      'ALX is a pan-African tech training and career-acceleration organization whose mission is to bridge the digital divide and help young Africans build sustainable tech careers. I learn through its programmes, which combine practical projects, peer collaboration and a strong focus on professional skills such as leadership, communication and critical thinking.',
    full:
      'ALX is a pan-African tech training and career-acceleration organization whose mission is to bridge the digital divide and help young Africans build sustainable tech careers. I learn through its programmes, which combine practical projects, peer collaboration and a strong focus on professional skills such as leadership, communication and critical thinking. Learning there has shaped how I plan my work, communicate with others and take ownership of results.',
  },
  {
    id: 'udacity',
    name: 'Udacity',
    sub: '5 Million Coders',
    logo: udacityLogo,
    logoAlt: 'Udacity logo',
    short:
      'The 5 Million Ethiopian Coders initiative is a national program, launched in July 2024 as a joint effort of Ethiopia and the UAE, to give millions of young Ethiopians digital skills through online training delivered by Udacity. I took part and completed its Android development course, which took my learning into mobile apps beyond the university curriculum.',
    full:
      'The 5 Million Ethiopian Coders initiative is a national program, launched in July 2024 as a joint effort of Ethiopia and the UAE, to give millions of young Ethiopians digital skills through online training delivered by Udacity. Its courses cover programming, Android development, data science and AI. I took part and completed its Android development course, which took my learning into mobile apps beyond the university curriculum.',
  },
]

export const certificates = [
  { id: 'alx-foundations', title: 'ALX Professional Foundations', issuer: 'ALX', image: alxFoundations },
  { id: 'alx-cyber', title: 'ALX Cyber Security', issuer: 'ALX', image: alxCyber },
  { id: 'udacity-android', title: 'Android Developer Fundamentals', issuer: 'Udacity, 5 Million Coders', image: udacityAndroid },
]
