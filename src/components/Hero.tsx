
import { motion } from 'framer-motion';

const Hero = () => {
  const isMarathi = window.location.pathname.startsWith('/mr');

  const petals = Array.from({ length: 12 });

  return (
    <section
      id="home"
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#F8F6EF]"
    >
      {/* Background illustration */}
      <div className="absolute inset-0">
        <img
          src="/images/buddha-forest.png"
          alt="Buddha teaching his disciples in a peaceful forest"
          className="h-full w-full object-cover object-center blur-[0.5px]"
        />
      </div>

      {/* Soft ivory overlays */}
      <div className="absolute inset-0 bg-[#F8F6EF]/20" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#F8F6EF]/75 via-[#F8F6EF]/45 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-b from-[#F8F6EF]/10 via-transparent to-[#F8F6EF]/20" />

      {/* Falling petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {petals.map((_, index) => (
          <motion.span
            key={index}
            className="absolute top-[-5%] h-2 w-3 rounded-full bg-[#D9A56C]/60"
            style={{
              left: `${8 + index * 8}%`,
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, 25, -15, 10],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 10 + (index % 5) * 3,
              repeat: Infinity,
              delay: index * 1.2,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Hero content */}
     <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 md:px-12 lg:px-16">
        <div className="max-w-[620px]">

          {/* Small label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[#D9A56C]" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#344D68]">
              {isMarathi
                ? 'एक महानायक फाउंडेशन'
                : 'EK MAHANAYAK FOUNDATION'}
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-[clamp(2.5rem,4.5vw,4.5rem)] font-medium leading-[1.12] tracking-[-0.035em] text-[#263F59]"
          >
            {isMarathi ? (
              <>
                ज्ञानातून
                <br />
                प्रेरणा.
                <br />
                समतेतून
                <br />
                सशक्तीकरण.
              </>
            ) : (
              <>
                Wisdom That
                <br />
                Inspires.
                <br />
                Equality That
                <br />
                Empowers.
              </>
            )}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-5 max-w-[480px] text-sm leading-7 text-[#41443F] md:text-base"
          >
            {isMarathi
              ? 'भगवान गौतम बुद्धांच्या करुणेचा आणि डॉ. बाबासाहेब आंबेडकरांच्या समतेच्या विचारांचा वारसा पुढे नेत, ज्ञान, शिक्षण आणि सामाजिक परिवर्तनासाठी एकत्र येऊया.'
              : 'Inspired by the compassion of Gautama Buddha and the vision of Dr. B. R. Ambedkar, we work towards a society built on wisdom, equality, education and empowerment.'}
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-full bg-[#344D68] px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#263F59] hover:shadow-lg"
            >
              {isMarathi ? 'आमचे ध्येय जाणून घ्या' : 'Explore Our Mission'}
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#344D68]/40 bg-[#F8F6EF]/30 px-7 py-3.5 text-sm font-medium text-[#344D68] backdrop-blur-sm transition-all duration-300 hover:bg-[#344D68] hover:text-white"
            >
              {isMarathi ? 'आमच्याशी जोडले जा' : 'Join Our Mission'}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
