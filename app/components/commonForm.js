"use client";
import { useState } from "react";

export default function CommonForm({ formFields }) {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 border rounded bg-white shadow"
    >
      {formFields.map((field, index) => {
        if (field.type === "text") {
          return (
            <div key={index} className="mb-4">
              <label className="block font-bold mb-1">{field.label}</label>
              <input
                type="text"
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name] || ""}
                onChange={handleChange}
                className="border p-2 w-full rounded"
              />
            </div>
          );
        }

        if (field.type === "select") {
          return (
            <div key={index} className="mb-4">
              <label className="block font-bold mb-1">{field.label}</label>
              <select
                name={field.name}
                value={formData[field.name] || ""}
                onChange={handleChange}
                className="border p-2 w-full rounded"
              >
                <option value="">Select an option</option>
                {field.options.map((opt, i) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        if (field.type === "button") {
          return (
            <button
              key={index}
              type="submit"
              className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700"
            >
              {field.label}
            </button>
          );
        }
      })}
    </form>
  );
}
