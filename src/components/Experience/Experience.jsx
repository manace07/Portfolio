import React from "react";

import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../utils";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      {/* <h2 className={styles.title}>Experience</h2> */}
      <div className={styles.content}>
        <div className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <div key={id} className={styles.skill}>
                <div className={styles.skillImageContainer}>
                  <img src={getImageUrl(skill.imageSrc)} alt={skill.title} />
                </div>
                <p>{skill.title}</p>
              </div>
            );
          })}
        </div>
        {history.length > 0 && (
        <ul className={styles.history}>
          {history.map((historyItem, id) => {
            return (
              <li key={id} className={styles.historyItem}>
                <div className={styles.historyItemDetails}>
                  <h3>{`${historyItem.role}, ${historyItem.organisation}`}</h3>
                  <p>{[historyItem.startDate, historyItem.endDate].filter(Boolean).join(" - ")}</p>
                  <ul>
                    {historyItem.experiences.map((experience, id) => {
                      return <li key={id}>{experience}</li>;
                    })}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
        )}
      </div>
      <div className={styles.more}>
        <h3>Other skills</h3>
        <p>Databases: IBM i (AS/400)</p>
        <p>Tools: Bricks Builder, Slider Revolution</p>
        <p>Application support: ASP coordination, program enhancements, debugging, deployment, troubleshooting, collaboration</p>
        <p>IT and hardware: PC installation and troubleshooting, basic equipment repairs, technical analysis</p>
        <h3>Education</h3>
        <p>BS in Information Technology with Specialization in Web and Mobile Application, Far Eastern University - Institute of Technology (2020 - 2024)</p>
        <h3>Certifications</h3>
        <p>SAP Certified Application Associate - SAP S/4HANA 1909 (2022)</p>
        <p>IT Specialist - Databases (2022)</p>
        <p>IT Specialist - Python (2023)</p>
      </div>
    </section>
  );
};
