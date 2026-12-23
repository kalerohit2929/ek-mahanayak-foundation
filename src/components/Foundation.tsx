
import { motion } from 'framer-motion';

const About = () => {
  const isMarathi = window.location.pathname.startsWith('/mr');

  const backgroundText = 'एक महानायक फाउंडेशन';

  return (
    <section
      id="foundation"
      className="relative isolate min-h-[650px] overflow-hidden bg-[#F8F6EF] px-6 pt-12 pb-20 md:px-12 md:pt-16 md:pb-24"
    >
      {/* Background Marathi Foundation Name */}
      <div className="pointer-events-none absolute inset-0 z-[-1] flex items-center overflow-hidden">
        <motion.div
          className="flex w-max whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 38,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {[1, 2, 3, 4].map((item) => (
            <span
              key={item}
              className="mr-16 font-serif text-[clamp(5rem,14vw,13rem)] font-bold leading-none tracking-tight text-[#EAE4D9]"
            >
              {backgroundText}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Background overlay */}
      <div className="pointer-events-none absolute inset-0 z-[-1] bg-[#F8F6EF]/30" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-[#D9A56C]" />

          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#344D68]">
            {isMarathi ? 'आमच्याबद्दल' : 'ABOUT THE FOUNDATION'}
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <h2 className="max-w-5xl font-serif text-[clamp(2.5rem,5.5vw,5.2rem)] font-medium leading-[1.2] tracking-tight text-[#344D68]">
            {isMarathi ? (
              <>
                ज्ञानातून परिवर्तन,
                <br />
                समतेतून नवी दिशा.
              </>
            ) : (
              <>
                Building a society
                <br />
                rooted in equality.
              </>
            )}
          </h2>
        </motion.div>

        {/* Supporting Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-8 max-w-3xl"
        >
          <p className="text-lg font-medium leading-8 text-[#6B6A60] md:text-xl">
            {isMarathi
              ? 'विचारांना कृतीची जोड देत, समाजात सकारात्मक परिवर्तन घडवण्याचा आमचा संकल्प आहे.'
              : 'We believe meaningful social change begins with awareness, grows through education and becomes stronger through collective action.'}
          </p>

          <p className="mt-6 text-[15px] leading-8 text-[#55534D] md:text-base">
            {isMarathi
              ? 'एक महानायक फाउंडेशन ही अमरावती, विदर्भातील युवकांच्या नेतृत्वाखाली कार्य करणारी संस्था आहे. सामाजिक जागृती, शिक्षण, समता आणि माणुसकी या मूल्यांच्या आधारावर अधिक जागरूक, सक्षम आणि एकजूट समाज घडवण्यासाठी आम्ही प्रयत्नशील आहोत.'
              : 'Ek Mahanayak Foundation is a youth-driven organisation based in Amravati, Vidarbha. Guided by the values of social awareness, education, equality and humanity, we strive to build a more aware, empowered and united society.'}
          </p>
        </motion.div>

        {/* Closing Values */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#D8C49C]/70 pt-7"
        >
          {[
            isMarathi ? 'जागृती' : 'AWARENESS',
            isMarathi ? 'शिक्षण' : 'EDUCATION',
            isMarathi ? 'समता' : 'EQUALITY',
          ].map((value, index) => (
            <div key={value} className="flex items-center gap-8">
              <span className="text-sm font-semibold tracking-[0.12em] text-[#344D68]">
                {value}
              </span>

              {index !== 2 && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9A56C]" />
              )}
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;
