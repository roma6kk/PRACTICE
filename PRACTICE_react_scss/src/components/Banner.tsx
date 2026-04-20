import '../styles/Banner.scss';
export default function Banner() {
  return (
    <div className="banner_one">
      <div className="info">
        <div className="text">
          <h1>Lorem ipsum dolor sit.</h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem, quae?
          </p>
        </div>
        <div className="buttons">
          <button className="demo">Book a demo</button>
          <button className="more">Learn more</button>
        </div>
      </div>
      <img src="../../public/favicon.svg" />
    </div>
  );
}
