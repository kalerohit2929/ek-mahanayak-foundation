
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  {
    number: '01',
    label: 'THE BEGINNING',
    title: 'The Emergence of Buddhism',
    description:
      'After attaining enlightenment at Bodh Gaya, Gautama Buddha began sharing his understanding of life, suffering and liberation. His teachings introduced a path guided by wisdom, ethical living and compassion.',
    punchline:
      'A search for truth became a path that would guide generations.',
    image: '/images/philosophy/buddha-emergence.png',
    alt: 'Gautama Buddha beneath the Bodhi tree',
    mrTitle: 'बौद्ध धम्माचा उदय', mrLabel: 'सुरुवात', mrDescription: 'बोधगया येथे ज्ञानप्राप्तीनंतर गौतम बुद्धांनी जीवन, दुःख आणि मुक्ती यांविषयीचे आपले विचार लोकांपर्यंत पोहोचवण्यास सुरुवात केली. प्रज्ञा, नैतिक आचरण आणि करुणेवर आधारित मार्ग त्यांनी जगाला दिला.', mrPunchline: 'सत्याच्या शोधातून पिढ्यान्पिढ्या मार्गदर्शन करणारा धम्ममार्ग निर्माण झाला.' ,
  },
  {
    number: '02',
    label: 'THE TEACHINGS',
    title: 'Wisdom Reaches Generations',
    description:
      'At Sarnath, Buddha delivered his first teaching to five companions. Through the Middle Way and the Four Noble Truths, he shared a message that would travel across generations and inspire people to live with awareness and compassion.',
    punchline:
      'The light of wisdom grows brighter when it is shared.',
    image: '/images/philosophy/buddha-teachings.png',
    alt: 'Buddha teaching his disciples',
    mrTitle: 'ज्ञानाचा पिढ्यान्पिढ्या प्रवास', mrLabel: 'धम्मोपदेश', mrDescription: 'सारनाथ येथे बुद्धांनी आपल्या पाच सहकाऱ्यांना पहिला उपदेश दिला. मध्यम मार्ग आणि चार आर्यसत्यांच्या माध्यमातून त्यांनी जागरूकता व करुणेने जगण्याचा संदेश दिला.', mrPunchline: 'ज्ञानाचा प्रकाश वाटल्याने अधिक उजळतो.' ,
  },
  {
    number: '03',
    label: 'A NEW CHAPTER',
    title: 'A Historic Step Towards Equality',
    description:
      'On 14 October 1956, Dr. Babasaheb Ambedkar embraced Buddhism at Deekshabhoomi, Nagpur, along with a large gathering of followers. He connected Buddhist principles with a movement for liberty, equality, fraternity and human dignity.',
    punchline:
      'A historic choice gave new direction to the struggle for equality.',
    image: '/images/philosophy/ambedkar-chapter.png',
    alt: 'Dr Babasaheb Ambedkar and the Buddhist conversion movement',
    mrTitle: 'समतेच्या दिशेने ऐतिहासिक पाऊल', mrLabel: 'नवा अध्याय', mrDescription: '१४ ऑक्टोबर १९५६ रोजी नागपूरच्या दीक्षाभूमी येथे डॉ. बाबासाहेब आंबेडकरांनी मोठ्या जनसमुदायासह बौद्ध धम्माची दीक्षा घेतली. त्यांनी बौद्ध तत्त्वांना स्वातंत्र्य, समता, बंधुता आणि मानवी प्रतिष्ठेच्या चळवळीशी जोडले.', mrPunchline: 'एका ऐतिहासिक निर्णयाने समतेच्या संघर्षाला नवी दिशा दिली.' ,
  },
  {
    number: '04',
    label: 'THE JOURNEY CONTINUES',
    title: 'The Path Continues Through Us',
    description:
      'Their journey continues through every generation that chooses knowledge over ignorance, equality over discrimination and compassion over indifference. It is our responsibility to carry these ideals into everyday life.',
    punchline:
      'The path was shown by them. The journey continues through us.',
    image: '/images/philosophy/journey-continues.png',
    alt: 'People walking together towards a bright horizon',
    mrTitle: 'आपल्यातून पुढे जाणारा मार्ग', mrLabel: 'प्रवास सुरूच', mrDescription: 'अज्ञानाऐवजी ज्ञान, भेदभावाऐवजी समता आणि उदासीनतेऐवजी करुणा निवडणाऱ्या प्रत्येक पिढीतून त्यांचा प्रवास पुढे सुरू राहतो. या आदर्शांना दैनंदिन जीवनात उतरवणे ही आपली जबाबदारी आहे.', mrPunchline: 'मार्ग त्यांनी दाखवला; आता तो पुढे नेण्याची जबाबदारी आपली आहे.' ,
  },
];

export default function Philosophy() {
  const isMarathi = window.location.pathname.startsWith('/mr');
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const sceneElements = gsap.utils.toArray<HTMLElement>(
        '.philosophy-scene'
      );

      if (!sceneElements.length) return;

      gsap.set(sceneElements, { autoAlpha: 0 });
      gsap.set(sceneElements[0], { autoAlpha: 1 });

      sceneElements.forEach((scene) => {
        gsap.set(scene.querySelector('.philosophy-art'), {
          clipPath: 'inset(100% 0% 0% 0%)',
          scale: 1.04,
        });

        gsap.set(scene.querySelector('.philosophy-bg'), {
          scale: 1.08,
        });

        gsap.set(
          [
            scene.querySelector('.philosophy-heading'),
            scene.querySelector('.philosophy-info'),
            scene.querySelector('.philosophy-punchline'),
          ],
          {
            y: 25,
            autoAlpha: 0,
          }
        );

        gsap.set(scene.querySelector('.scene-progress'), {
          scaleX: 0,
          transformOrigin: 'left center',
        });
      });

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=5600',
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      sceneElements.forEach((scene, index) => {
        const art = scene.querySelector('.philosophy-art');
        const background = scene.querySelector('.philosophy-bg');
        const heading = scene.querySelector('.philosophy-heading');
        const info = scene.querySelector('.philosophy-info');
        const punchline = scene.querySelector('.philosophy-punchline');
        const progress = scene.querySelector('.scene-progress');

        // Reveal illustration
        timeline.to(
          art,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.4,
          },
          '+=0.1'
        );

        // Reveal heading
        timeline.to(
          heading,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          '-=0.65'
        );

        // Reveal historical information
        timeline.to(
          info,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          '-=0.35'
        );

        // Reveal punchline
        timeline.to(
          punchline,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          '-=0.35'
        );

        // Background zoom
        timeline.to(
          background,
          {
            scale: 1.18,
            duration: 2.5,
            ease: 'none',
          },
          '-=0.8'
        );

        // Progress bar
        timeline.to(
          progress,
          {
            scaleX: 1,
            duration: 2.5,
            ease: 'none',
          },
          '<'
        );

        // Reading time
        timeline.to({}, { duration: 0.8 });

        if (index !== sceneElements.length - 1) {
          timeline.to(
            [heading, info, punchline],
            {
              y: -18,
              autoAlpha: 0,
              duration: 0.5,
              stagger: 0.05,
            }
          );

          timeline.to(
            scene,
            {
              autoAlpha: 0,
              duration: 0.6,
            },
            '-=0.15'
          );

          timeline.set(sceneElements[index + 1], {
            autoAlpha: 1,
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative h-[100svh] min-h-[680px] overflow-hidden bg-[#F8F6EF] text-[#34332D]"
    >
      {scenes.map((scene, index) => (
        <article
          key={scene.number}
          className="philosophy-scene absolute inset-0 overflow-hidden"
          style={{ zIndex: index + 1 }}
        >
          {/* FULL SCREEN BLURRED BACKGROUND */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={scene.image}
              alt=""
              aria-hidden="true"
              className="philosophy-bg absolute inset-0 h-full w-full scale-110 object-cover blur-[10px] opacity-70"
              draggable={false}
            />

            <div className="absolute inset-0 bg-[#F8F6EF]/20" />

            <div className="absolute inset-0 bg-gradient-to-b from-[#F8F6EF]/35 via-transparent to-[#F8F6EF]/75" />
          </div>

          {/* HEADING */}
          {/* RESPONSIVE HEADING */}
          {/* RESPONSIVE HEADING */}
          <div className="philosophy-heading absolute inset-x-0 top-0 z-20 px-4 pt-14 text-center sm:px-6 sm:pt-16 md:pt-12">
            <p className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-[#9A8051] sm:text-xs">
              {scene.number}
              <span className="mx-2">/</span>
              {isMarathi ? scene.mrLabel : scene.label}
            </p>

            <h2 className="mx-auto max-w-4xl font-serif text-[clamp(1.5rem,3vw,2.7rem)] leading-[1.12] tracking-[-0.025em] text-[#344D68]">
              {isMarathi ? scene.mrTitle : scene.title}
            </h2>
          </div>

          {/* SHARP FOREGROUND ILLUSTRATION */}
          {/* SHARP FOREGROUND ILLUSTRATION */}
          <div className="absolute inset-x-0 bottom-[260px] top-[190px] z-10 flex items-center justify-center px-4 sm:bottom-[245px] sm:top-[175px] md:px-8 lg:top-[175px]">
            <img
              src={scene.image}
              alt={scene.alt}
              className="philosophy-art h-full w-full object-contain drop-shadow-[0_12px_25px_rgba(52,77,104,0.10)]"
              draggable={false}
            />
          </div>

          {/* INFORMATION PANEL */}
          <div className="absolute inset-x-0 bottom-0 z-20 border-t border-[#D8C49C]/80 bg-[#F8F6EF]/90 px-5 pb-5 pt-4 backdrop-blur-xl sm:px-8 sm:pb-7 sm:pt-5">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-10">

              {/* HISTORICAL INFORMATION */}
              <div className="philosophy-info">
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A8051] sm:text-[10px]">
                  {isMarathi ? 'या प्रसंगामागील इतिहास' : 'THE STORY BEHIND THE MOMENT'}
                </p>

                <p className="max-w-3xl text-xs leading-[1.7] text-[#625F57] sm:text-sm sm:leading-6">
                  {isMarathi ? scene.mrDescription : scene.description}
                </p>
              </div>

              {/* PUNCHLINE */}
              <div className="philosophy-punchline border-l-0 border-[#D8C49C] pl-0 md:border-l md:pl-6">
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A8051] sm:text-[10px]">
                  {isMarathi ? 'पुढे घेऊन जाण्याचा विचार' : 'A THOUGHT TO CARRY FORWARD'}
                </p>

                <p className="font-serif text-lg leading-snug text-[#344D68] sm:text-xl md:text-2xl">
                  “{isMarathi ? scene.mrPunchline : scene.punchline}”
                </p>
              </div>
            </div>

            {/* SCENE PROGRESS */}
            <div className="mx-auto mt-4 flex max-w-6xl gap-2">
              {scenes.map((item, i) => (
                <div
                  key={item.number}
                  className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#D8C49C]/40"
                >
                  {i === index && (
                    <div className="scene-progress absolute inset-0 rounded-full bg-[#B99B63]" />
                  )}

                  {i < index && (
                    <div className="absolute inset-0 rounded-full bg-[#B99B63]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
