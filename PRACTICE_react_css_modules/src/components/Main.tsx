import styles from '../styles/Main.module.css'

export default function Main() {
  return (
    <main>
      <div className={styles.banner}>
        <img src="../../public/banner.png" alt="Banner" />
        <div className={styles.banner_content}>
          <h1>We Help You Make Modern Furniture</h1>
          <p>All of out furniture uses the best materials nad choices for out custorems. All of out furnoture uses the best materaials</p>
          <a>Explore More</a>
        </div>
      </div>
      <div className={styles.payment}>
        <h1>Trusted by 20,000 companies</h1>
        <div className={styles.payment_images}>
          <img src='../../public/favicon.svg' alt='1'></img>
          <img src='../../public/favicon.svg' alt='2'></img>
          <img src='../../public/favicon.svg' alt='3'></img>
          <img src='../../public/favicon.svg' alt='4'></img>
          <img src='../../public/favicon.svg' alt='5'></img>
          <img src='../../public/favicon.svg' alt='6'></img>
        </div>
      </div>
      <div className={styles.about}>
        <div className={styles.about_images}>
          <img src='../../public/sofa.png' className={styles.about_images_front}/>
          <img src='../../public/under_sofa.png' className={styles.about_images_back}/>
        </div>
        <div className={styles.about_content}>
          <h1>
            About us
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque accusamus aliquid at vel sequi quidem, eos adipisci possimus ipsa esse.
          </p>
          <div className={styles.about_content_features}>
            <img src='../../public/favicon.svg'/>
            <div>
              <h3>Best Quality</h3>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dignissimos, dolor!</p>
            </div>
          </div>
          <div className={styles.about_content_features}>
            <img src='../../public/favicon.svg'/>
            <div>
              <h3>100% secure</h3>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dignissimos, dolor!</p>
            </div>
          </div>
          <div className={styles.about_content_features}>
            <img src='../../public/favicon.svg'/>
            <div>
              <h3>Free Shipping</h3>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dignissimos, dolor!</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.our}>
          <h1>
            Our Popular Furniture
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Non, maiores minima soluta illo rem atque laudantium molestias sit facere? Doloremque.
          </p>
          <div className={styles.cards}>
          <div className={styles.card}>
            <img src='../../public/favicon.svg'/>
            <div className={styles.card_description}>
              <h3 className={styles.card_name}>White Swan Chair</h3>
              <div className={styles.like_share_btns}>
                <button className={styles.like_btn}>like</button>
                <button className={styles.share_btn}>share</button>
              </div>
            </div>
            <div className={styles.buy_info}>
              <h2>$40</h2>
              <button className={styles.buy_btn}>Buy Now </button>
            </div>
          </div>
          <div className={styles.card}>
            <img src='../../public/favicon.svg'/>
            <div className={styles.card_description}>
              <h3 className={styles.card_name}>White Swan Chair</h3>
              <div className={styles.like_share_btns}>
                <button className={styles.like_btn}>like</button>
                <button className={styles.share_btn}>share</button>
              </div>
            </div>
            <div className={styles.buy_info}>
              <h2>$40</h2>
              <button className={styles.buy_btn}>Buy Now </button>
            </div>
          </div>
          <div className={styles.card}>
            <img src='../../public/favicon.svg'/>
            <div className={styles.card_description}>
              <h3 className={styles.card_name}>White Swan Chair</h3>
              <div className={styles.like_share_btns}>
                <button className={styles.like_btn}>like</button>
                <button className={styles.share_btn}>share</button>
              </div>
            </div>
            <div className={styles.buy_info}>
              <h2>$40</h2>
              <button className={styles.buy_btn}>Buy Now </button>
            </div>
          </div>
          </div>
        </div>
    </main>
  );
}