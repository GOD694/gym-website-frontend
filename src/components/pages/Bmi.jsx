import React, { useState } from "react";

const Bmi = () => {
  const [form, setForm] = useState({
    weight: "",
    height: "",
  });

  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const calculateBMI = (e) => {
    e.preventDefault();

    const weight = parseFloat(form.weight);
    const height = parseFloat(form.height) / 100; // cm to meter

    if (!weight || !height) return;

    const result = weight / (height * height);
    setBmi(result.toFixed(2));

    if (result < 18.5) setCategory("Underweight");
    else if (result >= 18.5 && result < 24.9) setCategory("Normal");
    else if (result >= 25 && result < 29.9) setCategory("Overweight");
    else setCategory("Obese");
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-2xl">
        <div className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl shadow-black/40 p-6 sm:p-10">

          <h1 className="text-3xl font-extrabold text-center">
            BMI Calculator
          </h1>

          <p className="text-center text-zinc-300 mt-2">
            Enter your details to calculate BMI
          </p>

          <form className="space-y-5 mt-8" onSubmit={calculateBMI}>
            
            {/* Weight */}
            <div>
              <label className="block text-sm text-zinc-200 mb-1">
                Weight (kg)
              </label>
              <input
                type="number"
                name="weight"
                value={form.weight}
                onChange={handleChange}
                placeholder="Enter weight"
                className="w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-white outline-none focus:border-red-400"
              />
            </div>

            {/* Height */}
            <div>
              <label className="block text-sm text-zinc-200 mb-1">
                Height (cm)
              </label>
              <input
                type="number"
                name="height"
                value={form.height}
                onChange={handleChange}
                placeholder="Enter height"
                className="w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-white outline-none focus:border-red-400"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-red-700 px-4 py-3 text-sm font-bold uppercase tracking-wide hover:bg-red-600"
            >
              Calculate BMI
            </button>
          </form>

          {/* Result */}
          {bmi && (
            <div className="mt-6 text-center">
              <p className="text-xl font-bold">Your BMI: {bmi}</p>
              <p className="text-zinc-300 mt-1">
                Category:{" "}
                <span className="text-red-400 font-semibold">
                  {category}
                </span>
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default Bmi;