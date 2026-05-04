import Header from './components/Header';
import Footer from './components/Footer';
import styles from './styles/App.module.css';
function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main></main>
      <Footer />
    </div>
  );
}

export default App;
