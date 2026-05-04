import '../styles/CareBlock.scss';

export default function CareBlock() {
  return (
    <div className="care__block">
      <h2>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolores, quam?
      </h2>
      <div className="care__block_content">
        <div className="care__block_info">
          <figure className="care__block_info_image">
            <img src="../../public/favicon.svg" />
            <figcaption>Lorem ipsum dolor sit amet.</figcaption>
          </figure>
          <figure className="care__block_info_image">
            <img src="../../public/image1.png" />
            <figcaption>Lorem ipsum dolor sit amet.</figcaption>
          </figure>
          <figure className="care__block_info_image">
            <img src="../../public/image2.png" />
            <figcaption>Lorem ipsum dolor sit amet.</figcaption>
          </figure>
        </div>
        <img src="../../public/image2.png" />
      </div>
    </div>
  );
}
