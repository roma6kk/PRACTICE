import styles from '../styles/Header.module.css'

export default function Header() {
  return (
    <header>
        <div className={styles.home}>
          <h1>DudeShape</h1>
        </div>
        <div className={styles.navigation}>
          <a>Home</a>
          <a>About</a>
          <a>Features</a>
          <a>Contact</a>
        </div>
        <div className={styles.icons}>
          <a><img src="/search.svg" alt="Search" /></a>
          <a><img src="/more.svg" alt="More" /></a>
        </div>
    </header>
  )
}
