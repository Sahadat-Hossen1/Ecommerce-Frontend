import React from "react";
import { use_Auth_Data_Context } from "../../Components/ContextApi/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiLogOut,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";

export default function Profile() {
  const { User, handleSignOut } = use_Auth_Data_Context();
  const navigate = useNavigate();
  // const x=import.meta.env.VITE_NAME
  // console.log(x);

  const SignOut = () => {
    handleSignOut().catch((error) => console.log(error));
    navigate("/");
  };
  //demo product 
  const demo_product=[]
  const profileName = User?.displayName || "Guest User";
  const profileEmail = User?.email || "No email added";
  const profilePhoto = User?.photoURL;
  const profilePhone = User?.phoneNumber || "Not added yet";
  const profileAddress = User?.address || "No address added";
  const joinedDate = User?.metadata?.creationTime
    ? new Date(User.metadata.creationTime).toLocaleDateString()
    : "Not available";
  const lastLogin = User?.metadata?.lastSignInTime
    ? new Date(User.metadata.lastSignInTime).toLocaleDateString()
    : "Not available";
  const provider =
    User?.providerData?.[0]?.providerId?.replace(".com", "") || "email";
  const initials = profileName
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
            Profile
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-950">
            Account Overview
          </h1>
        </div>
        <button
          onClick={SignOut}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-950 px-4 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-lg"
        >
          <FiLogOut className="h-4 w-4" />
          Log Out
        </button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* there will be user all details */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="bg-gray-950 px-6 py-8 text-white">
            <div className="flex flex-col items-center text-center">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt={profileName}
                  className="h-28 w-28 rounded-2xl object-cover ring-4 ring-white/20"
                />
              ) : (
                <div className="grid h-28 w-28 place-items-center rounded-2xl bg-white text-3xl font-bold text-gray-950 ring-4 ring-white/20">
                  {initials}
                </div>
              )}
              <h2 className="mt-4 text-2xl font-bold">{profileName}</h2>
              <p className="mt-1 text-sm text-gray-300">{profileEmail}</p>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-200 ring-1 ring-white/10">
                <FiCheckCircle className="h-4 w-4" />
                {User?.emailVerified ? "Verified account" : "Unverified account"}
              </span>
            </div>
          </div>

          <div className="space-y-4 p-5 sm:p-6">
            <h3 className="text-lg font-bold text-gray-950">Account details</h3>
            <div className="grid gap-3">
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <FiUser className="h-5 w-5 shrink-0 text-gray-500" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Name
                  </p>
                  <p className="truncate font-semibold text-gray-950">
                    {profileName}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <FiMail className="h-5 w-5 shrink-0 text-gray-500" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Email
                  </p>
                  <p className="truncate font-semibold text-gray-950">
                    {profileEmail}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <FiPhone className="h-5 w-5 shrink-0 text-gray-500" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Phone
                  </p>
                  <p className="truncate font-semibold text-gray-950">
                    {profilePhone}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <FiMapPin className="h-5 w-5 shrink-0 text-gray-500" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Address
                  </p>
                  <p className="truncate font-semibold text-gray-950">
                    {profileAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* there will all checkout product which had user checkout */}
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <FiShoppingBag className="h-6 w-6 text-gray-500" />
              <p className="mt-4 text-2xl font-bold text-gray-950">
                {demo_product.length}
              </p>
              <p className="text-sm font-medium text-gray-500">Total orders</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <FiCalendar className="h-6 w-6 text-gray-500" />
              <p className="mt-4 text-lg font-bold text-gray-950">
                {joinedDate}
              </p>
              <p className="text-sm font-medium text-gray-500">Joined</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <FiClock className="h-6 w-6 text-gray-500" />
              <p className="mt-4 text-lg font-bold text-gray-950">
                {lastLogin}
              </p>
              <p className="text-sm font-medium text-gray-500">Last login</p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h5 className="text-2xl font-bold text-gray-950">Order history</h5>
                <p className="text-sm text-gray-500">
                  View your recent purchases and checkout history.
                </p>
              </div>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gray-600">
                {provider} login
              </span>
            </div>

            <div className="mt-6">
              {
                demo_product.length !==0 ? <p className="rounded-xl bg-gray-50 p-4 font-semibold text-gray-950">product list </p>:<div className="grid place-items-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 py-12 text-center">
                  <FiShoppingBag className="h-12 w-12 text-gray-300" />
                  <p className="mt-4 text-lg font-semibold text-gray-950">You haven't placed any orders yet.</p>
                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    When you checkout products, your order history will appear here.
                  </p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
