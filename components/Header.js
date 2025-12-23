import { useState } from "react";
import styles from "../styles/Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
  {/* TOP ROW */}
  <div className={styles.topRow}>

    {/* Left logo icon */}
    <img
      src="https://res.cloudinary.com/dkao5w590/image/upload/v1766413926/Logo_mdeb2x.png"
      alt="Logo"
      className={styles.logo}
    />

    {/* Center LOGO text */}
    <h1 className={styles.logoText}>LOGO</h1>

    {/* Right icons */}
    <div className={styles.icons}>
      <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766414194/search-normal_ifaaxj.png" />
      <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766414278/heart_eyxfwt.png" />
      <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766414343/shopping-bag_jyaeqa.png" />
      <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766414406/profile_dtudbk.png" />
      <span className={styles.lang}>
        ENG
        <img
          src="https://res.cloudinary.com/dkao5w590/image/upload/v1766414531/arrow-left_atkcjm.png"
          className={styles.langArrow}
        />
      </span>
    </div>
  </div>

  {/* BOTTOM ROW */}
  <nav className={styles.nav}>
    <span>SHOP</span>
    <span>SKILLS</span>
    <span>STORIES</span>
    <span>ABOUT</span>
    <span>CONTACT US</span>
  </nav>
</header>

  );
}
