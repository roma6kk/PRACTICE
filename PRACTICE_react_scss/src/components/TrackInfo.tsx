import '../styles/TrackInfo.scss';
import Button from './Button';

export default function TrackInfo() {
  return (
    <figure className="track_container">
      <img src="../../public/favicon.svg" />
      <div className="track_content">
        <h2>Lorem ipsum dolor sit amet.</h2>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae
          blanditiis excepturi aliquid accusantium nesciunt reprehenderit earum,
          libero eligendi nisi ipsa.
        </p>
        <figcaption>Lorem, ipsum dolor.</figcaption>
        <figcaption>Lorem, ipsum dolor.</figcaption>
        <figcaption>Lorem, ipsum dolor.</figcaption>
        <Button content="Book a Demo" />
      </div>
    </figure>
  );
}
