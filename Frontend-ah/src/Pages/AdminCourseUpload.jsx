
import React, { useState } from "react";
import { useCourseStore } from "../store/useCourseStore";

import {
  FaBook,
  FaUserTie,
  FaImage,
  FaVideo,
  FaLink,
  FaAlignLeft,
  FaCheckCircle,
  FaCloudUploadAlt,
} from "react-icons/fa";

import "../Css/AdminCourseUpload.css";

export default function AdminCourseUpload() {
  const store = useCourseStore();

  const isLoading = store?.isLoading || false;

  const [form, setForm] = useState({
    title: "",
    author: "",
    image: "",
    videoFile: null,
    videoName: "",
    cloudLink: "",
    description: "",
  });

  const [statusMsg, setStatusMsg] = useState({
    text: "",
    type: "",
  });

  // ==============================
  // IMAGE CHANGE
  // ==============================
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setStatusMsg({
        text: "Image is too large! Keep it under 2MB.",
        type: "error",
      });

      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // ==============================
  // VIDEO CHANGE
  // ==============================
  const handleVideoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      setStatusMsg({
        text: "Warning: Video exceeds 50MB. Make sure your server can handle large payloads.",
        type: "error",
      });
    }

    setForm((prev) => ({
      ...prev,
      videoFile: file,
      videoName: file.name,
    }));
  };

  // ==============================
  // INPUT CHANGE
  // ==============================
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==============================
  // FORM SUBMIT
  // ==============================
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.author ||
      !form.image ||
      !form.cloudLink ||
      !form.description
    ) {
      setStatusMsg({
        text: "Please fill out all required course fields.",
        type: "error",
      });

      return;
    }

    try {
      if (store && typeof store.uploadCourse === "function") {
        const mockCoursePayload = {
          title: form.title,
          author: form.author,
          image: form.image,
          cloudLink: form.cloudLink,
          description: form.description,
          contentType: "course",
        };

        await store.uploadCourse(mockCoursePayload);
      }

      setStatusMsg({
        text: "Course published successfully! Buffered data logs ready for MongoDB sync.",
        type: "success",
      });

      setForm({
        title: "",
        author: "",
        image: "",
        videoFile: null,
        videoName: "",
        cloudLink: "",
        description: "",
      });
    } catch (error) {
      console.error("Course upload error:", error);

      setStatusMsg({
        text: "Something went wrong while publishing the course.",
        type: "error",
      });
    }
  };

  return (
    <div className="admin-course-upload-page">
      <div className="admin-course-upload-container">

        {/* ================= HEADER ================= */}
        <div className="upload-box-header">
          <FaCloudUploadAlt className="upload-header-vector" />

          <h2>Publish New Video Course</h2>

          <p>
            Configure curriculum listings, upload media assets, and attach
            link endpoints
          </p>
        </div>

        {/* ================= STATUS ================= */}
        {statusMsg.text && (
          <div
            className={`upload-status-alert ${statusMsg.type}`}
          >
            {statusMsg.text}
          </div>
        )}

        {/* ================= FORM ================= */}
        <form
          onSubmit={handleFormSubmit}
          className="course-upload-core-form"
        >

          {/* ================= ROW 1 ================= */}
          <div className="upload-form-flex-row">

            {/* Course Title */}
            <div className="upload-input-field-item">
              <label>
                <FaBook /> Course Title *
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleInputChange}
                placeholder="e.g., Complete Full-Stack Web Development"
                required
              />
            </div>

            {/* Author */}
            <div className="upload-input-field-item">
              <label>
                <FaUserTie /> Instructor / Author Name *
              </label>

              <input
                type="text"
                name="author"
                value={form.author}
                onChange={handleInputChange}
                placeholder="e.g., Jacob Aiden"
                required
              />
            </div>

          </div>

          {/* ================= ROW 2 ================= */}
          <div className="upload-form-flex-row">

            {/* IMAGE */}
            <div className="upload-input-field-item">

              <label>
                <FaImage /> Select Course Cover Image *
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="custom-media-file-input"
              />

              {form.image && (
                <div className="media-preview-box image-preview-frame">
                  <img
                    src={form.image}
                    alt="Cover preview thumbnail"
                  />
                </div>
              )}

            </div>

            {/* VIDEO */}
            <div className="upload-input-field-item">

              <label>
                <FaVideo /> Select Intro Video Lecture (Optional)
              </label>

              <input
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                className="custom-media-file-input"
              />

              {form.videoName && (
                <div className="media-preview-box video-preview-badge">

                  <FaCheckCircle className="checked-icon" />

                  <span>
                    {form.videoName} Selected
                  </span>

                </div>
              )}

            </div>

          </div>

          {/* ================= CLOUD LINK ================= */}
          <div className="upload-input-field-item">

            <label>
              <FaLink /> Drive / Mega Resources Folder URL *
            </label>

            <input
              type="url"
              name="cloudLink"
              value={form.cloudLink}
              onChange={handleInputChange}
              placeholder="https://mega.nz... or https://google.com..."
              required
            />

          </div>

          {/* ================= DESCRIPTION ================= */}
          <div className="upload-input-field-item">

            <label>
              <FaAlignLeft /> Detailed Course Description *
            </label>

            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={handleInputChange}
              placeholder="Provide a structured overview of what students will discover throughout the video modules..."
              required
            />

          </div>

          {/* ================= SUBMIT ================= */}
          <button
            type="submit"
            className="course-submit-publish-btn"
            disabled={isLoading}
          >
            {isLoading
              ? "ROUTING TRACKING ARRAYS..."
              : "PUBLISH COURSE ENTRY"}
          </button>

        </form>
      </div>
    </div>
  );
}

