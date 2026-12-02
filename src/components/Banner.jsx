// components/BannerVideo.jsx

export default function Banner() {
  return (
    <section className="relative w-full overflow-hidden">
      
      {/* Background Video */}
      <video
        className="h-[500px] w-full object-cover md:h-[600px] lg:h-[600px]"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/banner video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      {/* <div className="absolute inset-0 flex items-center justify-center">
        <div className="max-w-2xl px-5 text-center text-white">

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em]">
            New Collection
          </p>

          <h1 className="text-4xl font-bold md:text-6xl lg:text-7xl">
            Discover Your Style
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm md:text-base">
            Explore our latest collection designed for your everyday lifestyle.
          </p>

          <button className="mt-8 bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wider text-slate-900 transition hover:bg-slate-900 hover:text-white">
            Shop Now
          </button>

        </div>
      </div> */}

    </section>
  );
}