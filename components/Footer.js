import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.overlay}>
        <div className={styles.topSection}>
          <div>
            <h4>BE THE FIRST TO KNOW</h4>
            <p>Sign up for updates from metta muse.</p>

            <div className={styles.subscribe}>
              <input type="email" placeholder="Enter your e-mail..." />
              <button>SUBSCRIBE</button>
            </div>
          </div>

          <div>
            <h4>CONTACT US</h4>
            <p>+44 221 133 5360</p>
            <p>customercare@mettamuse.com</p>

            <h4 className={styles.currencyTitle}>CURRENCY</h4>
            <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766471833/Language_wroc2b.png" />
            <small>
              Transactions will be completed in Euros and a currency reference
              is available on hover.
            </small>
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.bottomSection}>
          <div>
            <h4>mettä muse</h4>
            <p>About Us</p>
            <p>Stories</p>
            <p>Artisans</p>
            <p>Boutiques</p>
            <p>Contact Us</p>
            <p>EU Compliances Docs</p>
          </div>

          <div>
            <h4>QUICK LINKS</h4>
            <p>Orders & Shipping</p>
            <p>Join/Login as a Seller</p>
            <p>Payment & Pricing</p>
            <p>Return & Refunds</p>
            <p>FAQs</p>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
          </div>

          <div>
            <h4>FOLLOW US</h4>
            <div className={styles.socials}>
              <span>
                <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766472211/Insta_szc8oq.png" />
              </span>
              <span>
                <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766472400/a_w0j70a.png" />
              </span>
            </div>

            <h4 className={styles.accepts}>mettä muse ACCEPTS</h4>
            <div className={styles.payments}>
              <span>
                <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766472528/Group_136188_dd5p77.png" />
              </span>
              <span>
                <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766473277/Group_136190_q0cdym.png" />
              </span>
              <span>
                <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766473407/Group_136192_pkc9md.png" />
              </span>
              <span>
                <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766473203/Group_136193_suuet5.png" />
              </span>
              <span>
                <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766473046/Group_136194_cskabk.png" />
              </span>
              <span>
                <img src="https://res.cloudinary.com/dkao5w590/image/upload/v1766473126/Group_136195_azcpzf.png" />
              </span>
            </div>
          </div>
        </div>

        <p className={styles.copy}>
          Copyright © 2023 mettamuse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
