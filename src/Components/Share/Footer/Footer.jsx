import react from "react";
import { NavLink } from "react-router-dom";
import { TiSocialFacebook,TiSocialInstagram,TiSocialGithub,TiSocialLinkedin } from "react-icons/ti";




export default function Footer() {
  return (
    <div className="mt-10 flex flex-col items-center border-t border-gray-100 bg-gray-950 px-4 py-8 text-white shadow-[0_-12px_30px_rgba(15,23,42,0.08)] sm:px-6 lg:px-8">
     <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
         {/* this for subscription */}
      <div className="flex w-full flex-col space-y-4 md:w-3/5">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Newsletter</h1>
        <p className="max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
          Be the first to hear about new products,exclusive events and online
          offers
        </p>
        <label className="text-sm font-medium text-gray-200">Sign up and get 5% off your first order.</label>
        <form className="flex w-full flex-col gap-2 rounded-2xl border border-white/10 bg-white/10 p-2 shadow-sm backdrop-blur sm:max-w-xl sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="min-h-12 flex-1 rounded-xl border-none bg-white px-4 text-sm font-medium text-gray-950 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
          />
          <button
            type="submit"
            className="min-h-12 rounded-xl border-none bg-white px-5 py-2 text-sm font-bold uppercase tracking-wide text-gray-950 transition hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-lg sm:w-40"
          >
            Subcribe{" "}
          </button>
        </form>
      </div>
      {/* this for show nave on footer */}
    
     
      <div className="w-full md:w-2/5 md:max-w-xs">
        <h1 className="py-2 text-xl font-bold tracking-tight sm:text-2xl">Shop Now </h1>
         <ul className="flex flex-col space-y-2 text-sm font-semibold uppercase tracking-wide text-gray-300">
        <li className="transition hover:translate-x-1 hover:text-white">
          <NavLink to="/">home</NavLink>
        </li>
        <li className="transition hover:translate-x-1 hover:text-white">
          <NavLink to="/about">about</NavLink>
        </li>
        <li className="transition hover:translate-x-1 hover:text-white">
          <NavLink to="/allproduct">allproduct</NavLink>
        </li>
        <li className="transition hover:translate-x-1 hover:text-white">
          <NavLink to="/contact">contact</NavLink>
        </li>
      </ul>
      </div>
     </div>

      
      {/* this for icons and link with icons */}
      <div className="mt-8 flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row">
        <div className="flex justify-center gap-2">
        <TiSocialFacebook className="h-10 w-10 cursor-pointer rounded-xl bg-white/10 p-2 text-gray-200 transition hover:-translate-y-0.5 hover:bg-white hover:text-gray-950"/>
        <TiSocialLinkedin className="h-10 w-10 cursor-pointer rounded-xl bg-white/10 p-2 text-gray-200 transition hover:-translate-y-0.5 hover:bg-white hover:text-gray-950"/>
        <TiSocialGithub className="h-10 w-10 cursor-pointer rounded-xl bg-white/10 p-2 text-gray-200 transition hover:-translate-y-0.5 hover:bg-white hover:text-gray-950"/>
        <TiSocialInstagram className="h-10 w-10 cursor-pointer rounded-xl bg-white/10 p-2 text-gray-200 transition hover:-translate-y-0.5 hover:bg-white hover:text-gray-950"/>

      </div>
      <p className="text-sm font-medium text-gray-400">
        @Powered By Sahadat Hossen
      </p>
      </div>
    </div>
  );
}
