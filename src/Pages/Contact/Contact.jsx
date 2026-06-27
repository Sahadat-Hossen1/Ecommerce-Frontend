import React from "react";

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.target;
    const formData = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    console.log("Contact form data:", formData);
    form.reset();
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="rounded-2xl bg-gray-950 p-6 text-white shadow-xl sm:p-8 lg:sticky lg:top-28">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-400">
            Contact Us
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Let's talk about your order
          </h1>
          <p className="mt-4 text-sm leading-6 text-gray-300 sm:text-base">
            Have a question about products, delivery, payment, or support? Send
            us a message and we will get back to you soon.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-xl bg-white/10 p-4 ring-1 ring-white/10">
              <p className="text-sm font-semibold text-gray-400">Email</p>
              <p className="mt-1 font-semibold">support@wonshop.com</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 ring-1 ring-white/10">
              <p className="text-sm font-semibold text-gray-400">Phone</p>
              <p className="mt-1 font-semibold">+880 1234 567 890</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 ring-1 ring-white/10">
              <p className="text-sm font-semibold text-gray-400">Location</p>
              <p className="mt-1 font-semibold">Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:bg-white focus:ring-4 focus:ring-gray-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:bg-white focus:ring-4 focus:ring-gray-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="Your phone number"
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:bg-white focus:ring-4 focus:ring-gray-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                placeholder="How can we help?"
                required
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:bg-white focus:ring-4 focus:ring-gray-100"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Message
            </label>
            <textarea
              name="message"
              placeholder="Write your message..."
              required
              rows="6"
              className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:bg-white focus:ring-4 focus:ring-gray-100"
            ></textarea>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-gray-950 px-5 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-lg sm:w-auto"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
