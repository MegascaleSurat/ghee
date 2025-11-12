import React, { useState } from "react";
import { Send, User, Mail, Phone, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    currentGhee: "",
    monthlyUsage: "",
    familyMembers: "",
    requiredGhee: "",
    interestedType: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "https://adminmega.megascale.co.in/ghee_form_submit.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();
      console.log("Lead Data:", formData);
      console.log("Server Response:", result);

      if (result.status === "success") {
        // success animation / message
        setIsSubmitting(false);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);

        // reset form
        setFormData({
          currentGhee: "",
          monthlyUsage: "",
          familyMembers: "",
          requiredGhee: "",
          interestedType: "",
          name: "",
          email: "",
          phone: "",
          message: "",
        });

        // go back to step 1
        setStep(1);
      } else {
        alert("Error: " + result.message);
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100 flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-7xl w-full bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-amber-100 overflow-hidden grid md:grid-cols-2">
        {/* LEFT SIDE IMAGE */}
        <div className="relative hidden md:block">
          {/* <img
            src="/32.webp"
            alt="Pure Ghee"
            className="w-full h-full object-cover"
          /> */}

          <video
            src="/bilona.mp4" // 👈 replace with your actual video path (e.g., public/9.mp4)
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-[500px] md:h-[600px] object-cover rounded-3xl transform group-hover:scale-105 transition-all duration-700"
          ></video>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-8 md:p-10 bg-amber-50">
          <div>
            <h3 className="text-center text-4xl font-bold text-amber-900 mb-4">
              {step === 1 && "Let’s Start With a Few Questions"}
              {step === 2 && "Tell Us Your Preference"}
              {step === 3 && "Your Contact Details"}
            </h3>
            <div className="mt-4 h-1 w-24 mx-auto bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full mb-8 "></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1 */}
            {step === 1 && (
              <div className="animate-fade-in space-y-4">
                <div>
                  <label className="block text-amber-900 font-semibold mb-2">
                    Which ghee are you currently using?
                  </label>
                  <input
                    type="text"
                    name="currentGhee"
                    value={formData.currentGhee}
                    onChange={handleChange}
                    placeholder="Ex: Homemade, Other Brand..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-amber-900 font-semibold mb-2">
                    How much ghee do you use monthly? (in kg/gm)
                  </label>
                  <input
                    type="text"
                    name="monthlyUsage"
                    value={formData.monthlyUsage}
                    onChange={handleChange}
                    placeholder="Ex: 2 kg or 200gm"
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-amber-900 font-semibold mb-2">
                    How many people live in your home?
                  </label>
                  <input
                    type="number"
                    name="familyMembers"
                    value={formData.familyMembers}
                    onChange={handleChange}
                    placeholder="Ex: 4"
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition"
                    required
                  />
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="animate-fade-in space-y-6">
                <div>
                  <label className="block text-amber-900 font-semibold mb-3">
                    How much ghee would you like to purchase from us each month?
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="text"
                      name="requiredGhee"
                      value={formData.requiredGhee || ""}
                      onChange={handleChange}
                      placeholder="kg/gm"
                      className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition"
                    />
                  </div>
                  <p className="text-sm text-amber-700 mt-2">
                    Example: 1 kg 500 g = 1500 g per month
                  </p>
                </div>

                <div>
                  <label className="block text-amber-900 font-semibold mb-3">
                    Which type of ghee are you interested in?
                  </label>
                  <select
                    name="interestedType"
                    value={formData.interestedType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition cursor-pointer"
                    required
                  >
                    <option value="">Select Ghee Type</option>
                    <option value="A2 Cow Ghee">A2 Cow Ghee</option>
                    <option value="Desi Cow Ghee">Desi Cow Ghee</option>
                    <option value="Buffalo Ghee">Buffalo Ghee</option>
                    <option value="Organic Ghee">Organic Ghee</option>
                    <option value="Gir Cow Ghee">Gir Cow Ghee</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="animate-fade-in space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-amber-900 font-semibold mb-2">
                    <User className="w-5 h-5" /> Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-amber-900 font-semibold mb-2">
                    <Mail className="w-5 h-5" /> Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-amber-900 font-semibold mb-2">
                    <Phone className="w-5 h-5" /> Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-amber-900 font-semibold mb-2">
                    <MessageSquare className="w-5 h-5" /> Message
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 outline-none transition resize-none"
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-5 py-2.5 rounded-xl border-2 border-amber-400 text-amber-700 font-semibold hover:bg-amber-100 transition"
                >
                  ← Back
                </button>
              ) : (
                <div></div>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-2.5 bg-amber-700 text-white font-semibold rounded-xl hover:bg-amber-800 transition"
                >
                  Next →
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className="px-6 py-2.5 bg-amber-700 text-white font-semibold rounded-xl shadow hover:bg-amber-800 transition disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : submitted ? (
                    <>✨ Sent!</>
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Submit
                    </>
                  )}
                </button>
              )}
            </div>
          </form>

          {submitted && (
            <p className="mt-6 p-4 bg-green-100 border border-green-400 text-green-800 rounded-xl text-center font-medium animate-fade-in">
              Thank you! We’ll get back to you soon 🌿
            </p>
          )}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-in-out;
        }
      `}</style>
    </section>
  );
}
