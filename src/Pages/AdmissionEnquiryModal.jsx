import React, { useState } from "react";

const AdmissionEnquiryModal = () => {
  // 1️⃣ Form state
  const [formData, setFormData] = useState({
    academicYear: "2026–2027",
    studentName: "",
    parentName: "",
    mobile: "",
    email: "",
    school: "",
    board: "",
    studentClass: ""
  });

  // 2️⃣ Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 3️⃣ THIS is where fetch() goes
  const handleSubmit = async (e) => {
    e.preventDefault(); // ⛔ stop page reload

    try {
      const response = await fetch(
        "http://localhost:5000/api/admission-enquiry",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("Enquiry submitted successfully!");
      } else {
        alert("Failed to submit enquiry");
      }

    } catch (error) {
      console.error(error);
      alert("Server error. Please try again.");
    }
  };

  return (
    <div
      className="modal fade"
      id="admissionModal"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            <div className="modal-body">

              <input
                type="text"
                name="studentName"
                className="form-control mb-3"
                placeholder="Student Name"
                value={formData.studentName}
                onChange={handleChange}
              />

              <input
                type="text"
                name="parentName"
                className="form-control mb-3"
                placeholder="Parent Name"
                value={formData.parentName}
                onChange={handleChange}
              />

              <input
                type="tel"
                name="mobile"
                className="form-control mb-3"
                placeholder="Mobile"
                value={formData.mobile}
                onChange={handleChange}
              />

              <input
                type="email"
                name="email"
                className="form-control mb-3"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />

              <select
                name="studentClass"
                className="form-select mb-3"
                value={formData.studentClass}
                onChange={handleChange}
              >
                <option value="">Select Class</option>
                <option>Nursery</option>
                <option>KG</option>
                <option>Grade 1</option>
              </select>

              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Submit
              </button>

            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default AdmissionEnquiryModal;
