import FirstImg from "../../assets/images/hero-section-first-img.png";
import SecondImg from "../../assets/images/hero-section-second-img.png";
import ThirdImg from "../../assets/images/hero-section-third-img.png";

function Hero() {
  return (
    <>
       <section className="hero-section">
  <div className="container">
    <h1 className="hero-title">
      Fast and easy custom boxes your customers will love
    </h1>
    <p className="hero-item">
      Fastest turnaround. Best prices instantly. Dieline design help available.
    </p>
    <button className="hero-btn">
      Start your design
    </button>
  </div>
</section>

<section className="hero-bottom">
  <div className="container">
    <div className="hero-bottom-wrapper">
      {[{
        img: FirstImg,
        width: 145,
        height: 80,
        text: "Shopify Integrated"
      }, {
        img: SecondImg,
        width: 80,
        height: 80,
        text: "Amazon Certified"
      }, {
        img: ThirdImg,
        width: 125,
        height: 80,
        text: "Eco-Friendly"
      }].map((item, index) => (
        <div className="hero-bottom-first" key={index}>
          <img src={item.img} alt="#" width={item.width} height={item.height} />
          <p className="hero-bottom-p">{item.text}</p>
        </div>
      ))}
    </div>
  </div>
</section>
    </>
  );
}

export default Hero;
