// All project content. Home (featured) and the Projects page both read from here.
// To add a project: put a screenshot in assets/images/projects/, import it, add one object.
// Empty fields ([] or '') are simply not shown.

import etCam from '../assets/images/projects/et-cam.jpg'
import boleWereda from '../assets/images/projects/bole-wereda-1.jpg'
import harmony from '../assets/images/projects/harmony-furniture.jpg'
import estifanos from '../assets/images/projects/st-estifanos.jpg'
import almazHotel from '../assets/images/projects/almaz-hotel.jpg'
import almazCafe from '../assets/images/projects/almaz-cafe.jpg'
import jobBoard from '../assets/images/projects/job-board-platform.jpg'
import eventTicketing from '../assets/images/projects/event-ticketing.jpg'
import taskManagement from '../assets/images/projects/task-management.jpg'
import hospital from '../assets/images/projects/hospital-management.jpg'
import library from '../assets/images/projects/library-management.jpg'
import airline from '../assets/images/projects/abyssinia-airline-booking.jpg'
import netflixClone from '../assets/images/projects/netflix-clone.jpg'

export const CATEGORIES = [
  'Websites',
  'Web Applications & Systems',
  'Other Projects',
]

const GH = 'https://github.com/TemesgenBelay21/'

export const projects = [
  // ---------- Websites ----------
  {
    id: 'et-cam',
    name: 'ET-CAM Official Website',
    category: 'Websites',
    image: etCam,
    imageAlt: 'Home page of the ET-CAM official website',
    featured: true,
    description:
      'ET-CAM is a digital marketing agency in Addis Ababa, and its website is where prospective clients get to know it. I built it to present the agency’s services, portfolio and brand identity clearly and with confidence. The design follows the ET-CAM brand from the first screen to the last, so the site feels like the agency itself: modern, focused and easy to navigate.',
    features: [
      'Overview of the agency’s services',
      'Portfolio of the agency’s work',
      'Brand-led visual identity',
    ],
    tech: ['React', 'Vite', 'CSS'],
    live: 'https://et-cam.com.et',
    repo: GH + 'ET-CAM-Official-Website',
  },
  {
    id: 'bole-wereda',
    name: 'Bole Wereda 1 Official Website',
    category: 'Websites',
    image: boleWereda,
    imageAlt: 'Home page of the Bole Wereda 1 official website',
    description:
      'The official informational website for Bole Wereda 1, part of the Addis Ababa City Administration. It gives residents a clear, bilingual place to find the wereda’s services, photos and contact details, in English and Amharic, with light and dark modes for comfortable reading.',
    features: [
      'English and Amharic language toggle',
      'Light and dark mode',
      'Overview of the citizen-facing services',
      'Photo gallery and an FAQ accordion',
      'Contact details with an embedded map',
    ],
    tech: ['React', 'Vite', 'CSS Modules', 'Lucide Icons'],
    live: 'https://bole-wereda-01-official-website-six.vercel.app/',
    repo: GH + 'Bole-Wereda-01-official-website-',
  },
  {
    id: 'harmony',
    name: 'Harmony Wood and Metal Works PLC',
    category: 'Websites',
    image: harmony,
    imageAlt: 'Harmony Wood Works logo',
    imageFit: 'contain',
    description:
      'The official website of Harmony Wood and Metal Works PLC, a woodworks company. It gives the business a professional presence online, so customers can learn about the company and its work.',
    features: [],
    tech: [],
    live: 'https://harmonywoodworksplc.com/',
    repo: '',
  },
  {
    id: 'st-estifanos',
    name: 'St. Estifanos Association Website',
    category: 'Websites',
    image: estifanos,
    imageAlt: 'Home page of the St. Estifanos Association website',
    description:
      'A multi-page website that introduces St. Estifanos Association, shows its activities and makes it easy to get in touch. It is organized into clear pages and offers a language selector, so more people can follow the association’s work.',
    features: [
      'Separate pages for About, Activities, Gallery, FAQ and Contact',
      'Language selector in the header',
      'Hero section with clear calls to action',
    ],
    tech: ['React', 'CSS Modules'],
    live: 'https://st-estifanos-association.vercel.app/',
    repo: '',
  },

  // ---------- Web Applications & Systems ----------
  {
    id: 'almaz-hotel',
    name: 'Almaz Hotel',
    category: 'Web Applications & Systems',
    image: almazHotel,
    imageAlt: 'Home page of the Almaz Hotel booking website',
    featured: true,
    description:
      'A complete booking system for Almaz Hotel in Addis Ababa. Guests explore rooms, check availability for their dates, then book and pay online, and a customer dashboard keeps their bookings and history in one place. Behind it, an admin dashboard gives hotel staff control of rooms, bookings, customers and guest reviews, with a booking calendar and reports for day-to-day management.',
    features: [
      'Availability search by dates and guests',
      'Online booking with Chapa payment',
      'Admin dashboard with booking calendar and reports',
      'Customer dashboard with booking history and cancellation',
      'Verified-guest reviews, moderated by admins',
    ],
    tech: ['PHP', 'Custom MVC', 'MySQL', 'PHPMailer', 'Chapa API', 'JavaScript'],
    live: 'https://almazhotel.et-cam.com.et',
    repo: GH + 'almaz-hotel',
  },
  {
    id: 'job-board',
    name: 'Job Board Platform',
    category: 'Web Applications & Systems',
    image: jobBoard,
    imageAlt: 'Home page of the Job Board Platform',
    featured: true,
    description:
      'A job board built around three roles. Employers post openings and move applicants through hiring stages, job seekers search with filters, apply with their CV and track their applications, and admins review listings and manage accounts and categories to keep the platform trustworthy. It runs on a custom PHP MVC architecture, written from the ground up without a framework.',
    features: [
      'Job search by keyword, category, type, location and salary',
      'Employer dashboard with hiring stages',
      'Admin review queue and category management',
      'Seeker accounts with CV upload and application history',
      'Notification inbox for every role',
    ],
    tech: ['PHP', 'Custom MVC', 'MySQL'],
    live: 'https://job-platform.et-cam.com.et',
    repo: GH + 'job-board-platform',
  },
  {
    id: 'event-ticketing',
    name: 'Event Ticketing System',
    category: 'Web Applications & Systems',
    image: eventTicketing,
    imageAlt: 'Dashboard of the Event Ticketing System',
    featured: true,
    description:
      'A complete event registration and ticketing platform. Admins create and manage events and attendees, each attendee receives a QR-code ticket, and entry is handled at the door with a camera-based scanner that checks tickets in and blocks duplicate entry. Role-based dashboards give each type of user the tools they need, and nothing more.',
    features: [
      'QR-code digital tickets',
      'Camera scanning with duplicate-entry prevention',
      'Role-based dashboards',
      'Admin event management',
      'Attendee management',
    ],
    tech: ['Laravel 8', 'Inertia.js', 'React', 'PHP'],
    live: 'https://event-ticket.et-cam.com.et/',
    repo: GH + 'Event-Ticketing-System-',
  },
  {
    id: 'almaz-cafe',
    name: 'Almaz Cafe',
    category: 'Web Applications & Systems',
    image: almazCafe,
    imageAlt: 'Home page of the Almaz Cafe website',
    description:
      'A full-stack restaurant website for Almaz, built in PHP on a custom MVC framework. Customers browse the menu, order online and reserve a table, while an admin side manages the restaurant’s day-to-day activity from the menu to orders and reservations.',
    features: [
      'Menu browsing with a cart and online ordering',
      'Table reservations',
      'Customer accounts with email verification',
      'Guest reviews',
      'Admin panels for the menu, orders, reservations and customers',
    ],
    tech: ['PHP', 'Custom MVC', 'MySQL', 'PHPMailer', 'JavaScript'],
    live: 'https://almazcafe.et-cam.com.et',
    repo: '',
  },
  {
    id: 'task-management',
    name: 'Task Management System',
    category: 'Web Applications & Systems',
    image: taskManagement,
    imageAlt: 'Dashboard of the Task Management System',
    description:
      'Task Pro is a task management system with separate admin and employee roles. Admins create, assign and track tasks across a team, and employees see and update their own work, with notifications when something changes.',
    features: [
      'Admin and employee roles with their own dashboards',
      'User management and task creation for admins',
      'Task filters for due today, overdue and no deadline',
      'Dashboard statistics for each role',
      'Notifications for employees',
    ],
    tech: ['PHP', 'MySQL'],
    live: 'https://task-management.et-cam.com.et/',
    repo: GH + 'Employee-Task-Management-System',
  },
  {
    id: 'hospital',
    name: 'Hospital Management System',
    category: 'Web Applications & Systems',
    image: hospital,
    imageAlt: 'Admin dashboard of the Hospital Management System',
    description:
      'A hospital management system for Almaz General Hospital, written in plain PHP on a custom MVC with no dependencies on a framework. Eight role-based portals cover the whole patient journey: appointments, admissions and ward beds, prescriptions and pharmacy stock, laboratory requests and results, billing and payments.',
    features: [
      'Role-based portals for admin, doctors, receptionists, nurses, patients, pharmacists, lab technicians and accountants',
      'Appointment approval, rescheduling and doctor availability',
      'Ward and bed management with admissions, discharge and vitals',
      'Prescriptions with pharmacy inventory and low-stock alerts',
      'Laboratory workflow with result uploads',
      'Invoicing and payments, with email and in-app notifications',
    ],
    tech: ['PHP', 'Custom MVC', 'MySQL', 'JavaScript', 'Chart.js', 'PHPMailer'],
    live: 'https://hospital-management.free.je/',
    repo: GH + 'vanilla-mvc-hospital-system',
  },
  {
    id: 'library',
    name: 'Library Management System',
    category: 'Web Applications & Systems',
    image: library,
    imageAlt: 'Member dashboard of the AuraLib library management system',
    description:
      'AuraLib is a library management system built as a plain PHP MVC application with a dark, modern interface and no framework. Librarians issue and return books and track fines, while members browse the catalog and follow their own loans, all protected by role-based access and careful security practices.',
    features: [
      'Issuing and returning books with automatic late fines',
      'Catalog management with cover uploads, search and filters',
      'Member dashboard with live metrics and loan history',
      'Transaction log with filtering, sorting and pagination',
      'Role-based access, CSRF protection and prepared statements',
    ],
    tech: ['PHP', 'Custom MVC', 'MySQL', 'JavaScript'],
    live: 'https://library-management.free.je/',
    repo: GH + 'Library-Management-System',
  },
  {
    id: 'airline',
    name: 'Abyssinia Airline Booking',
    category: 'Web Applications & Systems',
    image: airline,
    imageAlt: 'Home page of the Abyssinia Airline Booking system',
    description:
      'A front-end flight booking application. Visitors search for flights, add them to a cart or book directly, choose and validate a payment method, and manage their trips from a personal dashboard, including cancellations. It runs entirely in the browser and keeps its data locally.',
    features: [
      'Flight search and results with add-to-cart and book-now',
      'Login and registration forms',
      'Payment method selection and validation',
      'Dashboard with booking management and a cancellation dialog',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://airplane-ticket-booking-system-six.vercel.app/',
    repo: GH + 'airplane-ticket-booking-system',
  },

  // ---------- Other Projects ----------
  {
    id: 'netflix-clone',
    name: 'Netflix Clone',
    category: 'Other Projects',
    image: netflixClone,
    imageAlt: 'Home page of the Netflix Clone',
    description:
      'A Netflix-inspired streaming interface built to practise modern web development, responsive layout and working with an external API. It is an educational project and is not affiliated with Netflix.',
    features: [
      'Trending and popular content sections',
      'Movie and TV show browsing',
      'Search',
      'Detail view with trailers',
      'Responsive layout for desktop, tablet and mobile',
    ],
    tech: ['React', 'Vite', 'JavaScript', 'CSS'],
    live: 'https://netflix-clone-xi-taupe.vercel.app/',
    repo: GH + 'Netflix-Clone',
  },
]
