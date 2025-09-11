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
                <div className="footer__top flex justify-between items-center w-full">
                    <div className="footer__logo">
                        <img src={logo} alt="loopstudios logo" />
                    </div>
                    <div className="footer__social flex gap-6">
                        <img src={facebook} alt="Facebook" />
                        <img src={twitter} alt="Twitter" />
                        <img src={pinterest} alt="Pinterest" />
                        <img src={instagram} alt="Instagram" />
                    </div>
                </div>
                <div className="footer__bottom flex justify-between">
                    <div className="footer__nav">
                        <ul className="hero__nav-list hidden md:flex gap-6 text-[var(--White)]">
                            <li className="hero__nav-item">About</li>
                            <li className="hero__nav-item">Careers</li>
                            <li className="hero__nav-item">Events</li>
                            <li className="hero__nav-item">Products</li>
                            <li className="hero__nav-item">Support</li>
                        </ul>
                    </div>
                    <div className="footer__copy text-[var(--Grey)]">
                        <p>© 2021 Loopstudios. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Footer;
