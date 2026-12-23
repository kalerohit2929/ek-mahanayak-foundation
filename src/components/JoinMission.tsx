
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    number: '01',
    label: 'GIVE YOUR TIME',
    title: 'Volunteer',
    description:
      'Your time, knowledge and skills can make a meaningful difference. Join hands with us and contribute to initiatives that empower communities.',
    thought: 'Small efforts. Meaningful change.',
  },
  {
    number: '02',
    label: 'BE PART OF THE ACTION',
    title: 'Participate',
    description:
      'Take part in educational programs, awareness campaigns and community activities. Every active voice makes our collective effort stronger.',
    thought: 'Be present. Be involved. Make an impact.',
  },
  {
    number: '03',
    label: 'MAKE A CONTRIBUTION',
    title: 'Support',
    description:
      'Every contribution matters. Share your resources, ideas or encouragement to help meaningful initiatives reach more people.',
    thought: 'Together, we can do more.',
  },
  {
    number: '04',
    label: 'SPREAD THE MESSAGE',
    title: 'Connect',
    description:
      'Bring people together and spread the values of wisdom, equality and humanity. Help the message reach the next generation.',
    thought: 'One connection can inspire many.',
  },
];

export default function JoinMission() {
  const isMarathi = window.location.pathname.startsWith('/mr');
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mission-heading',
        {
          y: 35,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.mission-heading',
            start: 'top 85%',
          },
        }
      );

      gsap.fromTo(
        '.mission-card',
        {
          y: 65,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.mission-grid',
            start: 'top 80%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="join-mission"
      className="relative overflow-hidden bg-[#F8F6EF] px-5 pt-12 pb-16 text-[#34332D] sm:px-8 sm:pt-16 sm:pb-20"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#D8C49C]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#344D68]/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* HEADING */}
        <div className="mission-heading mb-12 text-center sm:mb-16">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.28em] text-[#A18452] sm:text-xs">
            {isMarathi ? 'पुढचे पाऊल तुमच्यापासून सुरू होते' : 'THE NEXT STEP BEGINS WITH YOU'}
          </p>

          <h2 className="font-serif text-3xl leading-tight text-[#344D68] sm:text-4xl md:text-5xl">
            {isMarathi ? 'बदलाचा भाग व्हा' : 'Be Part of the Change'}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-xs leading-7 text-[#77736A] sm:text-sm">
            {isMarathi ? 'आपण एकत्र चाललो तर परिवर्तनाचा प्रवास अधिक सक्षम होतो. तुमचे योगदान उद्याचा समाज अधिक चांगला घडवू शकते.' : 'A journey of change becomes stronger when we walk it together. Your contribution can help create a better tomorrow.'}
          </p>
        </div>

        {/* INTRODUCTION RECTANGLE */}
        <div className="mission-card mb-6 grid overflow-hidden rounded-2xl bg-[#344D68] shadow-[0_15px_45px_rgba(52,77,104,0.12)] md:grid-cols-2">

          <div className="relative min-h-[220px] overflow-hidden md:min-h-[300px]">
            <img
              src="/images/impact/community-work.png"
              alt="Community members working together"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#172B40]/70 to-transparent" />

            <p className="absolute bottom-6 left-6 text-[10px] font-semibold tracking-[0.22em] text-[#F1D9A9]">
              EK MAHANAYAK FOUNDATION
            </p>
          </div>

          <div className="flex flex-col justify-center px-7 py-9 sm:px-10 md:px-12">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.24em] text-[#D8C49C]">
              {isMarathi ? 'एक सामायिक जबाबदारी' : 'A SHARED RESPONSIBILITY'}
            </p>

            <h3 className="font-serif text-3xl leading-tight text-[#F8F6EF] sm:text-4xl">
              {isMarathi ? 'तुमच्यासोबत हा प्रवास पुढे जातो.' : 'The Journey Continues With You.'}
            </h3>

            <p className="mt-5 text-xs leading-7 text-[#E4E7E8]/85 sm:text-sm sm:leading-8">
              {isMarathi ? 'प्रत्येक अर्थपूर्ण बदलाची सुरुवात कोणीतरी पहिले पाऊल उचलल्याने होते. प्रज्ञा, समता आणि मानवतेची मूल्ये कृतीत उतरवली की अधिक बळकट होतात.' : 'Every meaningful change begins with someone taking the first step. The values of wisdom, equality and humanity become stronger when we put them into action.'}
            </p>

            <div className="mt-7 flex items-center gap-3 text-[9px] font-semibold tracking-[0.2em] text-[#D8C49C] sm:text-xs">
              <span className="h-px w-9 bg-[#D8C49C]" />
              {isMarathi ? 'तुमचे योगदान महत्त्वाचे आहे' : 'YOUR CONTRIBUTION MATTERS'}
            </div>
          </div>
        </div>

        {/* RECTANGULAR PARTICIPATION BOXES */}
        <div className="mission-grid grid grid-cols-1 gap-5 md:grid-cols-2">

          {cards.map((card) => (
            <article
              key={card.number}
              className="mission-card group relative min-h-[280px] overflow-hidden rounded-2xl border border-[#D8C49C]/50 bg-[#F2EEE4] p-7 shadow-[0_8px_30px_rgba(52,77,104,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-[#B99B63] hover:shadow-[0_20px_45px_rgba(52,77,104,0.12)] sm:p-9"
            >
              {/* TOP */}
              <div className="flex items-center justify-between">
                <p className="text-[9px] font-semibold tracking-[0.24em] text-[#A18452] sm:text-xs">
                  {isMarathi ? ['आपला वेळ द्या', 'उपक्रमात सहभागी व्हा', 'योगदान द्या', 'संदेश पोहोचवा'][Number(card.number) - 1] : card.label}
                </p>

                <span className="font-serif text-3xl text-[#B99B63]/50 transition-colors duration-500 group-hover:text-[#B99B63]">
                  {card.number}
                </span>
              </div>

              {/* CONTENT */}
              <div className="relative z-10 mt-9">
                <h3 className="font-serif text-4xl text-[#344D68] transition-transform duration-500 group-hover:translate-x-2 sm:text-5xl">
                  {isMarathi ? ['स्वयंसेवा', 'सहभाग', 'सहकार्य', 'जोडणी'][Number(card.number) - 1] : card.title}
                  <span className="text-[#B99B63]">.</span>
                </h3>

                <p className="mt-5 max-w-lg text-xs leading-7 text-[#625F57] sm:text-sm sm:leading-8">
                  {isMarathi ? ['तुमचा वेळ, ज्ञान आणि कौशल्ये समाजात अर्थपूर्ण बदल घडवू शकतात. समुदाय सक्षम करणाऱ्या उपक्रमांत आमच्यासोबत सहभागी व्हा.', 'शैक्षणिक कार्यक्रम, जनजागृती मोहिमा आणि सामाजिक उपक्रमांत सहभागी व्हा. प्रत्येकाचा सक्रिय सहभाग आपल्या सामूहिक प्रयत्नांना बळ देतो.', 'प्रत्येक योगदान महत्त्वाचे आहे. अर्थपूर्ण उपक्रम अधिक लोकांपर्यंत पोहोचवण्यासाठी संसाधने, कल्पना किंवा प्रोत्साहन द्या.', 'प्रज्ञा, समता आणि मानवतेची मूल्ये लोकांपर्यंत पोहोचवा. हा संदेश पुढील पिढीपर्यंत नेण्यासाठी मदत करा.'][Number(card.number) - 1] : card.description}
                </p>

                <p className="mt-6 font-serif text-base italic text-[#344D68] sm:text-lg">
                  “{isMarathi ? ['छोटे प्रयत्न. अर्थपूर्ण बदल.', 'सहभागी व्हा. योगदान द्या. बदल घडवा.', 'एकत्र येऊन अधिक कार्य करूया.', 'एक नाते अनेकांना प्रेरणा देऊ शकते.'][Number(card.number) - 1] : card.thought}”
                </p>
              </div>

              {/* BOTTOM ACCENT */}
              <div className="mt-8 h-[2px] w-12 bg-[#B99B63] transition-all duration-500 group-hover:w-full" />

              {/* BACKGROUND NUMBER */}
              <div className="pointer-events-none absolute -bottom-12 -right-2 font-serif text-[170px] leading-none text-[#344D68]/[0.035] transition-transform duration-700 group-hover:-translate-y-3">
                {card.number}
              </div>
            </article>
          ))}

        </div>

        {/* CLOSING */}
        <div className="mt-14 text-center sm:mt-20">
          <p className="font-serif text-xl italic text-[#344D68] sm:text-2xl">
            {isMarathi ? 'तुमचे पाऊल. आपले सामूहिक भविष्य.' : 'Your Step. Our Collective Future.'}
          </p>

          <p className="mt-3 text-[9px] font-semibold tracking-[0.25em] text-[#A18452] sm:text-xs">
            {isMarathi ? 'प्रज्ञा · समता · मानवता' : 'WISDOM · EQUALITY · HUMANITY'}
          </p>
        </div>

      </div>
    </section>
  );
}
