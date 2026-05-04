type InfoCardProps = {
  title: string;
  description: string;
};
export default function InfoCard({ title, description }: InfoCardProps) {
  return (
    <figure className="card1">
      <img src="../../public/favicon.svg" />
      <figcaption>{title}</figcaption>
      <figcaption>{description}</figcaption>
    </figure>
  );
}
