
import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      className="h-6 w-6">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      className="h-6 w-6">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />
    </svg>
  );
}

export default function Contact() {
  const isMarathi = window.location.pathname.startsWith('/mr');
  const sectionRef = useRef<HTMLElement | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const title = section.querySelector('.contact-title');
      const info = section.querySelectorAll('.contact-info');
      const map = section.querySelector('.contact-map');
      const formCard = section.querySelector('.contact-form');

      gsap.fromTo(
        title,
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        info,
        { x: -35, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        map,
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: map,
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        formCard,
        { x: 35, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formCard,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const text = isMarathi
      ? `नमस्कार एक महानायक फाउंडेशन!\n\nनाव: ${form.name}\nईमेल: ${form.email}\n\nसंदेश:\n${form.message}`
      : `Hello Ek Mahanayak Foundation!\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;

    const whatsappURL = `https://wa.me/919673151109?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-[#F8F6EF] px-4 pt-12 pb-20 text-[#34332D] sm:px-6 sm:pt-14 sm:pb-24 lg:px-10 lg:pt-16 lg:pb-28"
      
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D8C49C]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#344D68]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* HEADING */}
        <div className="contact-title mb-12 text-center sm:mb-16">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.3em] text-[#A18452] sm:text-xs">
            {isMarathi ? 'तुमच्याशी संवाद साधायला आम्हाला आवडेल' : 'WE WOULD LOVE TO HEAR FROM YOU'}
          </p>

          <h2 className="bg-gradient-to-r from-[#344D68] via-[#647D91] to-[#829477] bg-clip-text font-serif text-4xl font-semibold tracking-tight text-transparent sm:text-5xl md:text-6xl">
            {isMarathi ? 'संपर्क साधा' : 'Contact Us'}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77746C] sm:text-base">
            {isMarathi ? 'तुमचा काही प्रश्न आहे, एखादी कल्पना आहे किंवा आमच्या ध्येयाचा भाग व्हायचे आहे? आम्हाला तुमच्याशी जोडायला आनंद होईल.' : 'Have a question, an idea or want to become part of our mission? We would be happy to connect with you.'}
          </p>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6">

            {/* LOCATION CARD */}
            <div className="contact-info rounded-2xl bg-gradient-to-br from-[#344D68] via-[#829477] to-[#D8C49C] p-[1.5px]">
              <div className="flex min-h-[112px] items-center gap-5 rounded-[15px] bg-[#F4F2ED] px-5 py-6 sm:px-7">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#344D68]/10 text-[#344D68]">
                  <LocationIcon />
                </div>

                <div>
                  <h3 className="mb-1 text-base font-semibold text-[#344D68] sm:text-lg">
                    {isMarathi ? 'पत्ता' : 'Location'}
                  </h3>
                  <p className="text-sm leading-6 text-[#77746C] sm:text-base">
                    Uttam Nagar, Amravati, Vidarbha,
                    Maharashtra, India
                  </p>
                </div>
              </div>
            </div>

            {/* PHONE CARD */}
            <div className="contact-info rounded-2xl bg-gradient-to-br from-[#344D68] via-[#829477] to-[#D8C49C] p-[1.5px]">
              <div className="flex min-h-[112px] items-center gap-5 rounded-[15px] bg-[#F4F2ED] px-5 py-6 sm:px-7">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#344D68]/10 text-[#344D68]">
                  <PhoneIcon />
                </div>

                <div>
                  <h3 className="mb-1 text-base font-semibold text-[#344D68] sm:text-lg">
                    {isMarathi ? 'फोन' : 'Phone'}
                  </h3>

                  <a
                    href="tel:9673151109"
                    className="text-sm text-[#526F91] transition-colors hover:text-[#A18452] sm:text-base"
                  >
                    9673151109
                  </a>
                </div>
              </div>
            </div>

            {/* GOOGLE MAP */}
            <div className="contact-map min-h-[260px] flex-1 overflow-hidden rounded-2xl border border-[#D8C49C]/70 bg-[#EAE4D8] shadow-[0_12px_35px_rgba(52,77,104,0.08)] sm:min-h-[320px]">
              <iframe
                title="Ek Mahanayak Foundation location map"
                src="https://maps.google.com/maps?q=Uttam%20Nagar%2C%20Amravati%2C%20Maharashtra%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '320px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* RIGHT COLUMN - CONTACT FORM */}
          <div className="contact-form rounded-2xl bg-gradient-to-br from-[#344D68] via-[#829477] to-[#D8C49C] p-[1.5px] shadow-[0_20px_55px_rgba(52,77,104,0.08)]">
            <div className="h-full rounded-[15px] bg-[#F4F2ED] px-5 py-7 sm:px-8 sm:py-9 md:px-10">

              <div className="mb-8">
                <p className="mb-2 text-[10px] font-semibold tracking-[0.25em] text-[#A18452]">
                  {isMarathi ? 'आम्हाला संदेश पाठवा' : 'SEND US A MESSAGE'}
                </p>

                <h3 className="font-serif text-2xl text-[#344D68] sm:text-3xl">
                  {isMarathi ? 'चला, जोडले जाऊया.' : "Let's Connect."}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#77746C]">
                  {isMarathi ? 'खालील माहिती भरा आणि आम्ही कशी मदत करू शकतो ते सांगा.' : 'Fill in the details below and tell us how we can help.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NAME */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold text-[#34332D]"
                  >
                    {isMarathi ? 'नाव' : 'Name'}
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder={isMarathi ? "तुमचे नाव" : "Your name"}
                    required
                    className="w-full rounded-xl border border-[#D8D5CD] bg-[#EAE9E6] px-5 py-4 text-sm text-[#34332D] outline-none transition-all duration-300 placeholder:text-[#92918D] focus:border-[#829477] focus:bg-white focus:ring-2 focus:ring-[#829477]/15"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold text-[#34332D]"
                  >
                    {isMarathi ? 'ईमेल' : 'Email'}
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={isMarathi ? "तुमचा ईमेल" : "Your email"}
                    required
                    className="w-full rounded-xl border border-[#D8D5CD] bg-[#EAE9E6] px-5 py-4 text-sm text-[#34332D] outline-none transition-all duration-300 placeholder:text-[#92918D] focus:border-[#829477] focus:bg-white focus:ring-2 focus:ring-[#829477]/15"
                  />
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-semibold text-[#34332D]"
                  >
                    {isMarathi ? 'संदेश' : 'Message'}
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder={isMarathi ? "तुमचा संदेश" : "Your message"}
                    rows={5}
                    required
                    className="w-full resize-none rounded-xl border border-[#D8D5CD] bg-[#EAE9E6] px-5 py-4 text-sm text-[#34332D] outline-none transition-all duration-300 placeholder:text-[#92918D] focus:border-[#829477] focus:bg-white focus:ring-2 focus:ring-[#829477]/15"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#344D68] px-6 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_8px_25px_rgba(52,77,104,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#263B50] hover:shadow-[0_12px_30px_rgba(52,77,104,0.25)]"
                >
                  {isMarathi ? 'संदेश पाठवा' : 'Send Message'}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>

                <p className="text-center text-[11px] leading-5 text-[#92918D]">
                  {isMarathi ? 'तुमचा संदेश WhatsApp मध्ये उघडेल आणि तुम्ही तो थेट फाउंडेशनला पाठवू शकाल.' : 'Your message will open in WhatsApp so you can send it directly to our foundation.'}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
