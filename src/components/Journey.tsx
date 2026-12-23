
import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const activities = [
  {
    number: '01',
    title: 'Education',
    marathi: 'शिक्षणातून प्रगती, ज्ञानातून परिवर्तन.',
    description:
      'Education creates opportunities and gives every individual the confidence to build a better future.',
    image: '/images/journey/education.png',
  },
  {
    number: '02',
    title: 'Social Awareness',
    marathi: 'जागृतीतून समतेचा मार्ग.',
    description:
      'We encourage awareness about equality, human rights, dignity and our responsibilities towards society.',
    image: '/images/journey/awareness.png',
  },
  {
    number: '03',
    title: 'Health Awareness',
    marathi: 'निरोगी समाज, सक्षम समाज.',
    description:
      'We promote health awareness and encourage communities to make informed and healthier choices.',
    image: '/images/journey/health.png',
  },
  {
    number: '04',
    title: 'Community Work',
    marathi: 'एकत्र येऊया, समाज घडवूया.',
    description:
      'We bring people together through participation, service and collective efforts for positive change.',
    image: '/images/journey/community.png',
  },
];

export default function BuddhaPath() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const isMarathi = window.location.pathname.startsWith('/mr');

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.journey-heading',
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative isolate h-[100svh] w-full overflow-hidden bg-[#F8F6EF] px-5 py-7 sm:px-8 md:px-12 md:py-8 lg:px-20"
    >
      {/* FULL SCREEN BACKGROUND IMAGES */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

        {activities.map((item, index) => (
          <img
            key={item.number}
            src={item.image}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full scale-110 object-cover blur-[7px] transition-opacity duration-700 ease-in-out ${
              active === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* IVORY OVERLAY */}
        <div className="absolute inset-0 bg-[#F8F6EF]/55" />

        {/* SOFT GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8F6EF]/10 via-transparent to-[#F8F6EF]/15" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-center">

        {/* SECTION HEADING */}
        <div className="journey-heading mb-6 shrink-0 md:mb-7">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B28A50] md:text-xs">
            {isMarathi ? 'आमचा प्रवास' : 'OUR JOURNEY'}
          </p>

          <h2 className="font-serif text-3xl leading-tight tracking-tight text-[#172B43] sm:text-4xl md:text-5xl lg:text-6xl">
            {isMarathi ? <>विचारातून <span className="text-[#B28A50]">कृतीकडे.</span></> : <>Wisdom into <span className="text-[#B28A50]">Action.</span></>}
          </h2>

          <p className="mt-2 max-w-xl text-xs leading-5 text-[#55534E] sm:text-sm md:mt-3 md:text-base md:leading-6">
            {isMarathi ? 'प्रज्ञा, समता आणि मानवतेच्या विचारांनी प्रेरित होऊन आम्ही अर्थपूर्ण विचारांचे कृतीत रूपांतर करतो.' : 'Inspired by wisdom, equality and humanity, we turn meaningful thoughts into meaningful actions.'}
          </p>
        </div>

        {/* ACTIVITY LIST */}
        <div className="journey-list w-full shrink-0 border-t border-[#DCD5C8]">
          {activities.map((item, index) => (
            <button
              key={item.number}
              type="button"
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              onClick={() =>
                setActive((current) =>
                  current === index ? null : index
                )
              }
              aria-pressed={active === index}
              aria-label={`${isMarathi ? ['शिक्षण', 'सामाजिक जागृती', 'आरोग्य जागृती', 'सामुदायिक कार्य'][index] : item.title}: ${isMarathi ? item.description : item.marathi}`}
              className={`journey-row group relative flex w-full min-w-0 items-center gap-2 border-b border-[#DCD5C8] px-1 py-3 text-left transition-all duration-500 sm:gap-3 sm:py-3.5 md:gap-6 md:px-4 md:py-4 ${
                active === index
                  ? 'bg-[#F8F6EF]/20'
                  : 'bg-transparent'
              }`}
            >
              {/* NUMBER */}
              <span
                className={`w-7 shrink-0 text-xs transition-colors duration-300 md:w-12 md:text-sm ${
                  active === index
                    ? 'text-[#B28A50]'
                    : 'text-[#77736A]'
                }`}
              >
                {item.number}
              </span>

              {/* TITLE AND MARATHI */}
              <div className="min-w-0 flex-1">
                <h3
                  className={`font-serif text-lg leading-tight transition-colors duration-300 sm:text-xl md:text-3xl ${
                    active === index
                      ? 'text-[#172B43]'
                      : 'text-[#344D68] group-hover:text-[#172B43]'
                  }`}
                >
                  {isMarathi ? ['शिक्षण', 'सामाजिक जागृती', 'आरोग्य जागृती', 'सामुदायिक कार्य'][index] : item.title}
                </h3>

                <p className="mt-1 text-[10px] leading-4 text-[#9A713C] sm:text-xs md:text-sm">
                  {isMarathi ? item.description : item.marathi}
                </p>
              </div>

              {/* SMALL IMAGE INSIDE ROW */}
              <div
                className={`relative h-10 w-14 shrink-0 overflow-hidden rounded-sm transition-all duration-500 ease-out sm:h-12 sm:w-16 md:h-14 md:w-20 ${
                  active === index
                    ? 'translate-x-0 scale-100 opacity-100'
                    : 'translate-x-2 scale-90 opacity-0'
                }`}
              >
                <img
                  src={item.image}
                  alt={isMarathi ? ['शिक्षण', 'सामाजिक जागृती', 'आरोग्य जागृती', 'सामुदायिक कार्य'][index] : item.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* ARROW */}
              <span
                className={`shrink-0 text-base transition-all duration-300 md:text-lg ${
                  active === index
                    ? 'translate-x-0 text-[#B28A50]'
                    : 'text-[#77736A]'
                }`}
              >
                ↗
              </span>
            </button>
          ))}
        </div>

        {/* CLOSING MESSAGE */}
        <div className="mt-6 shrink-0 text-center md:mt-7">
          <h3 className="font-serif text-xl text-[#172B43] sm:text-2xl md:text-3xl">
            {isMarathi ? <>छोटी कृती. <span className="text-[#B28A50]">मोठा बदल.</span></> : <>Small Actions. <span className="text-[#B28A50]">Meaningful Change.</span></>}
          </h3>

          <p className="mt-2 text-xs text-[#55534E] md:text-sm">
            {isMarathi ? 'परिवर्तनाची सुरुवात आपल्या कृतीतून होते.' : 'Positive change begins with the actions we take.'}
          </p>
        </div>

      </div>
    </section>
  );
}
