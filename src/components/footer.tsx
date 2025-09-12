import './footer.css';
import logo from '../../images/logo.svg';
import facebook from '../../images/icon-facebook.svg';
import pinterest from '../../images/icon-pinterest.svg';
import instagram from '../../images/icon-instagram.svg';
import twitter from '../../images/icon-twitter.svg';

function Footer() {
    return (
<section className="footer w-full bg-center bg-[var(--Black)]">
  <div className="footer__content max-w-[1140px] w-full mx-auto py-[50px] flex flex-col gap-8">
    <div className="footer__top flex flex-col md:flex-row justify-between items-center md:items-start w-full">
      {/* Vänster kolumn */}
      <div className="footer__left flex flex-col items-center md:items-start gap-6">
        <div className="footer__logo">
          <img src={logo} alt="loopstudios logo" />
        </div>
        <div className="footer__nav">
          <ul className="hero__nav-list flex flex-col items-center md:items-start md:flex-row gap-6 text-[var(--White)]">
            <li className="hero__nav-item">About</li>
            <li className="hero__nav-item">Careers</li>
            <li className="hero__nav-item">Events</li>
            <li className="hero__nav-item">Products</li>
            <li className="hero__nav-item">Support</li>
          </ul>
        </div>
      </div>

      {/* Höger kolumn */}
      <div className="footer__right flex flex-col items-center md:items-end gap-6 mt-6 md:mt-0">
        <div className="footer__social flex gap-6">
          <img src={facebook} alt="Facebook" />
          <img src={twitter} alt="Twitter" />
          <img src={pinterest} alt="Pinterest" />
          <img src={instagram} alt="Instagram" />
        </div>
        <div className="footer__copy text-[var(--Grey)] text-center md:text-end">
          <p>© 2021 Loopstudios. All rights reserved.</p>
        </div>
      </div>
    </div>
  </div>
</section>


    );
}

export default Footer;
