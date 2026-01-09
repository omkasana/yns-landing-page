export const Banner = () => {
  return (
    <section className="relative">
      {/* Hero Image */}
      <div className="relative h-[60vh] sm:h-[70vh] md:h-[80vh] overflow-hidden">
        <img
          src="/images/main-image.jpeg"
          alt="YNS Infratech Apartments"
          className="h-full w-full object-cover"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 " />
      </div>

      {/* Overlapping Title Text - starts 35% from bottom of image */}
      <div className="absolute bottom-0 left-0 right-0 px-4 pb-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-bg-main/90 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-accent-primary shadow-lg mb-3">
            <span className="h-2 w-2 rounded-full bg-accent-primary" />
            New launch in Ghaziabad
          </span>
          <h1 className="text-3xl font-bold tracking-tight leading-tight text-bg-main sm:text-4xl md:text-5xl lg:text-6xl drop-shadow-2xl">
            Premium 2 & 3 BHK<br />
            Apartments in Indraprastha
          </h1>
          <p className="mt-3 text-base text-bg-main/90 font-medium sm:text-lg drop-shadow-lg">
            Starting from ₹22 Lakhs
          </p>
        </div>
      </div>
    </section>
  )
}