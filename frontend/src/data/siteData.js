import { Activity, Baby, HeartHandshake, HeartPulse, Stethoscope, Syringe, UserRound } from 'lucide-react';

export const phone = '+91 9935963221';
export const phoneLink = '+919935963221';
export const email = 'daynighteldercare@gmail.com';
export const address = 'Add- GF 1 , Prem Shankar complex hariharpur power house road near by Medanta hospital Lucknow';
export const navLinks = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Our Gallery', '/gallery'], ['Contact Us', '/contact'],
];
export const careHeroScenes = [
  { src: '/site/services/doctor-on-call-visit.jpg', alt: 'Doctor visit' },
  { src: '/site/services/nursing-care.jpg', alt: 'Nursing care' },
  { src: '/site/services/patient-caretaker.webp', alt: 'Caregiver supporting an older patient at home' },
];

export const services = [
  { name: 'Nursing care', image: '/site/services/nursing-care.jpg', icon: Stethoscope, text: 'Professional home nursing care for people who need reliable healthcare support in familiar surroundings.' },
  { name: 'Patient Care', image: '/site/services/patient-care.jpg', icon: HeartPulse, text: 'Personalized support for patients and families, planned around day-to-day care needs.' },
  { name: 'Physiotherapy', image: '/site/services/physiotherapy.png', icon: Activity, text: 'Physiotherapy support at home to help patients work toward comfortable movement and recovery.' },
  { name: 'Injection visit', image: '/site/services/injection-administration.jpg', icon: Syringe, text: 'Convenient home visits for injection assistance, arranged around the patients care plan.' },
  { name: 'Baby Care', image: '/site/services/baby-care.jfif', icon: Baby, text: 'Attentive baby care at home, with practical support for families and little ones.' },
  { name: 'Doctor visit', image: '/site/services/doctor-on-call-visit.jpg', icon: UserRound, text: 'Doctor home visit support for patients who need a medical consultation at home.' },
  { name: 'X-ray', image: '/site/services/x-ray.jfif', icon: Activity, text: 'At-home X-ray service coordination for convenient diagnostic support.' },
  { name: 'ECG', image: '/site/services/ECG.jpg', icon: HeartPulse, text: 'Home ECG service support to make diagnostic care more accessible.' },
  { name: 'Senior Citizen', image: '/site/services/elderly-care-service.webp', icon: HeartHandshake, text: 'Companionship and everyday assistance that supports comfort and dignity for senior citizen.' },
];

export const gallery = [
  '/site/gallery/skin-treatment.webp',
  '/site/gallery/clinical-team.webp',
  '/site/gallery/pulse-check.webp',
  '/site/gallery/surgery.webp',
  '/site/gallery/bedside-care.webp',
  '/site/gallery/doctor-portrait.webp',
  ...[1, 2, 3, 4, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 23, 24, 25]
    .map((n) => `/site/gallery/${String(n).padStart(2, '0')}.jpeg`),
];

const galleryDescriptions = [
  "Skin treatment during a patient care visit",
  "Clinical care team",
  "Caregiver checking a patient’s pulse",
  "Surgical team during a procedure",
  "Bedside support for a patient",
  "Doctor from the care team",
];

export function galleryAlt(index) {
  return galleryDescriptions[index] || "DayNight ElderCare gallery photo " + (index + 1);
}
