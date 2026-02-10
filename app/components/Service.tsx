import styles from '../../styles/Service.module.css';
import { FaDesktop, FaLightbulb } from 'react-icons/fa';
import { HiOutlinePresentationChartLine } from 'react-icons/hi';

export default function Service() {
  return (
    <section className={styles.serviceSection}>
      <h2 className={styles.heading}>Technology Solutions</h2>
      <div className={styles.cards}>
        <div className={styles.card}>
          <FaDesktop className={styles.icon} />
          <h3>Infrastructure Management</h3>
          <p>
            We provide comprehensive infrastructure support services for your servers, networks,
            computers, and other IT devices. We provide proactive maintenance to your corporate.
          </p>
        </div>

        <div className={`${styles.card} ${styles.gradientCard}`}>
          <HiOutlinePresentationChartLine className={styles.icon} />
          <h3>ecTrader</h3>
          <p>
            ecTrader is a flagship product of KAYPRO, enabling import/export trading companies
            to organize their information, such as sales orders, purchase orders, shipping documents, etc.,
            on the cloud for access anywhere.
          </p>
        </div>

        <div className={styles.card}>
          <FaLightbulb className={styles.icon} />
          <h3>ecProfit</h3>
          <p>
            ecProfit is a user-friendly accounting software for corporates to manage vouchers,
            bank transactions, receipts, and to generate accounting statements such as profit & loss,
            balance sheet, etc.
          </p>
        </div>
      </div>
    </section>
  );
}
