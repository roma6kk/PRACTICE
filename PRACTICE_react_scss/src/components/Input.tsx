import '../styles/EmailInput.scss';

type Input = {
  placeholder?: string;
};

export default function Input({ placeholder }: Input) {
  return <input placeholder={placeholder} />;
}
