const logos = [
  "/assets/walmart.svg",
  "/assets/grocery-outlet.svg",
  "/assets/heb.svg",
  "/assets/meijer.svg",
  "/assets/publix.svg",
  "/assets/raleys.svg",
  "/assets/sams-club.svg",
  "/assets/shoprite.svg",
  "/assets/target.svg",
  "/assets/the-fresh-market.svg",
  "/assets/wegmans.svg",
  "/assets/whole-foods.svg",
];
export default function LogoSilder() {
  return (
    <section className="w-full overflow-hidden border-y border-[#f2f0ed] bg-white py-10 md:py-12">

      <div className="flex w-max animate-logo-slide items-center">

        {/* First set */}
        {logos.map((logo, index) => (
          <div
            key={`logo-1-${index}`}
            className=" mx-10 flex h-16 shrink-0 items-center justify-center  "
          >
            <img
              src={logo}
              alt="Retail partner"
              className="max-h-10 max-w-full object-contain"
            />
          </div>
        ))}

        {/* Duplicate set */}
        {logos.map((logo, index) => (
          <div
            key={`logo-2-${index}`}
            className=" mx-10 flex h-16 shrink-0 items-center justify-center "
          >
            <img
              src={logo}
              alt="Retail partner"
              className=" max-h-10 max-w-full  object-contain"
            />
          </div>
        ))}

      </div>
    </section>
  )
}
