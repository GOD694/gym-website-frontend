import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import gymImage from "../assets/gym.png";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    goal: "",
    message: "",
  });

  const formRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const imageContentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          formRef.current,
          { opacity: 0, x: -50 },
          { opacity: 1, x: 0, duration: 0.8 },
          "-=0.3"
        )
        .fromTo(
          imageRef.current,
          { opacity: 0, x: 50 },
          { opacity: 1, x: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          imageContentRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 }
        );
    });

    return () => ctx.revert(); // cleanup
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/form/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Validation error");
        return;
      }

      alert("Form submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        age: "",
        goal: "",
        message: "",
      });
    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-black py-12 px-4 text-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
        
        {/* FORM */}
        <div ref={formRef} className="bg-gray-800 p-8 rounded-xl opacity-100">
          <h2 ref={titleRef} className="text-3xl font-bold mb-6">
            Contact Us
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full p-3 bg-gray-700 rounded"
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-3 bg-gray-700 rounded"
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="w-full p-3 bg-gray-700 rounded"
            />

            <input
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Age"
              type="number"
              className="w-full p-3 bg-gray-700 rounded"
            />

            <select
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              className="w-full p-3 bg-gray-700 rounded"
            >
              <option value="">Select Goal</option>
              <option value="weight-loss">Weight Loss</option>
              <option value="muscle-gain">Muscle Gain</option>
              <option value="fitness">General Fitness</option>
            </select>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              className="w-full p-3 bg-gray-700 rounded"
            />

            <button
              type="submit"
              className="w-full bg-yellow-500 text-black p-3 font-bold rounded"
            >
              Submit
            </button>
          </form>
        </div>

        {/* IMAGE */}
        <div ref={imageRef} className="text-center opacity-100">
          <img src={gymImage} alt="gym" className="rounded-xl" />
          <div ref={imageContentRef} className="mt-4">
            <h3 className="text-2xl font-bold">Transform Your Body</h3>
            <p className="text-gray-400">
              Join thousands of fitness lovers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form;