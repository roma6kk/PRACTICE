import '../styles/Companies.scss';
import CompanyCard from './CompanyCard';

const companies = [
  { name: 'Company 1', logo: '../../public/favicon.svg' },
  { name: 'Company 2', logo: '../../public/favicon.svg' },
  { name: 'Company 3', logo: '../../public/favicon.svg' },
];

export default function Companies() {
  return (
    <div className="companies">
      <p>Trusted 50,000+ companies</p>
      <div className="items">
        {companies.map((company, index) => (
          <CompanyCard key={index} name={company.name} logo={company.logo} />
        ))}
      </div>
    </div>
  );
}
