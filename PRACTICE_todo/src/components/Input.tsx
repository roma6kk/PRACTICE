interface InputProps {
  type?: string;
  name?: string;
  placeholder?: string;
  checked?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function Input({
  type,
  name,
  placeholder,
  checked,
  value,
  onChange,
}: InputProps) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      checked={checked}
      value={value}
      onChange={onChange}
    />
  );
}
