import React from "react";

const certifications = [
  {
    name: "NSDC",
    logo: "assets/certificates/NSDC.png",
  },
  {
    name: "Google for Education",
    logo: "assets/certificates/google.webp",
  },
  {
    name: "NASSCOM",
    logo: "assets/certificates/nasscom.png",
  },
  {
    name: "Coursera",
    logo: "assets/certificates/coursera.png",
  },
];

const CertificationSlider = () => {
  return (
  <section className="py-16 overflow-hidden dark:bg-white bg-[#0F172A] transition-all duration-500">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-4xl font-bold text-center dark:text-gray-900 text-white">
      Certifications
    </h2>

    <p className="text-center text-gray-300 dark:text-gray-600 mt-3 mb-12">
      Certifications from globally recognized organizations.
    </p>

    <div className="relative overflow-hidden">
      {/* Gradient Effects */}
      <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r dark:from-white from-[#0F172A] to-transparent z-10" />

      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l dark:from-white from-[#0F172A] to-transparent z-10" />

      <div className="slider-track">
  {[...certifications, ...certifications].map((item, index) => (
    <div
      key={index}
      className="min-w-[170px] flex items-center justify-center"
    >
      <div
        className="
          w-24 h-24
          bg-gray-100 dark:bg-gray-800
          rounded-full
          overflow-hidden
          border-4 border-blue-500 dark:border-white
          shadow-xl
          hover:scale-110
          transition-all
          duration-500
        "
      >
        <img
          src={item.logo}
          alt={item.name}
          className="
            w-full
            h-full
            bg-white
            object-cover
            rounded-full
            p-1
          "
        />
      </div>
    </div>
  ))}
</div>
    </div>
  </div>
</section>
  );
};

export default CertificationSlider;