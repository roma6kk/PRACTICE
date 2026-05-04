import '../styles/BlogCard.scss';

type BlogCardProps = {
  title: string;
  description: string;
  imageUrl: string;
};

export default function BlogCard({
  title,
  description,
  imageUrl,
}: BlogCardProps) {
  return (
    <div className="blog_card">
      <img src={imageUrl} />
      <div className="blog_content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}
