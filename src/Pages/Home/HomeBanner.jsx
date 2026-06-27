import React, { useContext, useEffect, useState } from "react";
import { Product_Context } from "../../Components/ContextApi/ContextApi";

export default function HomeBanner() {
  const { After_Filter_Product } = useContext(Product_Context);

  const [img, setimg] = useState("");
  useEffect(() => {
    const banerImg = After_Filter_Product[3];
    if (banerImg) {
      setimg(banerImg.image);
    }
  }, [After_Filter_Product]);

  return (
    <section
      className="relative mx-auto mb-8 min-h-[420px] w-full overflow-hidden bg-gray-950 shadow-xl sm:min-h-[480px] lg:min-h-[540px]"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(3, 7, 18, 0.92) 0%, rgba(3, 7, 18, 0.72) 45%, rgba(3, 7, 18, 0.12) 100%), url(${img || "/Headphone.jpg"})`,
        backgroundPosition: "center right",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.14),transparent_32%)]"></div>

      <div className="relative mx-auto flex min-h-[420px] max-w-7xl items-center px-4 py-12 sm:min-h-[480px] sm:px-6 lg:min-h-[540px] lg:px-8">
        <div className="max-w-2xl text-white">
          <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gray-200 ring-1 ring-white/20 backdrop-blur">
            New season deals
          </div>

          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Electronic Deals
            <span className="block text-gray-300">Up to 30% Off</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
            Shop headphones, phones, gaming gear, TVs, and everyday tech with
            fast delivery across Bangladesh.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-xl bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-gray-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-gray-100">
              Get yours
            </button>
            <button className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20">
              Explore offers
            </button>
          </div>

          <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10 backdrop-blur">
              <p className="text-lg font-bold">64</p>
              <p className="text-xs font-medium text-gray-300">Districts</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10 backdrop-blur">
              <p className="text-lg font-bold">COD</p>
              <p className="text-xs font-medium text-gray-300">Available</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10 backdrop-blur">
              <p className="text-lg font-bold">7 Day</p>
              <p className="text-xs font-medium text-gray-300">Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
