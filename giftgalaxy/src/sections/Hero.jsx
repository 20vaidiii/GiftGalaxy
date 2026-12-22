
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import {
  Sparkles,
  ArrowRight,
  Gift,
  Heart,
  Star
} from 'lucide-react'

const GiftBox = ({ color, ribbon, className = '' }) => {
  return (
    <div className={`relative ${className}`}>

      {/* Gift body */}
      <div
        className="absolute inset-0 overflow-hidden rounded-b-xl shadow-[0_18px_30px_rgba(80,45,35,0.18)]"
        style={{ background: color }}
      >
        {/* Vertical ribbon */}
        <div
          className="absolute left-1/2 top-0 h-full w-[15%] -translate-x-1/2"
          style={{ background: ribbon }}
        />

        {/* Horizontal ribbon */}
        <div
          className="absolute left-0 top-[45%] h-[13%] w-full"
          style={{ background: ribbon }}
        />
      </div>

      {/* Lid */}
      <div
        className="absolute -top-[7%] left-[-5%] z-20 h-[18%] w-[110%] rounded-lg shadow-md"
        style={{ background: color }}
      >
        <div
          className="absolute left-1/2 top-0 h-full w-[15%] -translate-x-1/2"
          style={{ background: ribbon }}
        />
      </div>

      {/* Bow */}
      <div className="absolute -top-[25%] left-1/2 z-30 -translate-x-1/2">
        <div
          className="absolute -left-7 top-1 h-7 w-10 rotate-[-25deg] rounded-[80%_20%_80%_20%]"
          style={{ background: ribbon }}
        />

        <div
          className="absolute left-[-8px] top-1 h-7 w-10 rotate-[25deg] rounded-[20%_80%_20%_80%]"
          style={{ background: ribbon }}
        />

        <div
          className="relative z-10 h-4 w-4 rounded-full"
          style={{ background: ribbon }}
        />
      </div>
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const visualRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Text entrance animation
      gsap.from(textRef.current.children, {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out'
      })

      // Gift illustration entrance
      gsap.from(visualRef.current, {
        opacity: 0,
        scale: 0.94,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out'
      })

      // Independent floating animation.
      // Animation is applied to inner wrappers,
      // not the elements responsible for positioning.
      gsap.utils.toArray('.gift-float').forEach((gift, index) => {
        gsap.to(gift, {
          y: index === 0 ? -12 : index === 1 ? -9 : -11,
          duration: 2.4 + index * 0.45,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: index * 0.3
        })
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[760px] items-center overflow-hidden bg-gradient-to-br from-[#FAD6C8] via-[#F6B5A5] to-[#E99488] pb-20 pt-32 lg:min-h-screen"
    >

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#F8D9CE]/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#C6EBFD]/50 blur-3xl" />

      <div className="relative mx-auto grid min-h-[760px] w-full max-w-[1440px] items-center gap-16 px-6 pb-24 pt-32 sm:px-10 lg:min-h-[790px] lg:grid-cols-2 lg:gap-12 lg:px-20 xl:px-28">

        {/* LEFT CONTENT */}
        <div
          ref={textRef}
          className="z-10 mx-auto w-full max-w-[560px] text-center lg:mx-0 lg:text-left"
        >

          {/* Badge */}
          <div className="mb-9 inline-flex items-center gap-2 rounded-full border border-[#F0D7CD] bg-white/80 px-5 py-3 text-sm font-medium text-[#986B62] shadow-sm">
            <Sparkles size={16} className="text-[#E68A91]" />
            A universe of thoughtful gifts
          </div>

          {/* Heading */}
          <h1 className="font-serif text-[48px] font-medium leading-[1.22] tracking-[-1.5px] text-[#45312D] sm:text-[60px] lg:text-[68px] xl:text-[76px]">
            Every Gift
            <br />
            Tells a
            <br />
            <span className="text-[#4B9DB1]">
              Story.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-[440px] text-[16px] leading-[1.9] text-[#806B65] sm:text-[17px] lg:mx-0">
            Find something special for every person you love.
            Explore thoughtful gift ideas and make every
            little moment unforgettable.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">

            <Link
              to="/gift-finder"
              className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-[#E87989] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_12px_25px_rgba(232,121,137,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D96578]"
            >
              Find Your Perfect Gift

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/recommendations"
              className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-[#E8CFC5] bg-white/80 px-8 py-4 text-[15px] font-semibold text-[#604842] transition-all duration-300 hover:border-[#E87989] hover:bg-white"
            >
              Explore Gifts
            </Link>
          </div>

          {/* Feature highlights */}
          <div className="mt-20 flex flex-wrap items-center justify-center gap-x-9 gap-y-5 pt-2 text-sm text-[#8A7169] lg:mt-24 lg:justify-start">

            <div className="flex items-center gap-3">
              <Heart size={21} className="shrink-0 text-[#E87989]" />
              <span>Thoughtful ideas</span>
            </div>

            <div className="flex items-center gap-3">
              <Gift size={21} className="shrink-0 text-[#4B9DB1]" />
              <span>Unique gifts</span>
            </div>

            <div className="flex items-center gap-3">
              <Star size={21} className="shrink-0 text-[#D6A34B]" />
              <span>Every occasion</span>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - GIFT ARRANGEMENT */}
        <div
          ref={visualRef}
          className="relative mx-auto h-[440px] w-full max-w-[540px] sm:h-[510px]"
        >

          {/* Soft circular background */}
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#EBCFC3]/80 bg-[#FBE6DC]/60 sm:h-[390px] sm:w-[390px]" />

          <div className="absolute left-1/2 top-1/2 h-[245px] w-[245px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5D2C5]/50 blur-2xl sm:h-[310px] sm:w-[310px]" />

          {/* MAIN TEAL GIFT - CENTER */}
          <div className="absolute left-1/2 top-[52%] z-20 h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 sm:h-[230px] sm:w-[230px]">
            <div className="gift-float h-full w-full">
              <GiftBox
                color="#48B8B4"
                ribbon="#FFF0D9"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* PINK GIFT - BOTTOM LEFT */}
          <div className="absolute bottom-[45px] left-[7%] z-30 h-[115px] w-[115px] sm:bottom-[48px] sm:left-[8%] sm:h-[145px] sm:w-[145px]">
            <div className="gift-float h-full w-full">
              <GiftBox
                color="#F29BA5"
                ribbon="#FFE6D8"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* GOLDEN GIFT - TOP RIGHT */}
          <div className="absolute right-[7%] top-[55px] z-10 h-[105px] w-[105px] sm:right-[9%] sm:top-[65px] sm:h-[130px] sm:w-[130px]">
            <div className="gift-float h-full w-full">
              <GiftBox
                color="#E9B86F"
                ribbon="#FFF1D5"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Decorative elements */}
          <Sparkles
            className="absolute right-[13%] top-[18%] text-[#D9A65D]"
            size={30}
          />

          <Star
            className="absolute left-[12%] top-[23%] rotate-12 text-[#E58E9A]"
            size={22}
          />

          <Heart
            className="absolute bottom-[16%] right-[13%] text-[#E87989]"
            size={25}
          />

          <Sparkles
            className="absolute bottom-[25%] left-[20%] text-[#4B9DB1]"
            size={19}
          />

          {/* Floating message */}
          <div className="absolute right-0 top-[39%] z-30 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-lg sm:right-[1%]">
            <p className="font-serif text-sm italic text-[#604842]">
              Made with love
            </p>

            <div className="mt-1 flex gap-1">
              {[1, 2, 3, 4, 5].map((item) => (
                <Star
                  key={item}
                  size={11}
                  fill="#E8B75E"
                  className="text-[#E8B75E]"
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
