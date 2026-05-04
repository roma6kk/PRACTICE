import '../styles/Footer.scss';
import Input from './Input';

export default function Footer() {
  return (
    <footer>
      <div className="top_footer">
        <div className="whirl_footer">
          <div className="whirl">
            <img src="../../public/favicon.svg" />
            <h2>Whirl</h2>
          </div>
          <p>Lorem, ipsum dolor.</p>
        </div>
        <div className="links">
          <div className="info">
            <p>Info</p>
            <a href="#">Features</a>
            <a href="#">Features</a>
            <a href="#">Features</a>
            <a href="#">Features</a>
            <a href="#">Features</a>
            <a href="#">Features</a>
          </div>
          <div className="admin">
            <p>Admin</p>
            <a href="#">Licenses</a>
            <a href="#">Licenses</a>
            <a href="#">Licenses</a>
            <a href="#">Licenses</a>
            <a href="#">Licenses</a>
            <a href="#">Licenses</a>
          </div>
        </div>
        <div className="newsletter">
          <p>Newsletter</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi
            veniam unde, eos dolore reprehenderit quam.
          </p>
          <Input placeholder="Your email" />
        </div>
      </div>
      <div className="bottom_footer">
        <div className="rights">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
        </div>
        <div className="footer_bottom_images">
          <img src="../../public/favicon.svg" />
          <img src="../../public/favicon.svg" />
          <img src="../../public/favicon.svg" />
        </div>
      </div>
    </footer>
  );
}
