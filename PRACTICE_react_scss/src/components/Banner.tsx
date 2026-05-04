import '../styles/Banner.scss';
import Button from './Button';

export default function Banner() {
  return (
    <div className="banner">
      <div className="banner__info">
        <div className="banner__info_text">
          <h1>Lorem ipsum dolor sit.</h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem, quae?
          </p>
        </div>
        <div className="banner__buttons">
          <Button content="Book a demo"></Button>
          <Button content="Learn more"></Button>
        </div>
      </div>
      <img src="../../public/favicon.svg" />
    </div>
  );
}
