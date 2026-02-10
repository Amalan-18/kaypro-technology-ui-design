'use client';

import TopBar from './components/TopBar';
import Image from 'next/image';
import styles from '../styles/Header.module.css';
import { TbBackground } from 'react-icons/tb';
import Body from './components/Body';
import Body2 from './components/Body2';
import Footer from './components/Footer';
export default function Home() {
  return (
    <main style={{ backgroundColor: 'white' }}>

      <div className={styles.hero}>
        <div className={styles.heroImageWrapper}>
          <Image
            src="/images/image.png"
            alt="Technology Banner"
            fill
            priority
            className={styles.heroImage}
          />
        </div>
        <div className={styles.heroContent}>
          <h1>Technology & IT Solutions</h1>
          <h2>Innovation & Technology</h2>
          <p>
            We are a leading technology solutions provider company serving clients
            worldwide since 1991.
          </p>
          <button className={styles.heroButton}>Get Started</button>
        </div>
      </div>
      <center> <div className={styles.heroContent}>
          <h1>We Provide Truly Prominent </h1>
          <center>
          <h2>Technology Solutions </h2>
         </center>
        
          <Body />
          <br></br>
          <Body2 />


        </div></center>
        <br></br>
        <Footer />
    </main>
  );
}
