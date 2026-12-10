import { Activity, Baby, HeartHandshake, HeartPulse, Stethoscope, Syringe, UserRound } from 'lucide-react';

export const phone = '+91 9935963221';
export const phoneLink = '+919935963221';
export const email = 'daynighteldercare@gmail.com';
export const address = 'Gate no 6, Abhi medical store, nearby medanta hospital, lucknow';
export const navLinks = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Gallery', '/gallery'], ['Contact Us', '/contact'],
];
export const careHeroScenes = [
  { src: 'https://images.unsplash.com/photo-1758691462477-976f771224d8?fit=crop&w=1600&q=85&fm=png', alt: 'Doctor talking with an older patient at home' },
  { src: 'https://images.unsplash.com/photo-1765896387387-0538bc9f997e?fit=crop&w=1600&q=85&fm=png', alt: 'Nurse smiling with an older patient in a care room' },
  { src: '/site/services/patient-caretaker.webp', alt: 'Caregiver supporting an older patient at home' },
];

export const services = [
  { name: 'Nursing care', image: '/site/services/nursing-care.jpg', icon: Stethoscope, text: 'Professional home nursing care for people who need reliable healthcare support in familiar surroundings.' },
  { name: 'Patient Care', image: '/site/services/patient-care.jpg', icon: HeartPulse, text: 'Personalized support for patients and families, planned around day-to-day care needs.' },
  { name: 'Physiotherapy', image: '/site/services/physiotherapy.png', icon: Activity, text: 'Physiotherapy support at home to help patients work toward comfortable movement and recovery.' },
  { name: 'Injection visit', image: '/site/services/injection-administration.jpg', icon: Syringe, text: 'Convenient home visits for injection assistance, arranged around the patient’s care plan.' },
  { name: 'Baby Care', image: '/site/services/baby-care.jfif', icon: Baby, text: 'Attentive baby care at home, with practical support for families and little ones.' },
  { name: 'Elder Care', image: '/site/services/elderly-care-service.webp', icon: HeartHandshake, text: 'Companionship and everyday assistance that supports comfort and dignity for older adults.' },
  { name: 'Doctor visit', image: '/site/services/doctor-on-call-visit.jpg', icon: UserRound, text: 'Doctor home visit support for patients who need a medical consultation at home.' },
  { name: 'X-ray', image: '/site/services/x-ray.jfif', icon: Activity, text: 'At-home X-ray service coordination for convenient diagnostic support.' },
  { name: 'ECG', image: '/site/services/nursing-care.jpg', icon: HeartPulse, text: 'Home ECG service support to make diagnostic care more accessible.' },
];

export const gallery = [1, 2, 3, 4, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 23, 24, 25]
  .map((n) => `/site/gallery/${String(n).padStart(2, '0')}.jpeg`)
  .concat(Array.from({ length: 6 }, (_, i) => `/site/widget/gallery-${i + 1}.jpg`));
