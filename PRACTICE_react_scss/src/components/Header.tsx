import '../styles/Header.scss';
import Button from './Button';

export default function Header() {
  return (
    <header>
      <div className="home">
        <img src="../../public/favicon.svg" />
        <h1>Whirl</h1>
      </div>
      <nav className="navigation">
        <ul>
          <li>
            <a href="#">Features</a>
          </li>
          <li>
            <a href="#">Pricing</a>
          </li>
          <li>
            <a href="#">Integrations</a>
          </li>
          <li>
            <a href="#">Learn</a>
          </li>
        </ul>
      </nav>
      <div className="buttons">
        <Button content="Sign in" />
        <Button content="Book a demo" />
      </div>
    </header>
  );
}
