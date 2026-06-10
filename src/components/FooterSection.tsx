import React, { useEffect, useState } from 'react';
import { Mail, Globe2, ArrowUpRight, Github, Twitter, Linkedin } from 'lucide-react';

export default function FooterSection() {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      // Show Jakarta & Singapore timezone time (standard GMT+7 / GMT+8 context)
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setLocalTime(now.toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative w-full border-t border-white/[0.04] bg-[#070708]/80 backdrop-blur-xl select-none pt-16 pb-20 px-8 sm:px-12 md:px-16 lg:px-24 overflow-hidden">
      
      {/* Footer Top Content */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start pb-12 border-b border-white/[0.03]">
        
        {/* Company Description */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://www.dropbox.com/scl/fi/iscsslaavwj26tlvty0iy/Komutual.png?rlkey=yv9c65gtfsf5ujljlxahfhmch&st=djefe5sp&raw=1" 
              alt="Komutual Logo" 
              className="h-[15px] w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed max-w-sm">
            Bespoke creative systems for high-growth partners. We craft premium digital platforms, responsive interface networks, and high-fidelity social campaigns with zero templates.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="h-8 w-8 rounded-full border border-white/5 bg-white/[0.01] hover:bg-white/5 hover:border-white/20 hover:text-white text-zinc-400 flex items-center justify-center transition-all" onClick={(e) => e.preventDefault()}>
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="h-8 w-8 rounded-full border border-white/5 bg-white/[0.01] hover:bg-white/5 hover:border-white/20 hover:text-white text-zinc-400 flex items-center justify-center transition-all" onClick={(e) => e.preventDefault()}>
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="#" className="h-8 w-8 rounded-full border border-white/5 bg-white/[0.01] hover:bg-white/5 hover:border-white/20 hover:text-white text-zinc-400 flex items-center justify-center transition-all" onClick={(e) => e.preventDefault()}>
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Studio Sections Navigation */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-[10px] font-sans tracking-widest font-bold text-zinc-500 uppercase">
            DIRECTORY
          </h4>
          <ul className="space-y-2.5">
            <li>
              <a href="#about" className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center justify-between group max-w-[140px]">
                <span>Our Studio</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a href="#services" className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center justify-between group max-w-[140px]">
                <span>Core Services</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a href="#work" className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center justify-between group max-w-[140px]">
                <span>Selected Work</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a href="#cta" className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center justify-between group max-w-[140px]">
                <span>Project Planner</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
          </ul>
        </div>

        {/* Studio Coordinates Map */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-[10px] font-sans tracking-widest font-bold text-zinc-500 uppercase">
            COORDINATES & TIME
          </h4>
          <div className="space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-zinc-400">
              <Globe2 className="h-4 w-4 text-zinc-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-medium">Headquarters</p>
                <p className="text-[11px] text-zinc-500 font-sans">Jakarta, Indonesia & remote globally</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-zinc-400">
              <Mail className="h-4 w-4 text-zinc-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-medium">Studio Inquiries</p>
                <a href="mailto:hello@komutual.com" className="text-[11px] text-zinc-500 hover:text-white font-sans underline decoration-white/10 transition-colors">
                  hello@komutual.com
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Giant Watermark Logo at the bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] w-full opacity-[0.05] hover:opacity-[0.10] transition-opacity duration-1000 select-none pointer-events-none flex justify-center z-0">
        <svg viewBox="0 0 486 63" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[180vw] sm:w-[150vw] md:w-[130vw] max-w-none h-auto shrink-0">
          <path d="M0 1.54614V61.694H14.9498V36.8052H29.5211C33.5707 36.8052 36.9392 37.1069 39.1343 41.0288C39.967 42.5372 40.3833 44.649 40.3833 47.3641V61.694H55.3331V47.7789C55.3331 40.614 53.5164 35.146 49.883 31.3372C45.3792 26.6235 39.5885 25.6053 33.3437 25.6053L57.9067 1.54614H39.967L15.139 25.643H14.9498V1.54614H0Z" fill="white"/>
          <path d="M83.7567 34.241C86.5953 34.241 88.7526 33.2605 90.2665 31.3373C91.7804 29.4141 92.5373 26.3218 92.5373 22.136C92.5373 17.9501 91.7804 14.9333 90.3043 13.0101C88.8283 11.0869 86.5953 10.1441 83.7189 10.1441C80.8425 10.1441 78.5338 11.0869 77.0199 13.0101C75.506 14.9333 74.7112 17.9879 74.7112 22.136C74.7112 26.2841 75.4681 29.4141 77.0199 31.3373C78.5338 33.2605 80.7668 34.241 83.7189 34.241M83.7189 44.2719C78.9122 44.2719 74.7869 43.4046 71.267 41.5945C67.7851 39.8221 65.0979 37.2578 63.1677 33.977C61.2753 30.6585 60.3291 26.7366 60.3291 22.1737C60.3291 17.6108 61.2753 13.7266 63.1677 10.4458C65.06 7.12731 67.7851 4.56301 71.267 2.75292C74.749 0.942827 78.9122 0.0377808 83.7189 0.0377808C88.5255 0.0377808 92.4995 0.942827 96.0193 2.75292C99.5013 4.56301 102.188 7.12731 104.119 10.4458C106.011 13.7266 106.957 17.6485 106.957 22.1737C106.957 26.6989 106.011 30.6585 104.119 33.977C102.226 37.2578 99.5391 39.8221 96.0193 41.5945C92.5373 43.4046 88.412 44.2719 83.7189 44.2719Z" fill="#FF2222"/>
          <path d="M113.807 61.7317V18.5912C113.807 15.8006 113.732 12.9723 113.618 10.0686C113.505 7.16495 113.24 4.33668 112.823 1.54612H126.94L128.265 13.4626L126.94 13.5757C128.53 9.27672 131.104 5.95822 134.586 3.58247C138.143 1.20673 142.269 0 147.075 0C152.752 0 157.181 1.39528 160.398 4.22355C163.615 7.05182 165.734 11.3508 166.68 17.1582L163.804 14.5562C165.393 10.1818 168.118 6.67471 171.941 4.035C175.764 1.31986 180.23 0 185.339 0C192.114 0 197.185 2.03635 200.516 6.14677C203.884 10.2195 205.55 16.4417 205.55 24.7756V61.694H190.6V25.2659C190.6 20.6652 189.843 17.2713 188.253 15.0841C186.702 12.8969 184.128 11.8033 180.532 11.8033C176.407 11.8033 173.152 13.2363 170.768 16.14C168.421 19.0437 167.248 23.041 167.248 28.1318V61.7317H152.298V25.2659C152.298 20.6652 151.466 17.2713 149.838 15.0841C148.211 12.8969 145.637 11.8033 142.117 11.8033C137.878 11.8033 134.586 13.2363 132.239 16.14C129.892 19.0437 128.719 23.041 128.719 28.1318V61.7317H113.769H113.807Z" fill="white"/>
          <path d="M237.153 62.5613C229.735 62.5613 224.171 60.525 220.462 56.4146C216.753 52.3418 214.898 46.1574 214.898 37.8988V1.54614H229.848V37.9742C229.848 42.3486 230.757 45.554 232.573 47.6281C234.428 49.7021 237.153 50.7203 240.824 50.7203C245.214 50.7203 248.696 49.2873 251.346 46.4213C253.957 43.5554 255.282 39.7466 255.282 34.9951V1.54614H270.345V61.694H255.774V49.325L257.325 49.2119C255.585 53.5863 252.935 56.9048 249.453 59.1674C245.933 61.43 241.846 62.5613 237.153 62.5613Z" fill="white"/>
          <path d="M317.2 49.325V61.1283C315.611 61.694 314.021 62.0711 312.47 62.2596C310.918 62.4482 309.253 62.5613 307.512 62.5613C300.737 62.5613 295.476 60.6381 291.805 56.8294C288.096 53.0206 286.241 47.5149 286.241 40.3877V1.54614H301.191V39.6712C301.191 42.3863 301.645 44.4981 302.516 46.0442C303.386 47.5904 304.559 48.684 306.035 49.325C307.512 49.9661 309.177 50.2678 310.993 50.2678C312.015 50.2678 313.037 50.1924 313.983 50.0415C314.93 49.8907 316.027 49.6267 317.2 49.325Z" fill="white"/>
          <path d="M317.2 1.54614H274.622V12.7461H317.2V1.54614Z" fill="white"/>
          <path d="M344.905 62.5613C337.487 62.5613 331.923 60.525 328.214 56.4146C324.505 52.3418 322.65 46.1574 322.65 37.8988V1.54614H337.6V37.9742C337.6 42.3486 338.508 45.554 340.325 47.6281C342.18 49.7021 344.905 50.7203 348.576 50.7203C352.966 50.7203 356.448 49.2873 359.098 46.4213C361.709 43.5554 363.034 39.7466 363.034 34.9951V1.54614H378.097V61.694H363.526V49.325L365.077 49.2119C363.336 53.5863 360.687 56.9048 357.205 59.1674C353.685 61.43 349.598 62.5613 344.905 62.5613Z" fill="white"/>
          <path d="M415.717 51.0974C420.675 51.0974 424.498 49.4004 427.185 45.9688C429.91 42.5372 431.272 37.7102 431.272 31.4503C431.272 25.1904 429.91 20.0996 427.185 16.7433C424.46 13.3494 420.637 11.6902 415.717 11.6902C410.797 11.6902 406.785 13.4248 403.984 16.9319C401.184 20.439 399.783 25.3413 399.783 31.7143C399.783 38.0873 401.184 42.688 403.984 46.0819C406.785 49.4758 410.683 51.1351 415.717 51.1351M411.667 62.5613C406.407 62.5613 401.751 61.3169 397.664 58.7903C393.614 56.3014 390.473 52.7189 388.278 48.0806C386.082 43.4422 384.985 37.9742 384.985 31.7143C384.985 25.4544 386.082 19.8356 388.315 15.0841C390.548 10.3703 393.69 6.67471 397.702 3.99729C401.751 1.31986 406.407 0 411.667 0C416.928 0 421.205 1.24444 424.99 3.73331C428.774 6.22219 431.348 9.72924 432.711 14.1413L431.272 14.971V1.54612H445.995V61.694H431.272V48.1183L432.711 48.6085C431.348 53.0583 428.774 56.4899 424.99 58.9034C421.205 61.3169 416.777 62.5236 411.667 62.5236V62.5613Z" fill="white"/>
          <path d="M485.962 49.325C484.751 49.6267 483.729 49.8907 482.859 50.0415C481.988 50.1924 481.08 50.2678 480.096 50.2678C478.355 50.2678 476.765 49.9284 475.327 49.2496C473.889 48.5708 472.754 47.4772 471.921 45.9688C471.088 44.4604 470.672 42.3486 470.672 39.6712V1.54614H455.722V40.3877C455.722 47.5526 457.539 53.0206 461.172 56.8294C464.806 60.6381 469.953 62.5613 476.652 62.5613C478.241 62.5613 479.831 62.4482 481.458 62.2596C483.048 62.0711 484.562 61.7317 486 61.2415V49.325H485.962Z" fill="white"/>
          <path d="M104.194 50.5317H63.1299V61.7317H104.194V50.5317Z" fill="#FF2222"/>
        </svg>
      </div>

      {/* Footer Bottom Credentials */}
      <div className="relative z-10 max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-sans font-medium text-zinc-600">
        <div className="flex items-center gap-2">
          <span>© 2026 Komutual Studio.</span>
          <span className="text-zinc-800">•</span>
          <span>All rights reserved.</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-zinc-400 transition-colors" onClick={(e) => e.preventDefault()}>Creative Terms</a>
          <a href="#" className="hover:text-zinc-400 transition-colors" onClick={(e) => e.preventDefault()}>Privacy Guidelines</a>
        </div>
      </div>

    </footer>
  );
}
