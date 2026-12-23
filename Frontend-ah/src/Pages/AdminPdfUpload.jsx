import React, { useState } from "react";
import { useCourseStore } from "../store/useCourseStore";
import { FaBook, FaUserTie, FaImage, FaLink, FaAlignLeft, FaFilePdf, FaCloudUploadAlt } from "react-icons/fa";
import "../Css/AdminPdfUpload.css";

export default function AdminPdfUpload() {
  const store = useCourseStore();
  const isLoading = store?.isLoading || false;

  const [form, setForm] = useState({
    title: "",
    author: "",
    image: "", // Holds base64 string for the E-book Cover Preview
    cloudLink: "",
    description: "",
    contentType: "pdf" // Explicitly routes items to the PDF Page
  });

  const [statusMsg, setStatusMsg] = useState({ text: "", type: "" });

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Process Local Cover Image from Gallery (Base64 conversion)
  const handleImageChange = (e) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setStatusMsg({ text: "Book cover size is too large! Keep it under 2MB.", type: "error" });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.author || !form.image || !form.cloudLink || !form.description) {
      setStatusMsg({ text: "Please fill out all required fields.", type: "error" });
      return;
    }

    if (store && typeof store.uploadCourse === "function") {
      await store.uploadCourse(form);
      setStatusMsg({ text: "E-Book published successfully! Routed directly to the public PDF page.", type: "success" });
      setForm({ title: "", author: "", image: "", cloudLink: "", description: "", contentType: "pdf" });
    }
  };

  return (
    <div className="pdf-upload-view-container">
      <div className="upload-form-glass-box">
        
        <div className="upload-box-header">
          <FaCloudUploadAlt className="upload-header-vector" />
          <h2>Publish New E-Book / Notes PDF</h2>
          <p>Configure study material lists, upload cover layout art, and map Drive download paths</p>
        </div>

        {statusMsg.text && <div className={`upload-status-alert ${statusMsg.type}`}>{statusMsg.text}</div>}

        <form onSubmit={handleFormSubmit} className="pdf-upload-core-form">
          
          {/* Row 1: Book Title & Author */}
          <div className="upload-form-flex-row">
            <div className="upload-input-field-item">
              <label><FaBook /> E-Book / Document Title *</label>
              <input 
                type="text" 
                name="title" 
                value={form.title} 
                onChange={handleInputChange} 
                placeholder="e.g., Complete Mastering SEO Notes" 
                required 
              />
            </div>

            <div className="upload-input-field-item">
              <label><FaUserTie /> Author / Publisher Name *</label>
              <input 
                type="text" 
                name="author" 
                value={form.author} 
                onChange={handleInputChange} 
                placeholder="e.g., Sir Hisham Sarwar" 
                required 
              />
            </div>
          </div>

          {/* Row 2: Book Cover (Gallery Selection) */}
          <div className="upload-input-field-item">
            <label><FaImage /> Select Book Cover Image from Gallery *</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              className="custom-media-file-input" 
              required
            />
            {form.image && (
              <div className="media-preview-box image-preview-frame">
                <img src={form.image} alt="Book cover preview" />
                <span className="pdf-badge-preview"><FaFilePdf /> PDF COVER READY</span>
              </div>
            )}
          </div>

          {/* Row 3: Secure Cloud Document Links */}
          <div className="upload-input-field-item">
            <label><FaLink /> Drive / Mega Document Access Download URL *</label>
            <input 
              type="url" 
              name="cloudLink" 
              value={form.cloudLink} 
              onChange={handleInputChange} 
              placeholder="e.g., https://google.com..." 
              required 
            />
          </div>

          {/* Row 4: Short Description summary */}
          <div className="upload-input-field-item">
            <label><FaAlignLeft /> Short Book Summary / Notes Overview *</label>
            <textarea 
              name="description" 
              rows="4" 
              value={form.description} 
              onChange={handleInputChange} 
              placeholder="Briefly explain what learning content materials are packaged inside this file download..." 
              required 
            />
          </div>

          <button type="submit" className="pdf-submit-publish-btn" disabled={isLoading}>
            {isLoading ? "ROUTING FILE INDEXES..." : "PUBLISH PDF MATERIAL"}
          </button>

        </form>

      </div>
    </div>
  );
}
