import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "+91",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Handle change function
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Special rule for phone input
    if (name === "phone") {
      // Only allow digits after +91 and limit to 10 digits
      const numeric = value.replace(/\D/g, ""); // remove non-digits
      const updated = "+91" + numeric.slice(0, 10);
      setFormData({ ...formData, phone: updated });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.message
    ) {
      setStatus("⚠️ Please fill out all fields.");
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus("⚠️ Invalid email address.");
      return;
    }

    if (formData.phone.length !== 13) {
      // +91 + 10 digits = 13 total
      setStatus("⚠️ Phone number must be 10 digits.");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setStatus("✅ Form submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "+91",
          message: "",
        });
      } else {
        const text = await response.text();
        setStatus("❌ Submission failed: " + (text || response.status));
      }
    } catch (err) {
      setStatus("❌ Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="px-6 md:px-16 py-16 bg-gradient-to-b from-white to-blue-50"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-blue-700">
        Contact Us
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <input
          type="text"
          name="phone"
          placeholder="+91XXXXXXXXXX"
          className="w-full p-3 my-5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          value={formData.phone}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          className="w-full p-3 mb-5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          rows="5"
          value={formData.message}
          onChange={handleChange}
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>

        {status && (
          <p className="text-center mt-4 text-gray-700 font-medium">
            {status}
          </p>
        )}
      </form>
    </section>
  );
}
