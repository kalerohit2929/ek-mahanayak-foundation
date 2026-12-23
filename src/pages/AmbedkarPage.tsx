
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    number: '01',
    year: '1891 — EARLY LIFE',
    title: 'The Beginning',
    subtitle: 'A childhood that shaped a revolution.',
    description:
      'Dr. Bhimrao Ramji Ambedkar was born on 14 April 1891 in Mhow, Madhya Pradesh. His early life was marked by social discrimination and exclusion. Despite these hardships, he developed an extraordinary determination to pursue education and challenge injustice.',
    secondDescription:
      'The difficulties he experienced did not weaken his spirit. Instead, they shaped his resolve to build a society where every individual could live with dignity and equal opportunity.',
    highlight: 'परिस्थितीने त्यांना थांबवले नाही; त्यांनी इतिहास घडवला.',
    image: '/images/ambedkar/beginning.jpg',
    imageAlt: 'Historical portrait of Dr. Babasaheb Ambedkar',
  },
  {
    number: '02',
    year: 'EDUCATION — KNOWLEDGE',
    title: 'The Power of Education',
    subtitle: 'Knowledge became his greatest strength.',
    description:
      'Ambedkar pursued higher education at Columbia University in the United States and the London School of Economics in the United Kingdom. His academic journey reflected exceptional dedication and an unwavering belief in the transformative power of knowledge.',
    secondDescription:
      'For him, education was more than personal achievement. It was a means of developing awareness, independence and the strength to transform society.',
    highlight: 'शिक्षण हे परिवर्तनाचे सर्वात प्रभावी साधन आहे.',
    image: '/images/ambedkar/education.jpg',
    imageAlt: 'Dr. Ambedkar studying and working',
  },
  {
    number: '03',
    year: '1927 — SOCIAL JUSTICE',
    title: 'The Fight for Equality',
    subtitle: 'A voice that refused to remain unheard.',
    description:
      'Dr. Ambedkar dedicated his life to challenging untouchability and social discrimination. The Mahad Satyagraha of 1927 became a landmark in the struggle for equal access to public water. It represented a powerful demand for equal rights and human dignity.',
    secondDescription:
      'His struggle was not simply about access to a public resource. It was about the fundamental right of every human being to live with respect, freedom and equality.',
    highlight: 'समता हा प्रत्येक माणसाचा अधिकार आहे.',
    image: '/images/ambedkar/equality.jpg',
    imageAlt: 'Historical image representing the struggle for equality',
  },
  {
    number: '04',
    year: '1947 — CONSTITUTION',
    title: 'Architect of the Constitution',
    subtitle: 'A vision that shaped the democratic future of India.',
    description:
      'On 29 August 1947, Dr. Ambedkar was appointed Chairman of the Drafting Committee of the Constituent Assembly. His constitutional knowledge and leadership played a central role in shaping the Constitution of India, which was adopted on 26 November 1949.',
    secondDescription:
      'His vision upheld justice, liberty, equality and fraternity. These principles continue to guide India’s democratic journey and remain essential to the dignity and rights of its people.',
    highlight: 'न्याय, स्वातंत्र्य, समता आणि बंधुता — लोकशाहीचा खरा पाया.',
    image: '/images/ambedkar/constitution.jpg',
    imageAlt: 'Dr. Ambedkar with the Constitution of India',
  },
  {
    number: '05',
    year: '1956 — DEEKSHA BHOOMI',
    title: 'The Buddhist Journey',
    subtitle: 'A historic embrace of wisdom, equality and humanity.',
    description:
      'On 14 October 1956, at Deekshabhoomi in Nagpur, Dr. Ambedkar embraced Buddhism along with a large gathering of followers. This historic decision reflected his commitment to equality, compassion, reason and human dignity.',
    secondDescription:
      'His embrace of the Dhamma became a defining chapter in his life. The message of wisdom, compassion and equality continues to inspire generations.',
    highlight: 'प्रज्ञा, करुणा आणि समतेचा मार्ग.',
    image: '/images/ambedkar/buddhist-journey.jpg',
    imageAlt: 'Deekshabhoomi in Nagpur',
  },
];

type ChapterProps = {
  chapter: (typeof chapters)[number];
  reverse: boolean;
  dark: boolean;
};

function Chapter({ chapter, reverse, dark }: ChapterProps) {
  return (
    <section
      className={`relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32 ${
        dark
          ? 'bg-[#172B43] text-[#F8F6EF]'
          : 'bg-[#F8F6EF] text-[#34332D]'
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
            reverse ? 'lg:[&>*:first-child]:order-2' : ''
          }`}
        >
          {/* Historical image */}
          <div className="chapter-image relative">
            <div
              className={`absolute -inset-3 rounded-sm border ${
                dark
                  ? 'border-[#D8C49C]/30'
                  : 'border-[#B59A6C]/40'
              }`}
            />

            <div className="relative aspect-[4/5] max-h-[650px] overflow-hidden bg-[#D7D1C4]">
              <img
                src={chapter.image}
                alt={chapter.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-[1.035]"
              />

              <div
                className={`absolute inset-0 ${
                  dark
                    ? 'bg-gradient-to-t from-[#172B43]/40 to-transparent'
                    : 'bg-gradient-to-t from-[#34332D]/20 to-transparent'
                }`}
              />

              <div className="absolute bottom-5 left-5 text-xs tracking-[0.25em] text-white">
                {chapter.year}
              </div>
            </div>
          </div>

          {/* Chapter content */}
          <div className="chapter-content">
            <div
              className={`mb-7 flex items-center gap-4 text-xs tracking-[0.3em] ${
                dark ? 'text-[#D8C49C]' : 'text-[#967A4F]'
              }`}
            >
              <span>{chapter.number}</span>
              <span className="h-px w-12 bg-current" />
              <span>THE LIFE & LEGACY</span>
            </div>

            <h2
              className={`font-serif text-4xl leading-[1.12] sm:text-5xl lg:text-6xl ${
                dark ? 'text-[#F8F6EF]' : 'text-[#344D68]'
              }`}
            >
              {chapter.title}
            </h2>

            <p
              className={`mt-5 text-lg leading-relaxed ${
                dark ? 'text-[#D8C49C]' : 'text-[#967A4F]'
              }`}
            >
              {chapter.subtitle}
            </p>

            <div
              className={`my-8 h-px w-full ${
                dark ? 'bg-[#D8C49C]/30' : 'bg-[#B59A6C]/40'
              }`}
            />

            <p
              className={`text-[15px] leading-[2] ${
                dark ? 'text-[#E3E6EA]' : 'text-[#57564F]'
              }`}
            >
              {chapter.description}
            </p>

            <p
              className={`mt-6 text-[15px] leading-[2] ${
                dark ? 'text-[#E3E6EA]' : 'text-[#57564F]'
              }`}
            >
              {chapter.secondDescription}
            </p>

            <div
              className={`mt-9 border-l-2 py-2 pl-5 ${
                dark ? 'border-[#D8C49C]' : 'border-[#967A4F]'
              }`}
            >
              <p
                className={`font-serif text-lg italic leading-relaxed ${
                  dark ? 'text-[#D8C49C]' : 'text-[#967A4F]'
                }`}
              >
                “{chapter.highlight}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AmbedkarPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ambedkar-hero-content > *',
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.16,
          ease: 'power3.out',
          delay: 0.2,
        }
      );

      gsap.fromTo(
        '.ambedkar-hero-image',
        { scale: 1.12, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 1.6,
          ease: 'power3.out',
          delay: 0.1,
        }
      );

      gsap.utils
        .toArray<HTMLElement>('.chapter-image, .chapter-content')
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 55, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 82%',
                once: true,
              },
            }
          );
        });

      gsap.fromTo(
        '.dedication-content > *',
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.16,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ambedkar-dedication',
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="overflow-hidden bg-[#F8F6EF]">
      {/* HERO */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#172B43] px-5 py-24 text-[#F8F6EF] sm:px-8 lg:min-h-screen lg:px-12">
        <div className="absolute inset-0">
          <img
            src="/images/ambedkar/hero.jpg"
            alt=""
            className="ambedkar-hero-image h-full w-full object-cover object-top opacity-35"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#172B43] via-[#172B43]/85 to-[#172B43]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#172B43] via-transparent to-[#172B43]/30" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="ambedkar-hero-content">
            <p className="mb-7 text-xs tracking-[0.3em] text-[#D8C49C] sm:text-sm">
              A LIFE THAT CHANGED HISTORY
            </p>

            <h1 className="font-serif text-5xl leading-[1.05] sm:text-7xl lg:text-[6.5rem]">
              DR. B. R.
              <span className="mt-2 block text-[#D8C49C]">
                AMBEDKAR
              </span>
            </h1>

            <h2 className="mt-7 font-serif text-3xl text-[#F8F6EF] sm:text-4xl">
              डॉ. बाबासाहेब आंबेडकर
            </h2>

            <div className="my-8 h-px w-24 bg-[#D8C49C]" />

            <p className="max-w-xl text-lg leading-relaxed text-[#E0E4E9] sm:text-xl">
              The Man. The Vision. The Revolution.
            </p>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#D8C49C] sm:text-lg">
              ज्ञान, धैर्य आणि समतेचा ऐतिहासिक प्रवास.
            </p>

            <p className="mt-8 max-w-lg text-sm leading-8 text-[#D6DCE4]">
              Discover the life of a visionary whose courage,
              knowledge and determination helped reshape India.
            </p>

            <a
              href="#ambedkar-chapter-01"
              className="mt-10 inline-flex items-center gap-4 border border-[#D8C49C]/70 px-7 py-4 text-xs tracking-[0.2em] text-[#F8F6EF] transition-all duration-300 hover:bg-[#D8C49C] hover:text-[#172B43]"
            >
              EXPLORE HIS JOURNEY <span>↓</span>
            </a>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="relative h-[530px] w-[380px] overflow-hidden rounded-t-[190px] border border-[#D8C49C]/50">
              <img
                src="/images/ambedkar/portrait.jpg"
                alt="Portrait of Dr. Babasaheb Ambedkar"
                className="h-full w-full object-cover object-top"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#172B43]/60 to-transparent" />

              <div className="absolute bottom-7 left-0 right-0 text-center font-serif text-xl text-white">
                1891 — 1956
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-5xl text-[#D8C49C]/40 lg:block">
          ☸
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#EAE4D8] px-5 py-20 text-center sm:px-8">
        <p className="text-xs tracking-[0.35em] text-[#967A4F]">
          HIS LIFE · HIS STRUGGLE · HIS LEGACY
        </p>

        <h2 className="mx-auto mt-6 max-w-4xl font-serif text-3xl leading-tight text-[#344D68] sm:text-5xl">
          A Journey That Continues to Inspire Generations.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#68665F]">
          Every chapter of his life tells a story of determination,
          knowledge and an unwavering commitment to human dignity.
        </p>

        <p className="mx-auto mt-5 max-w-2xl font-serif text-xl text-[#967A4F]">
          संघर्षातून घडलेले एक महान व्यक्तिमत्त्व.
        </p>
      </section>

      {/* FIVE HISTORICAL CHAPTERS */}
      {chapters.map((chapter, index) => (
        <div
          id={`ambedkar-chapter-${chapter.number}`}
          key={chapter.number}
        >
          <Chapter
            chapter={chapter}
            reverse={index % 2 === 1}
            dark={index % 2 === 1}
          />
        </div>
      ))}

      {/* FINAL DEDICATION */}
      <section className="ambedkar-dedication relative overflow-hidden bg-[#172B43] px-5 py-28 text-[#F8F6EF] sm:px-8 lg:py-36">
        <div className="absolute -right-20 -top-20 text-[300px] leading-none text-[#D8C49C]/[0.035]">
          ☸
        </div>

        <div className="dedication-content relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-[420px]">
            <div className="absolute -inset-3 rounded-t-[220px] border border-[#D8C49C]/40" />

            <div className="aspect-[4/5] overflow-hidden rounded-t-[210px] bg-[#263D55]">
              <img
                src="/images/ambedkar/dedication.jpg"
                alt="Dr. Babasaheb Ambedkar"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="text-center lg:text-left">
            <p className="text-xs tracking-[0.35em] text-[#D8C49C]">
              A TRIBUTE OF GRATITUDE
            </p>

            <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              We Are What We Are
              <span className="block text-[#D8C49C]">
                Because of Them.
              </span>
            </h2>

            <h3 className="mt-7 font-serif text-2xl leading-relaxed text-[#D8C49C] sm:text-3xl">
              आज आपण जे काही आहोत,
              <span className="block">
                ते त्यांच्या संघर्षामुळेच.
              </span>
            </h3>

            <p className="mt-9 text-base leading-8 text-[#E3E6EA]">
              Our rights. Our dignity. Our opportunities.
              Their struggle. Their sacrifice. Their legacy.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-[#D8C49C]">
              आपले हक्क. आपला स्वाभिमान. त्यांच्या संघर्षाचा
              अमूल्य वारसा.
            </p>

            <div className="my-9 mx-auto h-px w-20 bg-[#D8C49C] lg:mx-0" />

            <p className="text-sm leading-8 text-[#D6DCE4]">
              With deepest gratitude to Dr. Babasaheb Ambedkar
              and all those who struggled for equality, justice,
              education and human dignity.
            </p>

            <p className="mt-5 text-base leading-8 text-[#D8C49C]">
              समता, न्याय आणि मानवी प्रतिष्ठेसाठी संघर्ष
              करणाऱ्या सर्व महान व्यक्तींना कृतज्ञतापूर्वक अभिवादन.
            </p>

            <p className="mt-12 font-serif text-xl italic text-[#D8C49C]">
              Forever remembered. Forever respected.
            </p>

            <p className="mt-3 font-serif text-lg text-[#F8F6EF]">
              सदैव स्मरणात. सदैव आदरात.
            </p>
          </div>
        </div>

        <p className="relative mt-24 text-center text-[10px] tracking-[0.3em] text-[#D8C49C]/70">
          THEIR STRUGGLE IS OUR HISTORY · THEIR LEGACY IS OUR PRIDE
        </p>
      </section>
    </main>
  );
}
