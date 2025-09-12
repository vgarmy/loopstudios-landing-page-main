import './main.css';
import InteractiveDesktop from '../../images/desktop/image-interactive.jpg';
import InteractiveMobil from '../../images/mobile/image-interactive.jpg';

function Main() {
    return (
        <main className="content w-full bg-center" role="main">
            <div className="content__content max-w-[1140px] w-full mx-auto py-[50px] md:py-[150px]">
                <div className="content__content-image md:w-[760px] md:h-[500px] w-1/1 md:px-0 px-4">
                    <picture>
                        <source
                            media="(max-width: 768px)"
                            srcSet={InteractiveMobil}
                        />
                        <img
                            src={InteractiveDesktop}
                            alt="Interactive image"
                            className="w-full h-full object-cover"
                        />
                    </picture>
                </div>
                <div className='content__content-info text-center md:text-start md:w-[540px] md:py-0 py-[100px] md:h-[450px] px-7 md:px-0 md:gap-0 gap-5 md:pl-[100px] bg-[var(--White)] ml-auto flex flex-col justify-center md:relative md:-translate-y-[320px]'>
                    <h2 className='text-4xl text-center md:text-start leading-none md:text-5xl uppercase text-[var(--Black)] [font-family:var(--second-font)]'>The leader in interactive VR</h2>
                    <p className='leading-8 text-[var(--Grey)] text-xl md:text-base'>Founded in 2011, Loopstudios has been producing world-class virtual reality
                        projects for some of the best companies around the globe. Our award-winning
                        creations have transformed businesses through digital experiences that bind
                        to their brand.</p>
                </div>
            </div>
        </main>
    );
}

export default Main;
