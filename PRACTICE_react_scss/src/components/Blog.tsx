import '../styles/Blog.scss';
import BlogCard from './BlogCard';
import Button from './Button';

const blogs = [
  {
    title: 'Header',
    description:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni',
    imageUrl: '../../public/favicon.svg',
  },
  {
    title: 'Header',
    description:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni',
    imageUrl: '../../public/favicon.svg',
  },
  {
    title: 'Header',
    description:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni',
    imageUrl: '../../public/favicon.svg',
  },
];

export default function Blog() {
  return (
    <div className="blog">
      <div className="header">
        <h2>Lorem ipsum dolor sit amet.</h2>
        <Button content="See all Posts"></Button>
      </div>
      <div className="blogs">
        {blogs.map((blog, index) => (
          <BlogCard
            key={index}
            title={blog.title}
            description={blog.description}
            imageUrl={blog.imageUrl}
          />
        ))}
      </div>
    </div>
  );
}
