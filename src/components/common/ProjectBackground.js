import React from 'react';
import '../../assets/css/Marquee.css';
import { useTranslation } from 'react-i18next';

const ProjectBackground = () => {
  const list1 = [
    "Student Management System",
    "E-Library Management System",
    "Pagoda Management System",
    "E-Portfolio Website",
    "Likaworknote",
    "NGConvertor",
    "NGAlert",
  ];

  const list2 = [
    "Student Management System",
    "E-Library Management System",
    "Pagoda Management System",
    "E-Portfolio Website",
    "Likaworknote",
    "NGConvertor",
    "NGAlert",
  ];

  // Helper component to prevent repeating markup
  const RenderList = ({ items }) => (
    <ul className="df-c">
      {items.map((item, index) => (
        <li key={index} className="df-c">
          <blockquote>
            <p>{item}</p>
          </blockquote>
        </li>
      ))}
    </ul>
  );
  const { t } = useTranslation();
  return (
    <div className="rn-con">
      <div className="rncn-h">
        <div className="rncn-hbox">
          <h2>{t('homePage.projects.title')}</h2>
          <p>{t('homePage.projects.desc')}</p>
        </div>
      </div>
      {/* Track 1: First set of projects */}
      <div className="rncon-track">
        <div className="rncon-cn">
          <RenderList items={list1} />
          {/* Duplicated for seamless loop */}
          <RenderList items={list1} />
        </div>
      </div>

      {/* Track 2: Second set of projects */}
      <div className="rncon-track">
        <div className="rncon-cn">
          <RenderList items={list2} />
          {/* Duplicated for seamless loop */}
          <RenderList items={list2} />
        </div>
      </div>
    </div>
  );
};

export default ProjectBackground;