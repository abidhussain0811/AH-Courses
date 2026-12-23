import React, { useEffect, useState } from "react";
import { useCourseStore } from "../store/useCourseStore";
import { FaUserTie, FaFilePdf, FaSearch } from "react-icons/fa";
import "../Css/PdfPage.css";

export default function PdfPage() {
  const { pdfs, fetchCourses, isLoading } = useCourseStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const filteredPdfs = pdfs.filter((pdf) =>
    pdf.title?.toLowerCase().includes(query.toLowerCase()) ||
    pdf.description?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pdf-page-viewport">
      <section className="pdf-hero-banner">
        <div className="pdf-hero-content">
          <h1 className="pdf-main-title">E-Books & Learning PDFs</h1>
        </div>
      </section>

      <section className="pdf-search-ribbon-bar">
        <div className="pdf-search-bar-inner">
          <input type="text" placeholder="Search available PDF books..." value={query} onChange={(e) => setQuery(e.target.value)} className="pdf-input-element-field" />
          <FaSearch className="pdf-search-magnifier" />
        </div>
      </section>

      <section className="pdf-cards-workspace-section">
        <div className="pdf-workspace-wrapper">
          {isLoading ? (
            <div className="pdf-loading-fallback">Syncing PDF references...</div>
          ) : filteredPdfs.length === 0 ? (
            <div className="pdf-empty-fallback">No downloadable PDFs found matching your criteria.</div>
          ) : (
            <div className="pdf-responsive-cards-grid">
              {filteredPdfs.map((pdf) => (
                <div key={pdf._id || pdf.id} className="pdf-interactive-card-node">
                  <div className="pdf-card-banner-frame">
                    <img src={pdf.image} alt={pdf.title} className="pdf-cover-img" />
                    <span className="pdf-type-badge-indicator"><FaFilePdf /> E-BOOK</span>
                  </div>
                  <div className="pdf-card-details-body">
                    <div className="pdf-author-row"><FaUserTie /> <span>{pdf.author || "Verified Author"}</span></div>
                    <h3 className="pdf-title-text-heading">{pdf.title}</h3>
                    <p className="pdf-summary-desc-paragraph">{pdf.description}</p>
                    <a href={pdf.cloudLink} target="_blank" rel="noreferrer" className="pdf-download-btn-anchor-wrap">
                      <button className="pdf-primary-download-action-btn">DOWNLOAD NOW (DRIVE/MEGA)</button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
