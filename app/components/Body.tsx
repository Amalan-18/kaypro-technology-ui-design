import styles from '../../styles/Body.module.css';
import { FaDesktop, FaLightbulb } from 'react-icons/fa';
import { HiOutlinePresentationChartLine } from 'react-icons/hi';

export default function Body() {
  return (
    <section className={styles.serviceSection}>
      <div className={styles.cards}>
        <div className={styles.card}>
          <FaDesktop className={styles.icon} />
          <h3 className={styles.heading}>Infrastructure Management</h3>
          <p>
            We provide comprehensive infrastructure support services for your servers, networks,
            computers, and other IT devices. We provide proactive maintenance to your corporate.
          </p>
        </div>

        <div className={styles.card}>
          <HiOutlinePresentationChartLine className={styles.icon} />
          <h3 className={styles.heading}>ecTrader</h3>
          <p>
            ecTrader is a flagship product of KAYPRO, enabling import/export trading companies
            to organize their information, such as sales orders, purchase orders, shipping documents, etc.,
            on the cloud for access anywhere.
          </p>
        </div>

        <div className={styles.card}>
          <FaLightbulb className={styles.icon} />
          <h3 className={styles.heading}>ecProfit</h3>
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
