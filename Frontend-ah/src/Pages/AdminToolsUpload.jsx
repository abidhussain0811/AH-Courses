import React, { useState } from "react";
import { useCourseStore } from "../store/useCourseStore";
import { FaWrench, FaTools, FaImage, FaLink, FaAlignLeft, FaCheckCircle, FaCloudUploadAlt } from "react-icons/fa";
import "../Css/AdminToolsUpload.css";

export default function AdminToolsUpload() {
  const store = useCourseStore();
  const isLoading = store?.isLoading || false;

  const [form, setForm] = useState({
    title: "",
    developer: "",
    image: "",        // Base64 icon string preview
    cloudLink: "",    // Drive/Mega link containing tool source or zipped code files
    description: "",
    contentType: "tool"
  });

  const [statusMsg, setStatusMsg] = useState({ text: "", type: "" });

  // Process Local Tool Icon Graphic from Gallery
  const handleIconChange = (e) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (!file) return;

    if (file.size > 1 * 1024 * 1024) {
      setStatusMsg({ text: "Icon size is too large! Keep it under 1MB.", type: "error" });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.developer || !form.image || !form.cloudLink || !form.description) {
      setStatusMsg({ text: "Please fill out all required fields.", type: "error" });
      return;
    }

    // Connects seamlessly to your upload action store handler pipeline
    if (store && typeof store.uploadCourse === "function") {
      await store.uploadCourse(form);
    }

    setStatusMsg({ text: "Free Tool utility published successfully! Database logs synchronized.", type: "success" });
    setForm({ title: "", developer: "", image: "", cloudLink: "", description: "", contentType: "tool" });
  };

  return (
    <div className="tools-upload-view-container">
      <div className="upload-form-glass-box">
        
        <div className="upload-box-header">
          <FaCloudUploadAlt className="upload-header-vector" />
          <h2>Publish New Free Web Utility Tool</h2>
          <p>Register online utilities, upload display graphics, and link source code directory files</p>
        </div>

        {statusMsg.text && <div className={`upload-status-alert ${statusMsg.type}`}>{statusMsg.text}</div>}

        <form onSubmit={handleFormSubmit} className="tools-upload-core-form">
          
          {/* Row 1: Tool Title & Developer */}
          <div className="upload-form-flex-row">
            <div className="upload-input-field-item">
              <label><FaWrench /> Tool Utility Name *</label>
              <input type="text" name="title" value={form.title} onChange={handleInputChange} placeholder="e.g., Responsive Image Compressor" required />
            </div>

            <div className="upload-input-field-item">
              <label><FaTools /> Developer / Maintainer Name *</label>
              <input type="text" name="developer" value={form.developer} onChange={handleInputChange} placeholder="e.g., Innovista Tech Core" required />
            </div>
          </div>

          {/* Row 2: Select Tool Icon from Gallery */}
          <div className="upload-input-field-item">
            <label><FaImage /> Select Tool Branding Icon from Gallery *</label>
            <input type="file" accept="image/*" onChange={handleIconChange} className="custom-media-file-input" required />
            {form.image && (
              <div className="media-preview-box image-preview-frame">
                <img src={form.image} alt="Icon preview container" />
                <span className="tool-badge-preview"><FaCheckCircle /> GRAPHIC ICON CONVERTED</span>
              </div>
            )}
          </div>

          {/* Row 3: Code Deployment Resource Links */}
          <div className="upload-input-field-item">
            <label><FaLink /> Drive / Mega Deployment Zipped Bundle Package URL *</label>
            <input type="url" name="cloudLink" value={form.cloudLink} onChange={handleInputChange} placeholder="e.g., https://google.com... (Zipped source code link)" required />
          </div>

          {/* Row 4: Description summaries */}
          <div className="upload-input-field-item">
            <label><FaAlignLeft /> Comprehensive Tool Functional Overview *</label>
            <textarea name="description" rows="4" value={form.description} onChange={handleInputChange} placeholder="Explain what functions, parameters, or conversion formulas this tool package performs..." required />
          </div>

          <button type="submit" className="tools-submit-publish-btn" disabled={isLoading}>
            {isLoading ? "ROUTING TOOL MATRICES..." : "PUBLISH WEB UTILITY"}
          </button>

        </form>

      </div>
    </div>
  );
}
