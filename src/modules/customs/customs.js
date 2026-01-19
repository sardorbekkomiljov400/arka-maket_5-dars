import FirstImg from '../../assets/images/custom-first-img.png'
import SecondImg from '../../assets/images/custom-second-img.png'
import ThirdImg from '../../assets/images/custom-third-img.png'


function Custom(){
return(<>
        <section className="custom-section">
            <div className="container custom-wrapper">
                <h4 className="custom-title">Fast and easy custom boxes your customers will love</h4>
                <ul className='custom-list'> 
                    <li className='custom-item'>
                        <img src={FirstImg} alt='#' width={300} height={300}/>
                        <p className='custom-p'>You Order</p>
                        <p className='custom-span'>Design and order boxes in a few clicks.</p>
                    </li>
                    <li className='custom-item'>
                        <img src={SecondImg} alt='#' width={300} height={300}/>
                        <p className='custom-p'>We Proof</p>
                        <p className='custom-span'>Approve your designs before production.</p>
                    </li>
                    <li className='custom-item'>
                        <img src={ThirdImg} alt='#' width={300} height={300}/>
                        <p className='custom-p'>We Print & Ship</p>
                        <p className='custom-span'>Your order gets printed and shipped with tracking.</p>
                    </li>
                </ul>
                <button className='custom-btn'>
                    Start your design
                </button>
            </div>
        </section>
</>)
}
export default Custom