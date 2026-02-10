'use client';

import styles from '../../styles/Navbar.module.css';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Image src="/images/logo.png" alt="Logo" width={40} height={40} />
        <span>KAYPRO</span>
      </div>
      <ul className={styles.menu}>
        <li className={styles.active}>Home</li>
        <li className={styles.dropdown}>
    About Us ▼
    <ul className={styles.dropdownContent}>
      <li>aaa</li>
      <li>bbb</li>
      <li>ccc</li>
    </ul>
  </li>

  <li className={styles.dropdown}>
    Software ▼
    <ul className={styles.dropdownContent}>
      <li>aaa</li>
      <li>bbb</li>
      <li>ccc</li>
    </ul>
  </li>

  <li className={styles.dropdown}>
    IT Solutions ▼
    <ul className={styles.dropdownContent}>
      <li>aaa</li>
      <li>bbb</li>
      <li>ccc</li>
    </ul>
  </li>

  <li className={styles.dropdown}>
    Electronics ▼
    <ul className={styles.dropdownContent}>
      <li>aaa</li>
      <li>bbb</li>
      <li>ccc</li>
    </ul>
  </li>

  <li className={styles.dropdown}>
    Contact Us ▼
    <ul className={styles.dropdownContent}>
      <li>aaa</li>
      <li>bbb</li>
      <li>ccc</li>
    </ul>
  </li>

  <li className={styles.dropdown}>
    News ▼
    <ul className={styles.dropdownContent}>
      <li>aaa</li>
      <li>bbb</li>
      <li>ccc</li>
    </ul>
  </li>
      </ul>
      <div className={styles.rightIcons}>
        <span className={styles.search}>🔍</span>
        
        <span className={styles.menuIcon}>☰</span>
      </div>
    </nav>
  );
}
