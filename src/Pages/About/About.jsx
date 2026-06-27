import React from "react";
import {
  FiCheckCircle,
  FiCreditCard,
  FiMapPin,
  FiPackage,
  FiShield,
  FiShoppingBag,
  FiTruck,
  FiUsers,
} from "react-icons/fi";

export default function About() {
  const stats = [
    { label: "Happy customers", value: "12K+" },
    { label: "Products listed", value: "500+" },
    { label: "District coverage", value: "64" },
    { label: "Support hours", value: "7 days" },
  ];

  const features = [
    {
      icon: FiTruck,
      title: "Fast Bangladesh delivery",
      text: "We deliver across Dhaka and all 64 districts through reliable courier partners.",
    },
    {
      icon: FiCreditCard,
      title: "Local payment options",
      text: "Customers can shop with cash on delivery, bKash, Nagad, Rocket, and cards.",
    },
    {
      icon: FiShield,
      title: "Trusted product quality",
      text: "Every product is checked so customers get authentic items at fair prices.",
    },
  ];

  const values = [
    "Affordable electronics and lifestyle products for everyday shoppers.",
    "Clear pricing with no confusing checkout experience.",
    "Friendly support for delivery, return, and product questions.",
    "A shopping experience designed for Bangladeshi customers first.",
  ];

  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
              About Won Shop
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
              A modern ecommerce shop built for Bangladesh.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">
              Won Shop is a Bangladeshi online shopping platform focused on
              making quality gadgets, accessories, and lifestyle products easier
              to discover, compare, and buy from anywhere in the country.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm ring-1 ring-gray-100">
                <FiMapPin className="h-5 w-5 text-gray-500" />
                Dhaka based, nationwide service
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm ring-1 ring-gray-100">
                <FiShoppingBag className="h-5 w-5 text-gray-500" />
                Customer-first shopping
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
            <div className="relative overflow-hidden rounded-xl bg-gray-100">
              <img
                src="/Headphone.jpg"
                alt="Featured ecommerce product"
                className="h-72 w-full object-cover sm:h-96"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                  Our Promise
                </p>
                <p className="mt-1 text-lg font-bold text-gray-950">
                  Better products, faster delivery, easier shopping.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <p className="text-3xl font-bold text-gray-950">{item.value}</p>
              <p className="mt-1 text-sm font-semibold text-gray-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gray-950 text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-gray-950">
                  {feature.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-2xl bg-gray-950 p-6 text-white shadow-xl sm:p-8">
            <FiUsers className="h-10 w-10 text-gray-300" />
            <h2 className="mt-5 text-3xl font-bold">Why we started</h2>
            <p className="mt-4 text-sm leading-7 text-gray-300 sm:text-base">
              Online shopping in Bangladesh should feel simple, honest, and
              dependable. We built Won Shop to help customers find useful
              products quickly, understand what they are buying, and receive
              orders without unnecessary hassle.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gray-100">
                <FiPackage className="h-6 w-6 text-gray-700" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                  Our Values
                </p>
                <h2 className="text-2xl font-bold text-gray-950">
                  Built around trust
                </h2>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {values.map((value) => (
                <div
                  key={value}
                  className="flex gap-3 rounded-xl bg-gray-50 p-4"
                >
                  <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-gray-700" />
                  <p className="text-sm font-medium leading-6 text-gray-700">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
