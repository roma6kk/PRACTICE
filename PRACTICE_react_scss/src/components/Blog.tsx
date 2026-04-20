import '../styles/Blog.scss';

export default function Blog() {
  return (
    <div className="blog">
      <div className="header">
        <h2>Lorem ipsum dolor sit amet.</h2>
        <button>See all Posts</button>
      </div>
      <div className="blogs">
        <div className="blog_card">
          <img src="../../public/favicon.svg" />
          <div className="blog_content">
            <h2>Header</h2>
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni
              cumque, doloremque rerum ex quaerat consequuntur nemo itaque
              veritatis tempora earum.
            </p>
          </div>
        </div>
        <div className="blog_card">
          <img src="../../public/favicon.svg" />
          <div className="blog_content">
            <h2>Header</h2>
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni
              cumque, doloremque rerum ex quaerat consequuntur nemo itaque
              veritatis tempora earum.
            </p>
          </div>
        </div>
        <div className="blog_card">
          <img src="../../public/favicon.svg" />
          <div className="blog_content">
            <h2>Header</h2>
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni
              cumque, doloremque rerum ex quaerat consequuntur nemo itaque
              veritatis tempora earum.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
