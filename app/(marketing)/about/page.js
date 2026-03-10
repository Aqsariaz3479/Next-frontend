import styles from "./about.module.css";
export default function About() {
  return (
    <div>
      <section className={styles.section}>
  <h2 className={styles.title}>About SkillForge</h2>
  
  <div className={styles.container}>
    
    <div className={styles.box}>
      <h3>Explore Courses</h3>
      <p>
        SkillForge offers short, focused micro-courses designed to help learners
        master skills quickly. From web development to productivity, our
        structured lessons make learning simple and effective.
      </p>
    </div>

    <div className={styles.box}>
      <h3>Learn from Mentors</h3>
      <p>
        Connect with experienced mentors who guide you throughout your
        learning journey. Get insights, feedback, and real-world knowledge
        from industry professionals.
      </p>
    </div>

    <div className={styles.box}>
      <h3>Follow Learning Paths</h3>
      <p>
        Stay organized with curated learning paths. Whether you're a beginner
        or advancing your career, SkillForge provides step-by-step guidance
        to achieve your goals efficiently.
      </p>
    </div>

  </div>
</section>
    </div>
  );
}