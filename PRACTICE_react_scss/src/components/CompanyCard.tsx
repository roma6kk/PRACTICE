type ComapnyCardProps = {
  name: string;
  logo: string;
};

export default function CompanyCard({ name, logo }: ComapnyCardProps) {
  return (
    <div className="item">
      <img src={logo} alt={name} />
      <p>{name}</p>
    </div>
  );
}
