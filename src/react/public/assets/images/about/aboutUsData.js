import WhoWeAreImg1 from '@/public/assets/images/about/About_Us_2.png';
import WhoWeAreImg2 from '@/public/assets/images/about/About_Us_3.png';
import { BsPostcard } from 'react-icons/bs';
import { RiUserStarLine } from 'react-icons/ri';

export const aboutUsData = {
  aboutId: 101,
  aboutTitle: 'About.',
  aboutImage: [WhoWeAreImg1, WhoWeAreImg2],
  aboutDescription:
    'Alpine Pro Health is a Medical coding company which deals with US Healthcare industry (Medical Coding & RCM) by providing Quality services with our clients within the turnaround time time.',
  keyPoints: [
    {
      icon: BsPostcard,
      title: 'Overseas Projects',
      description: 'An innovation-focused partnership fostering collaboration and progress.',
    },
    {
      icon: RiUserStarLine,
      title: 'Client Satisfaction',
      description: '100% Satisfaction rate across 150+ completed projects.',
    },
  ],
  ourMission: [
    {
      aboutId: 102,
      aboutTitle: 'Our Mission',
      aboutDescription:
        'AlpineProHealth is committed to transforming healthcare by delivering superior medical coding solutions. We simplify documentation, support providers in reaching their financial goals, and ensure that patient care remains uncompromised',
    },
    {
      aboutId: 103,
      aboutTitle: 'Our Vision',
      aboutDescription:
        'We aim to reduce administrative burdens for healthcare providers, enabling them to concentrate on delivering high-quality care. By pioneering innovative medical coding solutions and services, we strive to set new industry standards',
    },
  ],
};
