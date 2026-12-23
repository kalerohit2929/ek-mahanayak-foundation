
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BuddhaAmbedkar = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const isMarathi =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/mr");

  const scenes = isMarathi
    ? [
        {
          number: "01",
          eyebrow: "ज्ञानाचा प्रकाश",
          title: "बुद्ध",
          subtitle: "विचारांची सुरुवात.",
          description:
            "करुणा, प्रज्ञा आणि समतेचा संदेश देत बुद्धांनी मानवतेला नवा विचार दिला.",
          words: ["करुणा", "प्रज्ञा", "समता"],
          watermark: "बुद्ध",
        },
        {
          number: "02",
          eyebrow: "विचारांचा प्रवास",
          title: "विचारातून परिवर्तन",
          subtitle: "ज्ञानातून जागृती.",
          description:
            "मानवी प्रतिष्ठा, विवेक आणि समतेचा विचार समाजाला अधिक न्याय्य बनवण्याची दिशा दाखवतो.",
          words: ["विवेक", "स्वातंत्र्य", "मानवता"],
          watermark: "विचार",
        },
        {
          number: "03",
          eyebrow: "परिवर्तनाचा विचार",
          title: "डॉ. बाबासाहेब आंबेडकर",
          subtitle: "समतेच्या समाजाची दूरदृष्टी.",
          description:
            "शिक्षण, स्वातंत्र्य, समता आणि बंधुता या मूल्यांच्या आधारावर बाबासाहेबांनी सामाजिक परिवर्तनाचा मार्ग दाखवला.",
          words: ["शिका", "संघटित व्हा", "संघर्ष करा"],
          watermark: "समता",
        },
        {
          number: "04",
          eyebrow: "एक विचार, एक दिशा",
          title: "त्यांचे विचार. आपली जबाबदारी.",
          subtitle: "From Wisdom to Revolution.",
          description:
            "बुद्धांची करुणा आणि बाबासाहेबांचे समतेचे विचार — हाच एक अधिक जागरूक, न्याय्य आणि मानवतावादी समाज घडवण्याचा मार्ग.",
          words: ["जागृती", "शिक्षण", "परिवर्तन"],
          watermark: "परिवर्तन",
        },
      ]
    : [
        {
          number: "01",
          eyebrow: "THE LIGHT OF WISDOM",
          title: "Gautama Buddha",
          subtitle: "Where the journey of thought begins.",
          description:
            "Through compassion, wisdom and equality, Buddha offered humanity a path rooted in understanding and peace.",
          words: ["COMPASSION", "WISDOM", "EQUALITY"],
          watermark: "Buddha",
        },
        {
          number: "02",
          eyebrow: "THE JOURNEY OF THOUGHT",
          title: "Ideas Create Change",
          subtitle: "Awareness begins with understanding.",
          description:
            "Human dignity, reason and equality can become the foundation of a more just and conscious society.",
          words: ["REASON", "LIBERTY", "HUMANITY"],
          watermark: "Thought",
        },
        {
          number: "03",
          eyebrow: "THE VISION OF CHANGE",
          title: "Dr. B. R. Ambedkar",
          subtitle: "A vision rooted in equality.",
          description:
            "Through education, liberty, equality and fraternity, Babasaheb showed a path towards social transformation.",
          words: ["EDUCATE", "ORGANISE", "AGITATE"],
          watermark: "Equality",
        },
        {
          number: "04",
          eyebrow: "ONE THOUGHT. ONE DIRECTION.",
          title: "Their Thoughts. Our Responsibility.",
          subtitle: "From Wisdom to Revolution.",
          description:
            "The compassion of Buddha and the vision of Babasaheb inspire us to build a society guided by equality, dignity and humanity.",
          words: ["AWARENESS", "EDUCATION", "CHANGE"],
          watermark: "Change",
        },
      ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const sceneElements =
        gsap.utils.toArray<HTMLElement>("[data-scene]");

      const progressBar = section.querySelector<HTMLElement>(
        "[data-progress]"
      );

      if (!sceneElements.length) return;

      gsap.set(sceneElements.slice(1), {
        autoAlpha: 0,
        y: 55,
      });

      gsap.set(sceneElements[0], {
        autoAlpha: 1,
        y: 0,
      });

      gsap.set(progressBar, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * (sceneElements.length - 1)}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 1; i < sceneElements.length; i++) {
        timeline
          .to(sceneElements[i - 1], {
            autoAlpha: 0,
            y: -45,
            duration: 0.3,
            ease: "power2.inOut",
          })
          .fromTo(
            sceneElements[i],
            {
              autoAlpha: 0,
              y: 55,
            },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              ease: "power3.out",
            },
            "<0.12"
          )
          .to({}, { duration: 0.25 });
      }

      timeline.eventCallback("onUpdate", () => {
        gsap.set(progressBar, {
          scaleX: timeline.progress(),
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="teaching"
      className="relative h-[100svh] w-full overflow-hidden bg-[#F8F6EF] text-[#344D68]"
      aria-label={
        isMarathi
          ? "बुद्ध आणि बाबासाहेबांचे विचार"
          : "The thoughts of Buddha and Babasaheb"
      }
    >
      {/* Background watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div
          className="select-none whitespace-nowrap text-[24vw] font-semibold tracking-[-0.09em] text-[#344D68]/[0.035]"
          aria-hidden="true"
        >
          {isMarathi ? "विचार" : "THOUGHT"}
        </div>
      </div>

      {/* Top information */}
      <div className="absolute left-6 right-6 top-7 z-20 flex items-center justify-between md:left-14 md:right-14 md:top-10">
        <span className="text-[10px] font-semibold tracking-[0.28em] text-[#344D68]/60 md:text-xs">
          EK MAHANAYAK FOUNDATION
        </span>

        <span className="text-[10px] tracking-[0.2em] text-[#344D68]/50 md:text-xs">
          {isMarathi ? "विचारांचा वारसा" : "A LEGACY OF THOUGHT"}
        </span>
      </div>

      {/* Scenes */}
      <div className="absolute inset-0 z-10">
        {scenes.map((scene, index) => (
          <div
            key={scene.number}
            data-scene
            className="absolute inset-0 flex items-center justify-center px-6 pb-16 pt-24 md:px-16"
          >
            <div className="w-full max-w-5xl text-center">
              <div className="mb-8 flex items-center justify-center gap-4">
                <span className="h-px w-9 bg-[#D9A56C]" />

                <span className="text-[10px] font-semibold tracking-[0.3em] text-[#B38A58] md:text-xs">
                  {scene.eyebrow}
                </span>

                <span className="h-px w-9 bg-[#D9A56C]" />
              </div>

              <span className="mb-3 block text-sm font-light tracking-[0.35em] text-[#344D68]/35 md:text-base">
                {scene.number}
              </span>

              <h2
                className={`mx-auto max-w-5xl font-serif font-medium leading-[1.08] tracking-[-0.045em] ${
                  index === 2
                    ? "text-4xl md:text-7xl"
                    : index === 3
                    ? "text-4xl md:text-7xl"
                    : "text-6xl md:text-8xl"
                }`}
              >
                {scene.title}
              </h2>

              <p className="mt-6 text-lg font-light tracking-wide text-[#B38A58] md:text-2xl">
                {scene.subtitle}
              </p>

              <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#344D68]/70 md:text-base md:leading-8">
                {scene.description}
              </p>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:gap-x-10">
                {scene.words.map((word, wordIndex) => (
                  <div
                    key={word}
                    className="flex items-center gap-3"
                  >
                    <span className="text-[10px] font-medium tracking-[0.16em] text-[#344D68]/65 md:text-xs">
                      {word}
                    </span>

                    {wordIndex !== scene.words.length - 1 && (
                      <span className="h-1 w-1 rounded-full bg-[#D9A56C]" />
                    )}
                  </div>
                ))}
              </div>

              {index === 3 && (
                <div className="mx-auto mt-12 h-px w-20 bg-[#D9A56C]" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom progress */}
      <div className="absolute bottom-0 left-0 z-30 h-[2px] w-full bg-[#344D68]/10">
        <div
          data-progress
          className="h-full w-full bg-[#D9A56C]"
        />
      </div>

      <div className="absolute bottom-7 left-6 right-6 z-20 flex items-center justify-between md:bottom-10 md:left-14 md:right-14">
        <span className="text-[9px] tracking-[0.25em] text-[#344D68]/45 md:text-[10px]">
          {isMarathi ? "विचारांचा प्रवास" : "THE JOURNEY OF THOUGHT"}
        </span>

        <span className="flex items-center gap-2 text-[9px] tracking-[0.2em] text-[#344D68]/45 md:text-[10px]">
          {isMarathi ? "पुढे जाण्यासाठी स्क्रोल करा" : "SCROLL TO EXPLORE"}
          <span className="text-base text-[#D9A56C]">↓</span>
        </span>
      </div>
    </section>
  );
};

export default BuddhaAmbedkar;
