import Carticon from "../../assets/icons/icons"
import LogoImg from '../../assets/images/logo.svg'

function Header(){
    return (

    <>
      <header>
  <div className='header-wrapper'>
      <a href='#'>
        <img src={LogoImg} alt="Site logo"  />
      </a>
      <ul className='header-list'>
        <li className='header-item'>Start your design</li>
        <li className='header-item'>All products</li>
        <li className='header-item'>Inspiration</li>
        <li className='header-item'>About</li>
      </ul>
     <div className="header-actions">
  <button className="header-account">Account</button>
  <button className="header-cart">
    <Carticon />
  </button>
</div>
  </div>

  </header>
    </>
    )
}
export default Header