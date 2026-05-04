import '../styles/Button.scss';

type ButtonProps = {
  content: string;
};

export default function Button({ content }: ButtonProps) {
  return <button className="Button">{content}</button>;
}
