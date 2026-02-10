import styles from '../../styles/Body.module.css';
import { FaFolderOpen, FaCheckCircle } from 'react-icons/fa';
import { HiOutlinePresentationChartLine } from 'react-icons/hi';

export default function Body() {
  return (
    <section className={styles.serviceSection}>
      <div className={styles.cards}>
        <div className={styles.card}>
          <FaFolderOpen className={styles.icon} />
          <h3 className={styles.heading}>Email Solutions</h3>
          <p>
            Revolutionize your business communication with our enterprise email solution. Enjoy a secure,
            feature-rich platform that empowers collaboration, ensures privacy through advanced encryption,
            and seamlessly integrates with your workflow for unparalleled productivity. Elevate your team's
            communication experience.
          </p>
        </div>

        <div className={styles.card}>
          <HiOutlinePresentationChartLine className={styles.icon} />
          <h3 className={styles.heading}>EMS</h3>
          <p>
            The EMS (Education Management System) streamlines student, fees, and employee management for
            educational institutions, optimizing administrative efficiency and resource allocation.
          </p>
        </div>

        <div className={styles.card}>
          <FaCheckCircle className={styles.icon} />
          <h3 className={styles.heading}>CRM</h3>
          <p>
            CRM is a technology and strategy that businesses use to manage interactions and relationships with
            their customers and potential customers. It involves the use of software systems and tools to organize,
            automate, and streamline various customer-related activities, sales, marketing, and customer support.
          </p>
        </div>
      </div>
    </section>
  );
}

