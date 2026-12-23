
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Impact = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>('.impact-scene');

      const openingTitle = section.querySelector('.opening-title');
      const openingText = section.querySelector('.opening-text');
      const goldLine = section.querySelector('.gold-line');

      const mainPhoto = section.querySelector('.main-photo');
      const mainPhotoContent = section.querySelector('.main-photo-content');

      const storyHeading = section.querySelector('.story-heading');
      const storyItems = gsap.utils.toArray<HTMLElement>('.story-item');

      const closingPhoto = section.querySelector('.closing-photo');
      const closingContent = section.querySelector('.closing-content');

      // Initial states
      gsap.set(scenes, { autoAlpha: 0 });
      gsap.set(scenes[0], { autoAlpha: 1 });

      gsap.set([openingTitle, openingText], {
        autoAlpha: 0,
        y: 35,
      });

      gsap.set(goldLine, {
        scaleX: 0,
        transformOrigin: 'center',
      });

      gsap.set(mainPhoto, {
        scale: 1.12,
        clipPath: 'inset(8% 8% 8% 8%)',
      });

      gsap.set(mainPhotoContent, {
        autoAlpha: 0,
        y: 35,
      });

      gsap.set(storyHeading, {
        autoAlpha: 0,
        y: 30,
      });

      gsap.set(storyItems, {
        autoAlpha: 0,
        y: 35,
      });

      gsap.set(closingPhoto, {
        scale: 1.12,
      });

      gsap.set(closingContent, {
        autoAlpha: 0,
        y: 35,
      });

      const timeline = gsap.timeline({
        defaults: {
          ease: 'none',
        },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=4200',
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // SCENE 01 — OPENING

      timeline.to(openingTitle, {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        ease: 'power2.out',
      }, 0);

      timeline.to(openingText, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
      }, 0.5);

      timeline.to(goldLine, {
        scaleX: 1,
        duration: 0.8,
        ease: 'power2.out',
      }, 1);

      // Scene 1 to Scene 2 transition
      timeline.to([openingTitle, openingText], {
        autoAlpha: 0,
        y: -20,
        duration: 0.8,
      }, 2.3);

      timeline.to(scenes[0], {
        autoAlpha: 0,
        duration: 0.9,
      }, 2.5);

      // SCENE 02 — IMMERSIVE PHOTOGRAPH

      timeline.to(scenes[1], {
        autoAlpha: 1,
        duration: 0.9,
      }, 2.5);

      timeline.to(mainPhoto, {
        scale: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.8,
        ease: 'power2.out',
      }, 2.5);

      timeline.to(mainPhotoContent, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
      }, 3.3);

      timeline.to(mainPhoto, {
        scale: 1.045,
        duration: 1.8,
      }, 4);

      // Scene 2 to Scene 3 transition
      timeline.to(scenes[1], {
        autoAlpha: 0,
        duration: 0.9,
      }, 5.5);

      // SCENE 03 — STORIES

      timeline.to(scenes[2], {
        autoAlpha: 1,
        duration: 0.9,
      }, 5.5);

      timeline.to(storyHeading, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: 'power2.out',
      }, 5.8);

      storyItems.forEach((item, index) => {
        timeline.to(item, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: 'power2.out',
        }, 6.4 + index * 0.5);
      });

      // Scene 3 to Scene 4 transition
      timeline.to(scenes[2], {
        autoAlpha: 0,
        duration: 0.9,
      }, 8.4);

      // SCENE 04 — CLOSING

      timeline.to(scenes[3], {
        autoAlpha: 1,
        duration: 0.9,
      }, 8.4);

      timeline.to(closingPhoto, {
        scale: 1,
        duration: 2,
      }, 8.4);

      timeline.to(closingContent, {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        ease: 'power2.out',
      }, 9);

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#F8F6EF]"
    >

      {/* SCENE 01 — OPENING */}

      <div className="impact-scene absolute inset-0 z-10 flex items-center justify-center bg-[#F8F6EF] px-6">

        <div className="absolute left-6 top-8 md:left-12 md:top-10">
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#A27B43] md:text-[10px]">
            EK MAHANAYAK FOUNDATION
          </p>
        </div>

        <div className="absolute bottom-8 right-6 md:right-12">
          <p className="text-[9px] uppercase tracking-[0.25em] text-[#929087]">
            STORIES OF CHANGE — 01
          </p>
        </div>

        <div className="mx-auto w-full max-w-6xl text-center">

          <p className="mb-7 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#A27B43] md:mb-9 md:text-xs">
            The Power of Collective Change
          </p>

          <h2 className="opening-title font-serif text-[clamp(2.6rem,7.2vw,7rem)] font-medium leading-[1.08] tracking-[-0.045em] text-[#344D68]">
            Change is not
            <br />
            something we wait for.
            <br />
            <span className="italic text-[#A27B43]">
              It is something we create.
            </span>
          </h2>

          <div className="gold-line mx-auto mt-8 h-px w-24 bg-[#D9A56C] md:mt-10 md:w-32" />

          <p className="opening-text mx-auto mt-7 max-w-xl text-xs leading-6 text-[#68665D] md:mt-8 md:text-base md:leading-8">
            Every small effort has the power to inspire.
            Every individual has the power to make a difference.
            Together, we can shape a better tomorrow.
          </p>

        </div>
      </div>


      {/* SCENE 02 — IMMERSIVE IMAGE */}

      <div className="impact-scene absolute inset-0 z-20 overflow-hidden bg-[#172D3E]">

        <div className="main-photo absolute inset-0">
          <img
            src="/images/impact/main-activity.jpg"
            alt="Foundation community activities"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#101C27]/90 via-[#101C27]/25 to-[#101C27]/20" />
        </div>

        <div className="absolute left-6 top-8 md:left-12 md:top-10">
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/75 md:text-[10px]">
            02 — ACTION CREATES CHANGE
          </p>
        </div>

        <div className="main-photo-content absolute inset-x-0 bottom-[12%] z-10 mx-auto w-[88%] max-w-6xl text-center text-white md:bottom-[14%]">

          <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#E6C99B] md:text-xs">
            Beyond Words. Through Actions.
          </p>

          <h3 className="font-serif text-[clamp(2.8rem,6.5vw,6.5rem)] leading-[1.05] tracking-[-0.035em]">
            Real people.
            <br />
            Real efforts.
            <br />
            <span className="italic text-[#E6C99B]">
              Real change.
            </span>
          </h3>

          <p className="mx-auto mt-6 max-w-lg text-xs leading-6 text-white/80 md:mt-7 md:text-base md:leading-8">
            Meaningful transformation begins when people
            come together with a shared purpose.
          </p>
        </div>

        <div className="absolute bottom-8 right-6 md:right-12">
          <p className="text-[9px] uppercase tracking-[0.25em] text-white/65">
            EKMF — 02
          </p>
        </div>
      </div>


      {/* SCENE 03 — STORIES OF ACTION */}

      <div className="impact-scene absolute inset-0 z-30 flex items-center bg-[#F8F6EF] px-5 py-16 md:px-12">

        <div className="mx-auto w-full max-w-6xl">

          <div className="story-heading mb-8 flex flex-col items-center text-center md:mb-12">

            <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#A27B43] md:text-xs">
              03 — OUR INITIATIVES
            </p>

            <h3 className="font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[1.08] text-[#344D68]">
              Many efforts.
              <span className="italic text-[#A27B43]">
                {' '}One purpose.
              </span>
            </h3>

            <p className="mt-5 max-w-lg text-xs leading-6 text-[#68665D] md:text-sm md:leading-7">
              Through education, awareness and community
              participation, we work towards a more
              inclusive and empowered society.
            </p>
          </div>

          <div className="grid grid-cols-3 items-start gap-3 md:gap-9">

            {/* EDUCATION */}

            <div className="story-item pt-5 md:pt-10">

              <div className="relative overflow-hidden rounded-sm">
                <img
                  src="/images/impact/education.jpg"
                  alt="Education initiative"
                  className="aspect-[3/4] w-full object-cover"
                />

                <span className="absolute left-2 top-2 font-serif text-xl text-white md:left-5 md:top-5 md:text-4xl">
                  01
                </span>
              </div>

              <p className="mt-3 text-[8px] font-semibold uppercase tracking-[0.15em] text-[#A27B43] md:mt-5 md:text-[10px]">
                Knowledge
              </p>

              <h4 className="mt-1 font-serif text-sm text-[#344D68] md:mt-2 md:text-2xl">
                Education
              </h4>

              <p className="mt-2 hidden max-w-[220px] text-xs leading-6 text-[#68665D] md:block">
                Creating opportunities through learning and knowledge.
              </p>
            </div>

            {/* AWARENESS */}

            <div className="story-item">

              <div className="relative overflow-hidden rounded-sm">
                <img
                  src="/images/impact/social-awareness.jpg"
                  alt="Social awareness initiative"
                  className="aspect-[3/4] w-full object-cover"
                />

                <span className="absolute left-2 top-2 font-serif text-xl text-white md:left-5 md:top-5 md:text-4xl">
                  02
                </span>
              </div>

              <p className="mt-3 text-[8px] font-semibold uppercase tracking-[0.15em] text-[#A27B43] md:mt-5 md:text-[10px]">
                Equality
              </p>

              <h4 className="mt-1 font-serif text-sm text-[#344D68] md:mt-2 md:text-2xl">
                Awareness
              </h4>

              <p className="mt-2 hidden max-w-[220px] text-xs leading-6 text-[#68665D] md:block">
                Inspiring awareness and positive social change.
              </p>
            </div>

            {/* COMMUNITY */}

            <div className="story-item pt-5 md:pt-10">

              <div className="relative overflow-hidden rounded-sm">
                <img
                  src="/images/impact/community-work.jpg"
                  alt="Community service initiative"
                  className="aspect-[3/4] w-full object-cover"
                />

                <span className="absolute left-2 top-2 font-serif text-xl text-white md:left-5 md:top-5 md:text-4xl">
                  03
                </span>
              </div>

              <p className="mt-3 text-[8px] font-semibold uppercase tracking-[0.15em] text-[#A27B43] md:mt-5 md:text-[10px]">
                Togetherness
              </p>

              <h4 className="mt-1 font-serif text-sm text-[#344D68] md:mt-2 md:text-2xl">
                Community
              </h4>

              <p className="mt-2 hidden max-w-[220px] text-xs leading-6 text-[#68665D] md:block">
                Bringing people together through service.
              </p>
            </div>

          </div>
        </div>

        <div className="absolute bottom-5 right-6 hidden md:block">
          <p className="text-[9px] uppercase tracking-[0.25em] text-[#929087]">
            STORIES THAT MATTER — 03
          </p>
        </div>
      </div>


      {/* SCENE 04 — CLOSING */}

      <div className="impact-scene absolute inset-0 z-40 overflow-hidden bg-[#172D3E]">

        <div className="closing-photo absolute inset-0">
          <img
            src="/images/impact/community-work.jpg"
            alt="Community coming together"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-[#142B40]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#142B40]/65 via-transparent to-[#142B40]/35" />
        </div>

        <div className="absolute left-6 top-8 md:left-12 md:top-10">
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/70 md:text-[10px]">
            04 — THE FUTURE WE CREATE
          </p>
        </div>

        <div className="closing-content absolute left-1/2 top-1/2 z-10 w-[88%] max-w-6xl -translate-x-1/2 -translate-y-1/2 text-center text-white">

          <p className="mb-7 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#E6C99B] md:text-xs">
            Together We Move Forward
          </p>

          <h3 className="font-serif text-[clamp(2.8rem,7vw,7rem)] leading-[1.05] tracking-[-0.04em]">
            A better society
            <br />
            begins with
            <br />
            <span className="italic text-[#E6C99B]">
              all of us.
            </span>
          </h3>

          <p className="mx-auto mt-7 max-w-xl text-xs leading-6 text-white/80 md:text-base md:leading-8">
            With wisdom, equality and the spirit of service,
            we continue working towards a future where
            everyone has the opportunity to grow with dignity.
          </p>

          <div className="mx-auto mt-9 flex h-12 w-12 items-center justify-center rounded-full border border-[#E6C99B]/70 text-[#E6C99B] transition-colors duration-300 hover:bg-[#E6C99B] hover:text-[#172D3E]">
            <ArrowUpRight size={20} />
          </div>

          <p className="mt-5 text-[9px] uppercase tracking-[0.3em] text-white/60">
            Ek Mahanayak Foundation
          </p>
        </div>
      </div>

    </section>
  );
};

export default Impact;
