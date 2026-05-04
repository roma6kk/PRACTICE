import styles from '../styles/Footer.module.css'
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.dudeshape}>
        <h2>DudeShape</h2>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit quas, labore facere recusandae obcaecati distinctio libero illo odit provident ab sequi assumenda, nostrum reprehenderit quasi.</p>
        <p>Follow us:</p>
        <div className={styles.images}>
          <img src='../../public/favicon.svg'/>
          <img src='../../public/favicon.svg'/>
          <img src='../../public/favicon.svg'/>
          <img src='../../public/favicon.svg'/>
        </div>
      </div>
      <div className={styles.info}>
        <div>
          <h3>Take a tour</h3>
          <p>Features</p>
          <p>Pricing</p>
          <p>Product</p>
          <p>Support</p>
        </div>
        <div>
          <h3>Our company</h3>
          <p>About Us</p>
          <p>Blog</p>
          <p>Media</p>
          <p>Contact us</p>
        </div>
      </div>
      <div className={styles.subscribe}>
        <h3>Subscribe</h3>
        <p>Subscribe to get the latest news from us</p>
        <div className={styles.footer_email}>
          <input placeholder='Email Address'></input>
          <button>Send</button>
        </div>
      </div>
      <div className={styles.copyright}>
        Copyright 2021. Crafted with love.
      </div>

    </footer>
  );
}