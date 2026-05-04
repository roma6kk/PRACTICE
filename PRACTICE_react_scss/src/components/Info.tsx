import '../styles/InfoCards.scss';
import InfoCard from './InfoCard';

export default function Info() {
  return (
    <div className="info_cards">
      <InfoCard
        title="Card 1"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias aperiam quia ut, quo sunt similique corporis! Aliquam suscipit earum pariatur?"
      />
      <InfoCard
        title="Card 2"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias aperiam quia ut, quo sunt similique corporis! Aliquam suscipit earum pariatur?"
      />
      <InfoCard
        title="Card 3"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias aperiam quia ut, quo sunt similique corporis! Aliquam suscipit earum pariatur?"
      />
    </div>
  );
}
