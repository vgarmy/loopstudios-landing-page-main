import './creations.css';

function Creations() {
    const creations = [
        { title: 'Deep Earth' },
        { title: 'Night Arcade' },
        { title: 'Soccer team vr' },
        { title: 'The grid' },
        { title: 'From up above vr' },
        { title: 'Pocket borealis' },
        { title: 'The curiosity' },
        { title: 'Make it fisheye' },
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

            <section
                className="creations__boxes px-4 md:px-0 max-w-[1140px] w-full mx-auto flex flex-col md:flex-row flex-wrap gap-y-5 justify-between mt-[100px]"
                role="region"
                aria-label="Our creations carousel"
                tabIndex={0}
            >
                {creations.map((item, index) => (
                    <div
                        key={index}
                        className={`creation-card bg-image-${index} relative h-[200px] md:h-[450px] md:w-[calc(25%-1rem)] bg-cover bg-center flex items-end p-6 text-white hover:text-[var(--Black)] after:content-[''] after:absolute after:inset-0 after:bg-white after:opacity-0 hover:after:opacity-80 after:transition after:duration-300 cursor-pointer`}
                        tabIndex={0}
                    >
                        <h4 className="relative z-10 text-3xl md:text-[2em] w-1/2 md:w-3/4 uppercase font-bold [font-family:var(--second-font)]">
                            {item.title}
                        </h4>
                    </div>
                ))}
            </section>
        </section>

    );
}

export default Creations;
