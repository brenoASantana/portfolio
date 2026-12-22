import type React from "react";
import { useTranslation } from "react-i18next";

import { useProfileData } from "../hooks/useProfileData";
import styles from "./Education.module.css";

const Education: React.FC = () => {
  const { t } = useTranslation();
  const profileData = useProfileData();
  const currentEducation = profileData.education.find(
    (item) => item.degreeKey === "education.degrees.bachelors",
  );

  if (!currentEducation) {
    return null;
  }

  return (
    <section
      id="education"
      className={styles.educationSection}
      aria-labelledby="education-heading"
    >
      <div className={styles.educationCard}>
        <h2 id="education-heading">{t("education.title")}</h2>
        <article className={styles.entry}>
          <h3>
            {currentEducation.degreeKey
              ? t(currentEducation.degreeKey)
              : currentEducation.degree}
          </h3>
          <p>{currentEducation.institution}</p>
          <span>
            {currentEducation.periodKey
              ? t(currentEducation.periodKey)
              : currentEducation.period}
          </span>
        </article>
      </div>
    </section>
  );
};

export default Education;
