import '../styles/Start.scss';
import './BookButton';
import BookButton from './BookButton';

export default function Start() {
  return (
    <div className="start">
      <h2>Get started with Whirl</h2>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi,
        repudiandae.
      </p>
      <BookButton />
      <div className="start_trial">
        <p>Free 30 days trial</p>
        <p>Free 30 days trial</p>
      </div>
    </div>
  );
}
