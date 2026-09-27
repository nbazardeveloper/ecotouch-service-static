"use client";

import { useEffect, useRef, useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import whyChooseUsData from "./whyChooseUsData";
import { openContactModal } from "@/lib/contactModal";
import { renderNumberAware } from "@/lib/renderNumberAware";

const WhyChooseUs = () => {
  // Постер показывается сразу (нулевая задержка), видео проявляется поверх
  // него плавным fade-in, когда реально начало воспроизводиться — так на
  // медленной сети не будет ни пустого места, ни рывка при подмене кадра.
  const [videoPlaying, setVideoPlaying] = useState(false);
  // Ролик весит ~2.4 МБ и раньше качался сразу при открытии страницы
  // (preload="auto"), хотя блок далеко внизу — на мобильном это была
  // самая тяжёлая загрузка на главной. Теперь src подставляется только
  // когда блок подъезжает к экрану; до этого виден постер.
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const el = videoBoxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadVideo(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="why-choose-us" className="py-16 md:py-20 lg:py-28 bg-white">
      <div className="container">
        <SectionTitle
          title="Why Customers Choose Us"
          paragraph="" // Оставляем пустым как на референсе
          center
        />

        <div className="flex flex-col lg:flex-row-reverse gap-12 lg:gap-16 items-center">

          {/* Видео — отдельная карточка сбоку, вместо статичного фото.
              Зацикленный фоновый ролик без звука и без controls, как принято
              для decorative hero-видео: autoPlay+muted+loop+playsInline —
              единственная комбинация, которую все браузеры разрешают
              воспроизводить без клика пользователя. */}
          <div className="w-full lg:w-[540px] shrink-0">
            <div ref={videoBoxRef} className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-3xl shadow-one bg-black">
              {loadVideo && (
                <video
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    videoPlaying ? "opacity-100" : "opacity-0"
                  }`}
                  src="/videos/why-us.mp4"
                  poster="/images/why-choose-us/why-us-poster.webp"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onPlaying={() => setVideoPlaying(true)}
                />
              )}
              {/* Фото-заглушка поверх видео, пока оно не готово к показу.
                  Тот же файл, что и poster у <video>, — не лишняя загрузка,
                  а гарантия отсутствия "мигания" на слабом соединении. */}
              <img
                src="/images/why-choose-us/why-us-poster.webp"
                alt="Beautifully maintained home exterior"
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  videoPlaying ? "opacity-0" : "opacity-100"
                }`}
              />
            </div>
          </div>

          {/* Преимущества */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-10 lg:gap-y-0 mb-12">
              {whyChooseUsData.map((feature, i) => (
                <div
                  key={feature.id}
                  className={`text-left flex flex-col items-start lg:flex-row lg:items-start lg:gap-6 lg:py-7 ${
                    i > 0 ? "lg:border-t lg:border-stroke" : ""
                  }`}
                >
                  <div className="mb-5 lg:mb-0 flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-primary/5 text-primary">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-black sm:text-xl">
                      {renderNumberAware(feature.title)}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-body-color max-w-[440px]">
                      {feature.paragraph}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA кнопка */}
            <div className="text-center lg:text-left">
              <button
                onClick={openContactModal}
                className="rounded-full bg-primary px-12 py-5 text-base font-bold text-white shadow-signUp transition duration-300 hover:bg-primary/90"
              >
                Book Online Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
