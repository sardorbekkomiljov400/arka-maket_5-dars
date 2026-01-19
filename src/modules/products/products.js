import firstImg from '../../assets/images/carton-boxe.png'
import secrondImg from '../../assets/images/custom-boxe.png'
import thirdImg from '../../assets/images/custom-poly.png'
import fourImg from '../../assets/images/custom-tape.png'
import sixImg from '../../assets/images/custom-sticker.png'
import sevenImg from '../../assets/images/custom-tissue.png'





function Products(){
    return (<>
     <section className="products-section">
  <div className="container">
    <div className="products-top">
      <h2 className="products-h2">Products you can customize</h2>
      <a className="products-btn" href="">
        Browse all products
      </a>
    </div>

    <div className="products-bottom">
      <ul className="products-list">
        {[
          {
            img: firstImg,
            title: "Custom Carton Boxes",
            desc: "Create a clean brand presentation with this custom carton box.",
            price: "$10.44/unit"
          },
          {
            img: secrondImg,
            title: "Custom Boxes",
            desc: "A stylish and strong corrugated cardboard box."
          },
          {
            img: thirdImg,
            title: "Custom Poly Mailers",
            desc: "A fully custom high quality self sealing poly mailer."
          },
          {
            img: fourImg,
            title: "Custom Tape",
            desc: "High quality custom tape to seal your shipping boxes during delivery.",
            price: "$12.16/unit"
          },
          {
            img: sixImg,
            title: "Custom Stickers",
            desc: "Add personality to your packages with custom stickers.",
            price: "$0.41/unit"
          },
          {
            img: sevenImg,
            title: "Custom Tissue Paper",
            desc: "The perfect addition to branding your package.",
            price: "$6.54/unit"
          }
        ].map((product, idx) => (
          <li className="products-item" key={idx}>
            <img className="products-img" src={product.img} alt={product.title} />
            <h3 className="products-h3">{product.title}</h3>
            <div className="products-p-wrapper">
              <p className="products-p">{product.desc}</p>
              {product.price && (
                <p className="products-second-p">
                  Starting at: <br /> {product.price}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>

    <div className="quastion-wrapper">
      <p className="quastion-p">Need unbranded stock items?</p>
      <button className="quastion-btn">Shop stock</button>
    </div>
  </div>
</section>

    </>)
}
export default Products