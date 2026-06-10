import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { PixelTrail } from './ui/pixel-trail';
import { GooeyFilter } from './ui/gooey-filter';

export default function OurTeam() {
  const [isExpanded, setIsExpanded] = useState(false);

  const team = [
    {
      name: "Anam wp",
      role: "Ui Designer",
      portrait: "https://www.dropbox.com/scl/fi/v9xirr9nsak4pfwjtz6zu/anam.webp?rlkey=ug9440a0ja75evt4z6ec6q8rg&st=98je0aju&raw=1"
    },
    {
      name: "Angga Baktief",
      role: "Creative Lead",
      portrait: "https://www.dropbox.com/scl/fi/whgb45wrqgjom2fijnx09/Angga.webp?rlkey=8gulk4piaq6yybxqn7kbuff4r&st=ws1i0ljs&raw=1"
    },
    {
      name: "Denis Fuskas",
      role: "Illustrator",
      portrait: "https://www.dropbox.com/scl/fi/sm1a4gg5t8dhc24xtmrsh/denis.webp?rlkey=jxhtqfkg04ouagmo9069ozz1h&st=67x7nxoj&raw=1"
    },
    {
      name: "Septyan F",
      role: "Logo Specialist",
      portrait: "https://www.dropbox.com/scl/fi/ejqw1mbpro01zyrljxd2b/septyan.webp?rlkey=bn0bxnr9wkrppom656k1cv62k&st=xj59rjpk&raw=1"
    },
    {
      name: "Wisnu Adi",
      role: "Brand Designer",
      portrait: "https://www.dropbox.com/scl/fi/mw6p72hxamycgpz3eqjg1/Wisnu.webp?rlkey=pedvtfqmff0x439z270dwf3gf&st=rju7jv8m&raw=1"
    },
    {
      name: "Brm Yudhistira",
      role: "Motion Designer",
      portrait: "https://www.dropbox.com/scl/fi/4m6i1m08ln4lsl52f58ej/Brm.webp?rlkey=p6vfrw3azeu9k3z1sjecigr9g&st=zcr7dvtx&raw=1"
    }
  ];

  // Show first 4 default team members, otherwise show all
  const visibleTeam = isExpanded ? team : team.slice(0, 4);

  return (
    <section id="team" className="relative w-full py-28 px-8 sm:px-12 md:px-16 lg:px-24 border-t border-white/[0.04] bg-[#070708]/45 select-none overflow-hidden">
      
      {/* Dynamic Gooey Pixel Trail cursor effect restricted to this team section */}
      <GooeyFilter id="team-gooey-pixel-trail" strength={6} />
      
      <div 
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.55]"
        style={{ filter: "url(#team-gooey-pixel-trail)" }}
      >
        <PixelTrail
          pixelSize={32}
          fadeDuration={850}
          delay={200}
          pixelClassName="bg-[#FF2222]"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Simple minimalist header matching the reference screenshot */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-24">
          <div className="md:w-1/2">
            <h2 className="text-[35px] font-sans font-normal tracking-tight text-white leading-tight">
              Meet the team,<br />and experts
            </h2>
          </div>
          <div className="md:w-1/2 md:max-w-md">
            <div className="flex flex-col items-start gap-6">
              <p className="text-sm text-zinc-400 font-sans leading-relaxed tracking-wide text-pretty">
                We design memorable Brand Identities and impactful Interface Designs for leading tech companies around the world. 150+ enterprises and startups have already trusted our team to help them amplify their presence and achieve targets through design.
              </p>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs font-medium text-zinc-300 hover:text-white bg-white/5 border border-white/10 hover:border-[#FF2222]/30 px-4 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5"
              >
                {isExpanded ? (
                  <>
                    <span>See Less Members</span>
                    <Minus className="h-3 w-3 stroke-[2.5]" />
                  </>
                ) : (
                  <>
                    <span>See All Members ({team.length})</span>
                    <Plus className="h-3 w-3 stroke-[2.5]" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Minimalist Grid Layout with spacing/gaps of image cards rather than lines */}
        <motion.div 
          layout="position"
          className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-14" 
          id="team_grid_container"
        >
          <AnimatePresence mode="popLayout">
            {visibleTeam.map((member, idx) => {
              return (
                <motion.div
                  key={member.portrait}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex flex-col"
                  id={`team_card_${idx}`}
                >
                  {/* Image layout: slightly rounded, high contrast black & white */}
                  <div className="relative aspect-square w-full bg-zinc-900 overflow-hidden rounded-md border border-white/[0.04] transition-all duration-500">
                    <img
                      src={member.portrait}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale transition-all duration-700 ease-[0.16,1,0.3,1] group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-80" />
                    
                    {/* Rotate Slide in SVG on top right when group is hovered */}
                    <div 
                      className="absolute top-3 right-3 w-10 h-10 md:w-12 md:h-12 pointer-events-none transition-all duration-500 ease-[0.16,1,0.3,1] transform opacity-0 scale-75 translate-x-6 -translate-y-6 -rotate-90 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:rotate-0"
                    >
                      <svg width="100%" height="100%" viewBox="0 0 95 95" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath={`url(#clip0_2112_194_${idx})`}>
                          <path fillRule="evenodd" clipRule="evenodd" d="M47.5 0C73.6156 0 95 21.3656 95 47.5C95 73.6156 73.6344 95 47.5 95C21.3656 95 0 73.6156 0 47.5C0 21.3656 21.3656 0 47.5 0Z" fill="#000000"/>
                          <path d="M23.7124 33.9634V61.7312H30.5839V50.241H37.2865C39.1452 50.241 40.7035 50.3912 41.6986 52.1936C42.0741 52.8883 42.2806 53.8646 42.2806 55.1037V61.7312H49.1521V55.3102C49.1521 52.0059 48.3073 49.4901 46.6551 47.7252C44.5899 45.5474 41.9239 45.078 39.0513 45.078L50.3537 33.9634H42.1116L30.6778 45.078H30.5839V33.9634H23.7124Z" fill="#FF2222"/>
                          <path d="M62.2193 49.0583C63.5148 49.0583 64.5098 48.6077 65.2233 47.7252C65.918 46.8428 66.2747 45.416 66.2747 43.4634C66.2747 41.5108 65.9179 40.1403 65.2421 39.2391C64.5474 38.3567 63.5336 37.9061 62.2193 37.9061C60.9051 37.9061 59.8349 38.3567 59.1403 39.2391C58.4456 40.1215 58.0889 41.5296 58.0889 43.4634C58.0889 45.3972 58.4456 46.8241 59.1403 47.7252C59.8349 48.6077 60.8676 49.0583 62.2193 49.0583ZM62.2193 53.6768C60.0039 53.6768 58.0889 53.2638 56.493 52.4377C54.8972 51.6116 53.6581 50.4476 52.7757 48.9081C51.912 47.3685 51.4614 45.5662 51.4614 43.4446C51.4614 41.3231 51.8932 39.5583 52.7757 38.0187C53.6581 36.4792 54.8972 35.3152 56.493 34.4703C58.0889 33.2124 60.0039 33.2124 62.2193 33.2124C64.4347 33.2124 66.2559 33.6254 67.8705 34.4703C69.4664 35.3152 70.7055 36.4792 71.5879 38.0187C72.4703 39.5395 72.9021 41.3606 72.9021 43.4446C72.9021 45.5286 72.4703 47.3685 71.5879 48.9081C70.7055 50.4288 69.4664 51.6116 67.8705 52.4377C66.2747 53.2638 64.3784 53.6768 62.2193 53.6768Z" fill="#FF2222"/>
                          <path d="M71.6255 56.5681H52.7382V61.7312H71.6255V56.5681Z" fill="#FF2222"/>
                        </g>
                        <defs>
                          <clipPath id={`clip0_2112_194_${idx}`}>
                            <rect width="95" height="95" fill="white"/>
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                  </div>

                  {/* Minimal text layout exactly as requested */}
                  <div className="mt-4 text-left">
                    <h3 className="text-base font-sans font-medium text-white tracking-tight leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs font-sans text-zinc-500 mt-1">
                      {member.role}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
