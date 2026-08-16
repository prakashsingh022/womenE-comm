import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import { Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const defaultBanners = [
  { _id: 'default-1', image: '/Images/poster.png', title: 'Festive Collection' },
  { _id: 'default-2', image: '/Images/poster6.png', title: 'The New Whimsical Collection' },
  { _id: 'default-3', image: '/Images/postre5.png', title: 'Unique Style | Reimagined Patterns' },
];

export default function OfferZone() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/banners?t=${Date.now()}`, {
          headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' }
        });
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setBanners(data);
        } else {
          setBanners(defaultBanners);
        }
      } catch (error) {
        console.error('Failed to fetch banners, using default slides:', error);
        setBanners(defaultBanners);
      } finally {
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  const slideList = banners.length > 0 ? banners : defaultBanners;

  const settings = {
    dots: false,
    arrows: false,
    infinite: slideList.length > 1,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: isPlaying && slideList.length > 1,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
  };

  const togglePlay = () => {
    if (isPlaying) {
      sliderRef.current?.slickPause();
      setIsPlaying(false);
    } else {
      sliderRef.current?.slickPlay();
      setIsPlaying(true);
    }
  };

  const goToSlide = (index) => {
    sliderRef.current?.slickGoTo(index);
  };

  const handlePrev = () => {
    sliderRef.current?.slickPrev();
  };

  const handleNext = () => {
    sliderRef.current?.slickNext();
  };

  if (loading) {
    return <div className="w-full aspect-[16/6] sm:aspect-[21/9] lg:aspect-[3/1] max-h-[480px] min-h-[180px] bg-slate-900 animate-pulse" />;
  }

  return (
    <div className="w-full relative group bg-slate-950 overflow-hidden select-none">
      <div className="w-full aspect-[16/6] sm:aspect-[21/9] lg:aspect-[3/1] max-h-[480px] min-h-[180px]">
        <Slider ref={sliderRef} {...settings}>
          {slideList.map(({ _id, image, title, link }) => (
            <div key={_id} className="w-full aspect-[16/6] sm:aspect-[21/9] lg:aspect-[3/1] max-h-[480px] min-h-[180px] relative bg-slate-950">
              <img
                src={image || '/Images/poster.png'}
                alt={title || "Banner"}
                className="w-full h-full object-cover object-center"
                onError={(e) => (e.currentTarget.src = '/Images/poster.png')}
              />
              {link && <a href={link} className="absolute inset-0 z-10" aria-label={title || "Banner"} />}
            </div>
          ))}
        </Slider>
      </div>

      {/* Control Bar (AJIO Style) */}
      {slideList.length > 1 && (
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-6 sm:right-6 flex items-center justify-between pointer-events-none z-20">
          {/* Pause / Play Button (Bottom Left) */}
          <button
            onClick={togglePlay}
            className="pointer-events-auto w-7 h-7 sm:w-8 sm:h-8 bg-black/80 hover:bg-black text-white flex items-center justify-center rounded-sm transition-all shadow-md active:scale-95 cursor-pointer"
            title={isPlaying ? "Pause autoplay" : "Play autoplay"}
            aria-label={isPlaying ? "Pause autoplay" : "Play autoplay"}
          >
            {isPlaying ? <Pause size={14} className="fill-white" /> : <Play size={14} className="fill-white ml-0.5" />}
          </button>

          {/* Pill Indicators (Bottom Center) */}
          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 bg-black/30 backdrop-blur-md rounded-full shadow-inner border border-white/10">
            {slideList.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full h-2 sm:h-2.5 cursor-pointer ${currentSlide === idx
                    ? "w-7 sm:w-9 bg-white shadow-sm"
                    : "w-2 sm:w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
              />
            ))}
          </div>

          {/* Prev / Next Buttons (Bottom Right) */}
          <div className="pointer-events-auto flex items-center gap-1">
            <button
              onClick={handlePrev}
              className="w-7 h-7 sm:w-8 sm:h-8 bg-black/80 hover:bg-black text-white flex items-center justify-center rounded-sm transition-all shadow-md active:scale-95 cursor-pointer"
              aria-label="Previous slide"
              title="Previous slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              className="w-7 h-7 sm:w-8 sm:h-8 bg-black/80 hover:bg-black text-white flex items-center justify-center rounded-sm transition-all shadow-md active:scale-95 cursor-pointer"
              aria-label="Next slide"
              title="Next slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


