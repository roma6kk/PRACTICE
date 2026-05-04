import '../styles/Start.scss';
import './Button';
import Button from './Button';

export default function StartInfo() {
  return (
    <div className="startinfo">
      <h2>Get started with Whirl</h2>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi,
        repudiandae.
      </p>
      <Button content="Book a demo" />
      <div className="startinfo__buttons">
        <Button content="Free 30 days trial" />
        <Button content="Free 30 days trial" />
      </div>
    </div>
  );
}
