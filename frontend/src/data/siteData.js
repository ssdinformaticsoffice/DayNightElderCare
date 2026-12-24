import { Activity, Baby, HeartHandshake, HeartPulse, Stethoscope, Syringe, UserRound } from 'lucide-react';

export const phone = '+91 9935963221';
export const phoneLink = '+919935963221';
export const secondPhone = '+91 9517020212';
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
  { name: 'Nursing care at Home', image: '/site/services/nursing-care.jpg', icon: Stethoscope, text: 'Professional home nursing care for people who need reliable healthcare support in familiar surroundings.' },
  { name: 'Elder Care at Home', image: '/site/services/patient-care.jpg', icon: HeartPulse, text: 'Compassionate and personalized care to help seniors live safely, comfortably, and independently at home.' },
  { name: 'Physiotherapy at Home', image: '/site/services/physiotherapy.png', icon: Activity, text: 'Physiotherapy support at home to help patients work toward comfortable movement and recovery.' },
  { name: 'Injection on Call', image: '/site/services/injection-administration.jpg', icon: Syringe, text: 'Convenient home visits for injection assistance, arranged around the patients care plan.' },
  { name: 'Baby Care & Mother Care at Home', image: '/site/services/baby-care.jfif', icon: Baby, text: 'Attentive baby care at home, with practical support for families and little ones.' },
  { name: 'Male & Female Caretaker at Home', image: '/site/services/doctor-on-call-visit.jpg', icon: UserRound, text: 'Trained male and female caretakers providing personalized assistance, daily care, and companionship at home.' },
  // { name: 'X-ray', image: '/site/services/x-ray.jfif', icon: Activity, text: 'At-home X-ray service coordination for convenient diagnostic support.' },
  { name: 'Medical Equipment on Rent', image: '/site/services/ECG.jpg', icon: HeartPulse, text: 'Medical equipment rental services to make quality healthcare more accessible and affordable at home.' },
  { name: 'Senior Citizen at Home', image: '/site/services/elderly-care-service.webp', icon: HeartHandshake, text: 'Companionship and everyday assistance that supports comfort and dignity for senior citizen.' },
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
