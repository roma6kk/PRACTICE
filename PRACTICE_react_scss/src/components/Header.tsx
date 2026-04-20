import '../styles/Header.scss';
import './BookButton';
import BookButton from './BookButton';

export default function Header() {
  return (
    <header>
      <div className="home">
        <img src="../../public/favicon.svg" />
        <h1>Whirl</h1>
      </div>
      <div className="navigation">
        <a>Features</a>
        <a>Pricing</a>
        <a>Integrations</a>
        <a>Learn</a>
      </div>
      <div className="buttons">
        <a>Sign in</a>
        <BookButton />
      </div>
    </header>
  );
}
