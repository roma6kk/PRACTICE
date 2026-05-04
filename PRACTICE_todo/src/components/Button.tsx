interface ButtonProps {
  onClick?: () => void;
  content?: string;
}
export default function Button({ onClick, content }: ButtonProps) {
  return <button type="button" onClick={onClick}>{content}</button>;
}
