import './hero.css'
import Nav from './nav'

function Hero() {

  return (
    <section className="hero w-full bg-cover bg-center" role="main">
      <div className="hero__content max-w-[1140px] w-full mx-auto pt-10 flex flex-col justify-between h-[605px]">

        <Nav />

        <div className="hero__info md:mb-[100px] px-4 md:px-0">
          <h1 className="hero__title text-[3.2em] leading-none md:text-8xl uppercase w-1/1 md:w-3/5 p-5 border border-[var(--Grey)] text-[var(--Grey)] [font-family:var(--second-font)]">
            Immersive experiences that deliver
          </h1>
        </div>
      </div>
    </section>
  )
}

export default Hero
