// app/components/Footer.tsx
import styles from '../../styles/Footer.module.css';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerSection}>
        <img src="/images/logo.png" alt="Kaypro Logo" className={styles.logo} />
        <p className={styles.description}>
          KAYPRO TECHNOLOGIES PVT LTD is an experienced IT consulting group comprised of dedicated professionals, system analysts, and industry-specific experts. We have been in business for over 32 years now and are always ready to implement state-of-the-art IT solutions across Asia and beyond. We are established in Hong Kong, Singapore, China, and India.
        </p>
        <div className={styles.socials}>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
        </div>
      </div>

      <div className={styles.footerSection}>
        <h3>Contact Info</h3>
        <p>Email: <a href="mailto:support@kaypro.in">support@kaypro.in</a></p>
        <p>Phone: +044 1111 3313 / (+91) 985797327</p>
        <p>Address: Chennai </p>
      </div>

      <div className={styles.footerSection}>
        <h3>Featured Services</h3>
        <ul>
          <li>Cloud</li>
          <li>Enterprise Email</li>
          <li>RTLS</li>
          <li>Web Portal</li>
          <li>E-Commerce</li>
          <li>Cyber Security</li>
        </ul>
      </div>

      <div className={styles.footerSection}>
        <h3>Get in Touch</h3>
        <input type="email" placeholder="Email" className={styles.input} />
        <button className={styles.button}>Submit</button>
      </div>
    </footer>
  );
};

export default Footer;
