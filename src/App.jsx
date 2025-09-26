// import "./styles.css";

import React, { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    device: "",
    issue: "",
  });
  const [trackingNumber, setTrackingNumber] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    if (step === 2) {
      const randomTracking =
        "TRK-" + Math.floor(100000 + Math.random() * 900000);
      setTrackingNumber(randomTracking);
    }
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking Confirmed!\nTracking: " + trackingNumber);
    console.log("Form submitted:", formData, trackingNumber);
  };

  const steps = [
    { id: 1, label: "Personal Info" },
    { id: 2, label: "Device Info" },
    { id: 3, label: "Confirmation" },
  ];

  // Progress percentage
  const progressPercent = ((step - 1) / (steps.length - 1)) * 100;

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
        Mobile Repair Booking Form
      </h2>

      {/* Progress bar with animation */}
      <div className="relative mb-10">
        <div className="absolute top-5 left-0 w-full h-1 bg-gray-300 rounded"></div>
        <div
          className="absolute top-5 left-0 h-1 bg-blue-600 rounded transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        ></div>
        <div className="flex justify-between relative z-10">
          {steps.map((s) => (
            <div key={s.id} className="flex flex-col items-center w-1/3">
              <div
                className={`rounded-full w-10 h-10 flex items-center justify-center text-white font-bold mb-2 transition-all duration-500 ${
                  step >= s.id ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                {s.id}
              </div>
              <span
                className={`text-sm font-medium transition-colors duration-500 ${
                  step === s.id ? "text-blue-600" : "text-gray-500"
                }`}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Step 1: Personal Info */}
        {step === 1 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Step 1: Personal Info
            </h3>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded-lg mb-3 focus:ring focus:ring-blue-300"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded-lg mb-3 focus:ring focus:ring-blue-300"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded-lg mb-3 focus:ring focus:ring-blue-300"
            />
            <button
              type="button"
              onClick={nextStep}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Next →
            </button>
          </div>
        )}

        {/* Step 2: Product Info */}
        {step === 2 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Step 2: Device Info</h3>
            <input
              type="text"
              name="device"
              placeholder="Device Model (e.g. iPhone 13)"
              value={formData.device}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded-lg mb-3 focus:ring focus:ring-blue-300"
            />
            <textarea
              name="issue"
              placeholder="Describe the issue"
              value={formData.issue}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded-lg mb-3 focus:ring focus:ring-blue-300"
            ></textarea>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={prevStep}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={nextStep}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Step 3: Confirmation</h3>
            <div className="bg-gray-100 p-4 rounded-lg mb-4">
              <p>
                <b>Name:</b> {formData.name}
              </p>
              <p>
                <b>Email:</b> {formData.email}
              </p>
              <p>
                <b>Phone:</b> {formData.phone}
              </p>
              <p>
                <b>Device:</b> {formData.device}
              </p>
              <p>
                <b>Issue:</b> {formData.issue}
              </p>
            </div>
            <h4 className="text-green-600 font-bold text-xl mb-4">
              Tracking Number: {trackingNumber}
            </h4>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={prevStep}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
