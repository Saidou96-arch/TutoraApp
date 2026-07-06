import image1 from '../../assets/onbording1.png';
import image2 from '../../assets/onbording2.png';
import image3 from '../../assets/onbording3.png';
import teacher1 from '../../assets/teacher1.jpg';
import teacher2 from '../../assets/teacher2.png';
import teacher3 from '../../assets/teacher3.jpg';

export const onboardingData = [
  {
    id: 1,
    title: "Engager et Inspirer",
    description: "Utilisez des méthodes d'enseignement interactives, des plans d'apprentissage personnalisés et innovants pour créer des expériences de tutorat engageantes.",
    image: image1,
  },
  {
    id: 2,
    title: "Suivre Votre Succès",
    description: "Surveillez vos progrès, recevez des commentaires des étudiants et améliorez continuellement vos compétences de tutorat pour atteindre des résultats exceptionnels.",
    image: image2,
  },
  {
    id: 3,
    title: "Rejoindre la Communauté",
    description: "Faites partie d'une communauté vibrante de tuteurs passionnés, partagez des connaissances et collaborez avec des éducateurs partageant les mêmes idées.",
    image: image3,
  },
];

export const menuItems = [
  { name: 'Embaucher Tuteur', icon: 'user-plus', screen: 'tutors' },
  { name: 'Mes cours', icon: 'book-open', screen: 'courses' },
  { name: 'Classe', icon: 'clipboard', screen: 'classroom' },
  { name: 'Videos', icon: 'play', screen: 'videos' },
  { name: 'Librairie', icon: 'book', screen: 'library' },
  { name: 'Chat', icon: 'message-square', screen: 'Chat' },
];

export const course = [
  { label: 'Mathematics', value: 'mathematics' },
  { label: 'Science', value: 'science' },
  { label: 'English Language', value: 'english-language' },
  { label: 'History', value: 'history' },
  { label: 'Geography', value: 'geography' },
  { label: 'Computer Science', value: 'computer-science' },
  { label: 'Art & Design', value: 'art-design' },
  { label: 'Physical Education', value: 'physical-education' },
];

export const sessions = [
  { name: 'Mr Ousmane', subject: 'Algebra, Mathematics', date: '30 nov 2025', time: '1.00 - 2.00 pm', img: teacher1 },
  { name: 'Mlle Rollande', subject: 'Grammar, English', date: '28 nov 2025', time: '1.00 - 2.00 pm', img: teacher2 },
];

export const popularCourses = [
  { title: 'UI/UX (Beginner)', duration: '90 Days Class', rating: 4.5, mentors: true },
  { title: 'Web Development (Intermediate)', duration: '60 Days Class', rating: 4.7, mentors: false },
  { title: 'Graphic Designing (Advanced)', duration: '120 Days Class', rating: 4.9, mentors: true },
];

export const teachers = [
  { id: 1, name: 'Dr John Smith', subject: 'Mathematics', age: 27, rating: 4.6, price: 75000, location: 'Paris, France - 605110', img: teacher3 },
  { id: 2, name: 'Mlle CISSE', subject: 'French', age: 23, rating: 3.6, price: 255000, location: 'Ouagadougou, Burkina-Faso - 17875', img: teacher2 },
  { id: 3, name: 'Mr JACQUES', subject: 'Informatique', age: 30, rating: 4.3, price: 34800, location: 'Dackar, Senegal - 87653', img: teacher1 },
];

export const tutors = [
  {
    id: 2,
    name: 'Mlle Rollande',
    image: teacher2,
    rating: 3.6,
    price: 750,
    subject: 'Français',
    age: 35,
    location: 'Ouagadougou, Burkina-Faso - 178175',
    bio: "Salut! Je suis Mlle Rollande, une éducatrice dévouée et passionnée, axée sur l'aide aux étudiants pour exceller dans leur parcours académique. Avec plusieurs années d'expérience en enseignement, je crois en la création d'un environnement d'apprentissage favorable et engageant pour encourager la croissance et le développement des étudiants.",
    qualifications: [
      "Bachelor en Chimie de l'Université virtuelle",
      "Master en Chimie Organique de l'Université de Franck Fort",
      "Certified Teacher by the State Board of Education"
    ],
    expertise: "Français, Science",
    comments: [{ user: 'Leila', text: 'Good mentor and also nice person...' }]
  },
  {
    id: 3,
    name: 'Mr JACQUES',
    image: teacher1,
    rating: 3.6,
    price: 750,
    subject: 'Informatique',
    age: 35,
    location: 'Dackar, Sénegal - 605110',
    bio: "Salut! Je suis Mr. JACQUES, un éducateur dévoué et passionné, axé sur l'aide aux étudiants pour exceller dans leur parcours académique. Avec plusieurs années d'expérience en enseignement, je crois en la création d'un environnement d'apprentissage favorable et engageant pour encourager la croissance et le développement des étudiants.",
    qualifications: [
      "Bachelor en Informatique de l'Université virtuelle",
      "Master en Blockchain de l'Université ISGI",
      "Certifié Développeur par OpenClassrooms"
    ],
    expertise: "Mathematics (Algebra, Geometry, programming)",
    comments: [{ user: 'Noura', text: 'Good mentor and also nice person...' }]
  },
  {
    id: 1,
    name: 'Dr John Smith',
    image: teacher3,
    rating: 3.6,
    price: 750,
    subject: 'Mathematics',
    age: 35,
    location: 'Paris, France - 605110',
    bio: "Salut! Je suis Dr John Smith, un éducateur dévoué et passionné, axé sur l'aide aux étudiants pour exceller dans leur parcours académique. Avec plusieurs années d'expérience en enseignement, je crois en la création d'un environnement d'apprentissage favorable et engageant pour encourager la croissance et le développement des étudiants.",
    qualifications: [
      "Bachelor's Degree in Mathematics from XYZ University",
      "Master's Degree in Education from ABC University",
      "Certified Teacher by the State Board of Education"
    ],
    expertise: "Mathematics (Algebra, Geometry, Calculus)",
    comments: [{ user: 'Priya', text: 'Good mentor and also nice person...' }]
  },
]

export const conversations = [
    { id: 'c1', name: 'Mlle Rollande', lastMessage: 'Oui, la leçon de demain est à 10h.', time: '10:30 AM', unread: 2, image: teacher2 }, // Image simulée
    { id: 'c2', name: 'Mr JACQUES', lastMessage: 'J’ai envoyé l’exercice corrigé.', time: 'Hier', unread: 0, image: teacher1 }, 
    { id: 'c3', name: 'Dr John Smith', lastMessage: 'Merci pour votre aide!', time: 'Lun', unread: 0, image: teacher3 },
];

export const currentUser = {
    name: 'Script Code',
    role: 'Student', 
    email: 'john.doe@email.com',
    location: 'Paris, France',
    image: teacher1,
};


export const callHistory = [
    { id: 'a1', name: 'Mr JACQUES', type: 'outgoing', time: '10:00 AM', date: 'Aujourd’hui', image: teacher1 },
    { id: 'a2', name: 'Mlle Rollande', type: 'missed', time: 'Hier', date: '25 Nov', image: teacher2 },
    { id: 'a3', name: 'Mr Paul', type: 'incoming', time: '14:30 PM', date: '24 Nov', image: teacher3 },
];