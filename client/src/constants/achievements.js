import DCPCImage from '../assets/achievements/DCPC.JPEG';
import IbriMarathonImage from '../assets/achievements/Ibri_Marathon.jpg';
import LNGProgramImage from '../assets/achievements/LNG_Program.JPG';
import MCBSImage from '../assets/achievements/MCBC.jpg';
import DeanImage from '../assets/achievements/Dean.JPEG';
import TrustworthyAwardPDF from '../assets/certificates/certificate_Trustworthy.pdf';
import AquaAwardPDF from '../assets/certificates/certificate_Aqua_Sink_Pro.pdf';

export const publication = {
  year: '2025',
  authorsBefore: 'S. Al Hudar, ',
  author: 'T. Al-Aidarus',
  authorsAfter: ', Y. Al-Wahaibi, W. Al Hoqani, A. Al Salmi',
  title: 'Trustworthy Artificial Intelligence-Driven Clustering Approach for Formative Feedback and Evaluation of Student Code in Computer Science Programming Commands',
  venue: 'IEEE International Conference on Computation, Big Data and Engineering (ICCBE 2025), pp. 956–961. Indexed in Scopus.',
  award: 'Best Conference Paper.',
  href: TrustworthyAwardPDF,
  linkLabel: 'Award certificate (PDF)',
};

export const awards = [
  { year: '2026', win: '2nd Place', title: '2nd Place, SOHAR Port & Freezone Hackathon (Rubban)', detail: 'Nasaq, an AI-powered port operations platform, selected from 900+ submitted ideas', href: null, linkLabel: '' },
  { year: '2025', win: 'Winner', title: 'Winner, Omantel AI Hackathon', detail: 'Wasl-AI, a WhatsApp assistant, under the Rising Omani Startups Program', href: null, linkLabel: '' },
  { year: '2025', win: 'Best Applicable Project', title: 'Best Applicable Project, Mulhim Hackathon', detail: 'Mdawi, a smart health app for medication adherence and caregiver coordination', href: null, linkLabel: '' },
  { year: '2025', win: 'Best Conference Paper', title: 'Best Conference Paper, IEEE ICCBE', detail: 'AI-driven clustering for student code evaluation', href: TrustworthyAwardPDF, linkLabel: 'Certificate (PDF)' },
  { year: '2025', win: '2nd Place', title: '2nd Place, GCET PyHack', detail: 'Intercollegiate programming competition, 18+ teams', href: null, linkLabel: '' },
  { year: '2024', win: 'Top 3 of 49+ teams', title: 'Top 3 of 49+ teams, DCPC', detail: 'Dhofar Competitive Programming Competition', href: DCPCImage, linkLabel: 'Photo' },
  { year: '2024', win: 'Best Research Paper', title: 'Best Research Paper, ICITEB', detail: 'Aqua Sink Pro, an IoT water heater controller', href: AquaAwardPDF, linkLabel: 'Certificate (PDF)' },
];

export const earlierRecognition = [
  { year: '2024', title: 'Programming Club Competition 2: top 2, solo', detail: 'UTAS Programming Club', href: null, linkLabel: '' },
  { year: '2024', title: 'Ibri Marathon: top 4', detail: 'Programming competition at UTAS Ibri, team of two', href: IbriMarathonImage, linkLabel: 'Photo' },
  { year: '2024', title: 'Dean\'s List', detail: 'UTAS, 2022 to 2024', href: DeanImage, linkLabel: 'Photo' },
  { year: '2023', title: 'MCBS Coding Competition: top 4', detail: 'Modern College of Business and Science', href: MCBSImage, linkLabel: 'Photo' },
  { year: '2023', title: 'LNG Program: top 2', detail: 'Follow-the-line robot, team of six', href: LNGProgramImage, linkLabel: 'Photo' },
  { year: '2022', title: 'OCPC: top 8 of 45+ teams', detail: 'Oman Collegiate Programming Contest, Sultan Qaboos University', href: null, linkLabel: '' },
  { year: '2022', title: 'GPC: top 11 of 35+ teams', detail: 'Gulf Programming Contest, Sultan Qaboos University', href: null, linkLabel: '' },
];

export const certifications = [
  { year: '2025', title: 'IEEE Member', detail: 'Since November 2025', href: null, linkLabel: '' },
  { year: '2025', title: 'Introduction to Big Data Analysis Using Power BI & AI', detail: 'TAQANA SPC', href: null, linkLabel: '' },
  { year: '2023', title: 'AI & Machine Learning Specialization', detail: 'DeepLearning.AI', href: null, linkLabel: '' },
  { year: '2023', title: 'Full-Stack Web Development with React & Node.js', detail: 'Meta', href: null, linkLabel: '' },
  { year: '2023', title: 'Python for Everybody', detail: 'University of Michigan', href: null, linkLabel: '' },
  { year: '2022', title: 'Cisco Certified Network Associate (CCNA)', detail: 'Cisco', href: null, linkLabel: '' },
  { year: '2022', title: 'Flutter & Dart Mobile Development', detail: 'Udemy', href: null, linkLabel: '' },
];
