import './creations.css';
import { useState, useEffect } from 'react';
import Image1 from '../../images/desktop/image-deep-earth.jpg';
import Image2 from '../../images/desktop/image-night-arcade.jpg';
import Image3 from '../../images/desktop/image-soccer-team.jpg';
import Image4 from '../../images/desktop/image-grid.jpg';
import Image5 from '../../images/desktop/image-from-above.jpg';
import Image6 from '../../images/desktop/image-pocket-borealis.jpg';
import Image7 from '../../images/desktop/image-curiosity.jpg';
import Image8 from '../../images/desktop/image-fisheye.jpg';

import ImageMobile1 from '../../images/mobile/image-deep-earth.jpg';
import ImageMobile2 from '../../images/mobile/image-night-arcade.jpg';
import ImageMobile3 from '../../images/mobile/image-soccer-team.jpg';
import ImageMobile4 from '../../images/mobile/image-grid.jpg';
import ImageMobile5 from '../../images/mobile/image-from-above.jpg';
import ImageMobile6 from '../../images/mobile/image-pocket-borealis.jpg';
import ImageMobile7 from '../../images/mobile/image-curiosity.jpg';
import ImageMobile8 from '../../images/mobile/image-fisheye.jpg';



function Creations() {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const creations = [
        { imageDesktop: Image1, imageMobile: ImageMobile1, title: 'Deep Earth' },
        { imageDesktop: Image2, imageMobile: ImageMobile2, title: 'Night Arcade' },
        { imageDesktop: Image3, imageMobile: ImageMobile3, title: 'Soccer team vr' },
        { imageDesktop: Image4, imageMobile: ImageMobile4, title: 'The grid' },
        { imageDesktop: Image5, imageMobile: ImageMobile5, title: 'From up above vr' },
        { imageDesktop: Image6, imageMobile: ImageMobile6, title: 'Pocket borealis' },
        { imageDesktop: Image7, imageMobile: ImageMobile7, title: 'The curiosity' },
        { imageDesktop: Image8, imageMobile: ImageMobile8, title: 'Make it fisheye' },
    ];

    return (

        <section className="creations_ w-full bg-center mt-0 md:-mt-[400px] mb-[150px]">
            <div className="creations___content max-w-[1140px] w-full mx-auto flex flex-row justify-center md:justify-between md:items-end px-4 md:px-0">
                <div className="creations__content-header">
                    <h3 className="text-4xl leading-none md:text-5xl uppercase text-[var(--Black)] [font-family:var(--second-font)]">
                        Our creations
                    </h3>
                </div>
                <div className="creations__content-button px-[40px] py-3 bg-[var(--Black)] cursor-pointer hidden md:block">
                    <p className="creations__content-button-text uppercase text-[var(--White)]">See all</p>
                </div>
            </div>

            <div
                className="creations__boxes px-4 md:px-0 max-w-[1140px] w-full mx-auto flex flex-col md:flex-row flex-wrap gap-y-5 justify-between mt-[100px]"
                role="region"
                aria-label="Our creations carousel"
                tabIndex={0} // makes the div focusable
            >
                {creations.map((item, index) => {
                    const image = isMobile ? item.imageMobile : item.imageDesktop;
                    return (
                        <div
                            key={index}
                            className="relative h-[200px] md:h-[450px] md:w-[calc(25%-1rem)] bg-cover bg-center flex items-end p-6 text-white hover:text-[var(--Black)] after:content-[''] after:absolute after:inset-0 after:bg-white after:opacity-0 hover:after:opacity-80 after:transition after:duration-300 cursor-pointer"
                            style={{ backgroundImage: `url(${image})` }}
                            tabIndex={0} // makes each card focusable
                        >
                            <h4 className="relative z-10 text-3xl md:text-[2em] w-1/2 md:w-3/4 uppercase font-bold [font-family:var(--second-font)]">
                                {item.title}
                            </h4>
                        </div>
                    );
                })}
            </div>
        </section>

    );
}

export default Creations;
