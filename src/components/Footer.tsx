


function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const isMarathi = window.location.pathname.startsWith('/mr');
  const homePath = isMarathi ? '/mr' : '/';
  const links = isMarathi ? [
    { label: 'मुख्यपृष्ठ', href: `${homePath}#home` },
    { label: 'आमच्याबद्दल', href: `${homePath}#foundation` },
    { label: 'आमचे कार्य', href: `${homePath}#our-work` },
    { label: 'तत्त्वज्ञान', href: `${homePath}#philosophy` },
    { label: 'स्वयंसेवा', href: `${homePath}#join-mission` },
    { label: 'संपर्क', href: `${homePath}#contact` },
  ] : [
    { label: 'Home', href: `${homePath}#home` },
    { label: 'About', href: `${homePath}#foundation` },
    { label: 'Our Work', href: `${homePath}#our-work` },
    { label: 'Our Philosophy', href: `${homePath}#philosophy` },
    { label: 'Volunteer', href: `${homePath}#join-mission` },
    { label: 'Contact', href: `${homePath}#contact` },
  ];
  return (
    <footer className="relative overflow-hidden bg-[#101722] text-[#F8F6EF]">

      {/* TOP GRADIENT LINE */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#344D68] via-[#D8C49C] to-[#829477]" />

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-[#344D68]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#D8C49C]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-10 sm:pt-16 lg:px-14">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_0.8fr_1.2fr] md:gap-10 lg:gap-20">

          {/* BRAND */}
          <div>
            <a href={`${homePath}#home`} className="group mb-6 inline-flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8C49C]/40 bg-[#F8F6EF] text-3xl text-[#344D68] transition-transform duration-500 group-hover:rotate-12 sm:h-14 sm:w-14">
                ☸
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold tracking-wide text-[#F8F6EF] sm:text-2xl">
                  एक महानायक
                </h2>
                <p className="mt-1 text-[9px] tracking-[0.3em] text-[#D8C49C]">
                  FOUNDATION
                </p>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-7 text-[#AEB8C5]">
              {isMarathi ? 'समाजाच्या सेवेसाठी समर्पित तरुणांचे व्यासपीठ. अमरावती, विदर्भ आणि त्यापलीकडे सकारात्मक बदल घडवण्याचा आमचा प्रयत्न.' : 'Serving society with pride. A youth-driven foundation dedicated to creating positive change in Amravati, Vidarbha, and beyond.'}
            </p>

            <p className="mt-5 text-[10px] font-medium tracking-[0.12em] text-[#D8C49C] sm:text-xs">
              {isMarathi ? 'प्रज्ञा · समता · मानवता' : 'WISDOM · EQUALITY · HUMANITY'}
            </p>
          </div>

          {/* QUICK LINKS - DESKTOP ONLY */}
          <div className="hidden md:block">
            <h3 className="mb-7 text-lg font-semibold text-[#F8F6EF]">
              {isMarathi ? 'महत्त्वाच्या लिंक्स' : 'Quick Links'}
            </h3>

            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#AEB8C5] transition-colors duration-300 hover:text-[#D8C49C]"
                  >
                    {link.label}
                    <span className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONNECT - DESKTOP ONLY */}
          <div className="hidden md:block">
            <h3 className="mb-7 text-lg font-semibold text-[#F8F6EF]">
              {isMarathi ? 'आमच्याशी जोडले जा' : 'Connect With Us'}
            </h3>

            <div className="mb-8 flex items-center gap-4">
              <a
                href="#"
                aria-label="Foundation Instagram"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D8C49C]/30 bg-white/5 text-[#D8C49C] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D8C49C] hover:text-[#101722]"
              >
                <InstagramIcon size={22} />
              </a>

              <a
                href="#"
                aria-label="Foundation YouTube"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D8C49C]/30 bg-white/5 text-[#D8C49C] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D8C49C] hover:text-[#101722]"
              >
                <YoutubeIcon />
              </a>
            </div>

            <div className="mb-5 flex items-start gap-3 text-sm leading-6 text-[#AEB8C5]">
              <span className="text-lg text-[#D8C49C]">⌖</span>
              <span>
{isMarathi ? <>उत्तम नगर, अमरावती,<br />विदर्भ, महाराष्ट्र</> : <>Uttam Nagar, Amravati,<br />Vidarbha, Maharashtra</>}
              </span>
            </div>

            <a
              href="tel:9673151109"
              className="inline-flex items-center gap-3 text-sm text-[#AEB8C5] transition-colors duration-300 hover:text-[#D8C49C]"
            >
              <span className="text-lg text-[#D8C49C]">☎</span>
              9673151109
            </a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-9 h-px w-full bg-gradient-to-r from-transparent via-[#D8C49C]/70 to-transparent sm:my-12" />

        {/* COPYRIGHT */}
        <div className="text-center">
          <p className="flex flex-wrap items-center justify-center gap-2 text-xs leading-6 text-[#AEB8C5] sm:text-sm">
            © 2026 Ek Mahanayak Foundation
            <span className="hidden text-[#D8C49C] sm:inline">—</span>
            {isMarathi ? 'अभिमानाने समाजसेवा' : 'Serving Society With Pride'}
            <span className="text-[#D8C49C]">♡</span>
          </p>

          {/* DEVELOPER CREDIT */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#8290A0] sm:text-sm">
            <span>{isMarathi ? 'निर्मिती व डिझाइन' : 'Developed &amp; Designed by'}</span>

            <span className="font-semibold text-[#F8F6EF]">
              Rohit Kale
            </span>

            <span className="text-[#526174]">—</span>

            <a
              href="https://www.instagram.com/rohittt_2901?utm_source=qr&fqnt=ejYzNGh4Ymd1MTN3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Rohit Kale on Instagram"
              className="inline-flex items-center gap-1.5 text-[#D8C49C] transition-colors duration-300 hover:text-[#F8F6EF]"
            >
              <InstagramIcon size={15} />
              {/* <span>@__justaryan__</span> */}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
