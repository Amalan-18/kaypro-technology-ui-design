'use client';

import styles from '../../styles/TopBar.module.css';
import { MdEmail, MdPhone } from 'react-icons/md';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function TopBar() {
  return (
    <div className={styles.topBar}>
      <div className={styles.left}>
        <span><MdEmail /> support@kaypro.in</span>
        <span><MdPhone /> (+91) 98456 97327</span>
      </div>
      <div className={styles.right}>
        <FaFacebookF />
        <FaTwitter />
        <FaInstagram />
      </div>
    </div>
  );
}
