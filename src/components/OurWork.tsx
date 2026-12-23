
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

type WorkImage = {
  title: string;
  titleEn: string;
  image: string;
};

type WorkRow = {
  category: string;
  direction: 'left' | 'right';
  duration: number;
  images: WorkImage[];
};

const workRows: WorkRow[] = [
  {
  category: 'HEALTH & WELLNESS',
  direction: 'left',
  duration: 40,
  images: [
    { title: 'आरोग्य हीच खरी संपत्ती', titleEn: 'Health is our true wealth', image: '/images/our-work/R7.jpg' },
    { title: 'निरोगी जीवनाचा संकल्प', titleEn: 'A commitment to healthier living', image: '/images/our-work/R8.jpg' },
    { title: 'आरोग्य तपासणी, निरोगी उद्याची सुरुवात', titleEn: 'Health check-ups for a healthier tomorrow', image: '/images/our-work/R3.jpeg' },
    { title: 'आरोग्य जागृतीतून जनहिताचा संदेश', titleEn: 'A message of public well-being through awareness', image: '/images/our-work/R6.jpg' },
    { title: 'प्रत्येकासाठी आरोग्य, सर्वांसाठी काळजी', titleEn: 'Health for everyone, care for all', image: '/images/our-work/R5.jpg' },
  ],
},
 {
  category: 'COMMUNITY WELFARE & FOOD DISTRIBUTION',
  direction: 'right',
  duration: 44,
  images: [
    { title: 'अन्नदानातून माणुसकीचा संदेश', titleEn: 'Sharing food, spreading humanity', image: '/images/our-work/O1.jpg' },
    { title: 'एका घासातून मायेची जाणीव', titleEn: 'A little food, a lot of kindness', image: '/images/our-work/O2.jpg' },
    { title: 'गरजूंच्या सेवेतून समाधान', titleEn: 'Finding purpose in serving those in need', image: '/images/our-work/O3.jpg' },
    { title: 'मदतीचा हात, माणुसकीची साथ', titleEn: 'A helping hand, a humane connection', image: '/images/our-work/O4.jpg' },
    { title: 'एकत्र येऊन आनंद वाटूया', titleEn: 'Together, let us share happiness', image: '/images/our-work/O5.jpeg' },
  ],
},
  {
  category: 'CULTURAL & HISTORICAL CELEBRATIONS',
  direction: 'left',
  duration: 42,
  images: [
    { title: 'महापुरुषांच्या विचारांचा जागर', titleEn: 'Celebrating the ideals of great leaders', image: '/images/our-work/H1.jpeg' },
    { title: 'जय भीम! समतेचा विचार, परिवर्तनाचा संकल्प', titleEn: 'Jai Bhim! Equality in thought, change in action', image: '/images/our-work/H4.jpeg' },
    { title: 'जयंती उत्सवातून विचारांचा वारसा जपूया', titleEn: 'Honouring their legacy through celebrations', image: '/images/our-work/H6.jpeg' },
    { title: 'शिवजयंतीचा उत्सव, स्वराज्याचा अभिमान', titleEn: 'Celebrating Shiv Jayanti and the pride of Swarajya', image: '/images/our-work/H2.jpeg' },
    { title: 'शिवरायांच्या शौर्याचा आणि स्वराज्याचा गौरव', titleEn: 'Honouring Shivaji Maharaj and the spirit of Swarajya', image: '/images/our-work/H4.jpeg' },
  ],
},
];

function WorkImageCard({ item, isMarathi }: { item: WorkImage; isMarathi: boolean }) {
  return (
    <div 
    className="group relative h-[135px] w-[190px] shrink-0 overflow-hidden rounded-xl bg-[#E8E4D9] sm:h-[170px] sm:w-[250px] lg:h-[195px] lg:w-[290px] xl:h-[205px] xl:w-[310px]">
      <img
        src={item.image}
        alt={isMarathi ? item.title : item.titleEn}
        loading="lazy"
        draggable={false}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#101722]/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <p className="text-xs font-medium tracking-wide text-white sm:text-sm">
          {isMarathi ? item.title : item.titleEn}
        </p>
      </div>
    </div>
  );
}

export default function OurWork() {
  const isMarathi = window.location.pathname.startsWith('/mr');
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tweenRefs = useRef<(gsap.core.Tween | null)[]>([]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        normalMotion: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const conditions = context.conditions as {
          reduceMotion: boolean;
          normalMotion: boolean;
        };

        if (conditions.reduceMotion) return;

        workRows.forEach((row, index) => {
          const track = trackRefs.current[index];
          if (!track) return;

          const fromX = row.direction === 'left' ? 0 : -50;
          const toX = row.direction === 'left' ? -50 : 0;

          const tween = gsap.fromTo(
            track,
            { xPercent: fromX },
            {
              xPercent: toX,
              duration: row.duration,
              ease: 'none',
              repeat: -1,
            }
          );

          tweenRefs.current[index] = tween;
        });

        return () => {
          tweenRefs.current.forEach((tween) => tween?.kill());
          tweenRefs.current = [];
        };
      }
    );

    return () => mm.revert();
  }, []);

  const pauseRow = (index: number) => {
    tweenRefs.current[index]?.pause();
  };

  const playRow = (index: number) => {
    tweenRefs.current[index]?.play();
  };

  return (
    <section
      ref={sectionRef}
      id="our-work"
     className="relative overflow-hidden bg-[#F8F6EF] pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Heading */}
      <div className="mx-auto mb-12 max-w-7xl px-5 text-center sm:mb-16 sm:px-8">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A58B55] sm:text-xs">
          {isMarathi ? 'एक महानायक फाउंडेशन · आमचे कार्य' : 'EK MAHANAYAK FOUNDATION · OUR WORK'}
        </p>

        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#263B35] sm:text-5xl lg:text-6xl">
          {isMarathi ? <>एक ध्येय. <br className="sm:hidden" />असंख्य प्रयत्न.</> : <>One Mission. <br className="sm:hidden" />Countless Efforts.</>}
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#77766F] sm:text-base">
          {isMarathi ? 'विविध उपक्रम, विविध माणसे आणि एकच सामायिक ध्येय — अर्थपूर्ण कृतीतून अधिक चांगला समाज घडवणे.' : 'Different initiatives. Different people. One shared purpose — building a better society through meaningful action.'}
        </p>
      </div>

      {/* Three continuous moving rows */}
      <div className="space-y-6 sm:space-y-8 lg:space-y-9">
        {workRows.map((row, rowIndex) => (
          <div key={isMarathi ? ['आरोग्य आणि कल्याण', 'समाजकल्याण आणि अन्नदान', 'सांस्कृतिक आणि ऐतिहासिक उत्सव'][rowIndex] : row.category}>
            <div className="mx-auto mb-3 flex max-w-7xl items-center justify-between px-5 sm:px-8">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#77766F] sm:text-[10px]">
                {isMarathi ? ['आरोग्य आणि कल्याण', 'समाजकल्याण आणि अन्नदान', 'सांस्कृतिक आणि ऐतिहासिक उत्सव'][rowIndex] : row.category}
              </p>

              <span className="text-[10px] tracking-wider text-[#A58B55]">
                0{rowIndex + 1} / 03
              </span>
            </div>

            <div
              className="overflow-hidden"
              onMouseEnter={() => pauseRow(rowIndex)}
              onMouseLeave={() => playRow(rowIndex)}
              onFocus={() => pauseRow(rowIndex)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  playRow(rowIndex);
                }
              }}
            >
              <div
                ref={(element) => {
                  trackRefs.current[rowIndex] = element;
                }}
                className="flex w-max gap-3 pl-3 sm:gap-5 sm:pl-5"
              >
                {[...row.images, ...row.images].map((item, imageIndex) => (
                  <WorkImageCard
                    key={`${isMarathi ? ['आरोग्य आणि कल्याण', 'समाजकल्याण आणि अन्नदान', 'सांस्कृतिक आणि ऐतिहासिक उत्सव'][rowIndex] : row.category}-${imageIndex}`}
                    item={item}
                    isMarathi={isMarathi}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Closing message */}
      <div className="mx-auto mt-16 max-w-7xl px-5 text-center sm:mt-20 sm:px-8">
        <div className="mx-auto mb-5 h-px w-16 bg-[#B9A477]" />

        <h3 className="text-xl font-medium tracking-tight text-[#263B35] sm:text-3xl">
          {isMarathi ? 'बदल आपल्या कृतीतून दिसतो.' : 'Change Is Seen in What We Do.'}
        </h3>

        <p className="mt-3 text-sm text-[#77766F] sm:text-base">
          {isMarathi ? 'बदल घडवण्यासाठी विचार पुरेसा नाही, कृतीही आवश्यक आहे.' : 'Ideas matter, but meaningful change also requires action.'}
        </p>
      </div>
    </section>
  );
}
