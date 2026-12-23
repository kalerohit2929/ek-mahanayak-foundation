
import { motion } from 'framer-motion';

const About = () => {
  const isMarathi = window.location.pathname.startsWith('/mr');
  return (
    <section
      id="about"
     className="relative isolate overflow-hidden bg-[#F8F6EF] px-4 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24 md:pt-16 md:pb-28"
    >
      {/* AMBIENT BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D8C49C]/20 blur-[130px]" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#344D68]/[0.05] blur-[110px]" />
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#D9A56C]/[0.10] blur-[110px]" />
      </div>

      <div className="mx-auto max-w-[1400px]">

        {/* PORTRAIT COMPOSITION */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto max-w-[1250px]"
        >
          {/* OUTER FRAME */}
          <div className="absolute -inset-3 rounded-[3px] border border-[#C6A875]/35 sm:-inset-5 md:-inset-7" />

          {/* INNER FRAME */}
          <div className="absolute -inset-1 border border-[#C6A875]/20" />

          {/* IMAGE */}
          <div className="relative overflow-hidden bg-[#EDE3D2]">
            <motion.img
              src="/images/about-three-ideals.png"
              alt={isMarathi ? "गौतम बुद्ध, डॉ. बाबासाहेब आंबेडकर आणि छत्रपती शिवाजी महाराज" : "Gautama Buddha, Dr. Babasaheb Ambedkar and Chhatrapati Shivaji Maharaj"}
              initial={{ scale: 1.09 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 2,
                ease: 'easeOut',
              }}
              className="relative z-10 block h-auto w-full object-contain"
              loading="lazy"
            />

            {/* SOFT IMAGE BLENDING */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#F8F6EF]/25 to-transparent sm:h-32" />
          </div>

          {/* CORNER DETAILS */}
          <span className="absolute -left-3 -top-3 z-30 h-8 w-8 border-l-2 border-t-2 border-[#B99B63] sm:-left-5 sm:-top-5 sm:h-12 sm:w-12" />
          <span className="absolute -right-3 -top-3 z-30 h-8 w-8 border-r-2 border-t-2 border-[#B99B63] sm:-right-5 sm:-top-5 sm:h-12 sm:w-12" />
          <span className="absolute -bottom-3 -left-3 z-30 h-8 w-8 border-b-2 border-l-2 border-[#B99B63] sm:-bottom-5 sm:-left-5 sm:h-12 sm:w-12" />
          <span className="absolute -bottom-3 -right-3 z-30 h-8 w-8 border-b-2 border-r-2 border-[#B99B63] sm:-bottom-5 sm:-right-5 sm:h-12 sm:w-12" />
        </motion.div>

        {/* MARATHI STATEMENT */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.3,
            ease: 'easeOut',
          }}
          className="relative mx-auto mt-14 max-w-5xl text-center sm:mt-20"
        >
          {/* ORNAMENT */}
          <div className="mb-7 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#B99B63]/60 sm:w-24" />
            <span className="h-2 w-2 rotate-45 border border-[#B99B63] bg-[#D8C49C]/40" />
            <span className="h-px w-12 bg-[#B99B63]/60 sm:w-24" />
          </div>

          <h2 className="font-serif text-[clamp(1.55rem,3.5vw,3.5rem)] font-medium leading-[1.65] tracking-wide text-[#344D68]">
            {isMarathi ? <>त्यांचे विचार आमची प्रेरणा,<br />त्यांचे आदर्श आमचा मार्ग.</> : <>Their thoughts inspire us,<br />their ideals guide our path.</>}
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mx-auto mt-8 h-[2px] w-24 origin-center bg-[#B99B63] sm:w-36"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default About;
