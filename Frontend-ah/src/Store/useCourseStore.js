import { create } from "zustand";

export const useCourseStore = create((set, get) => ({
  // --- CORE SYSTEM DATA ARRAYS ---
  courses: [],
  pdfs: [],
  isLoading: false,
  apiError: null,

  // --- NEW: CENTRALIZED DASHBOARD ANALYTICS OBJECT ---
  dashboardStats: {
    totalCourses: 0,
    totalPdfs: 0,
    totalTools: 14,
    activeLogins: 1245,
    websiteViews: 142050,
    courseDownloads: 38450,
    pdfDownloads: 19200,
    totalUsersJoined: 85042,
  },

  // --- NEW: FETCH METRICS FROM EXPRESS/NODE.JS ENDPOINT ---
  fetchDashboardStats: async () => {
    set({ isLoading: true });
    try {
      // When your backend server is live, this single endpoint loads everything safely
      const response = await fetch("http://localhost:5000/api/admin/stats");
      if (!response.ok) throw new Error("Failed to load backend stats.");
      const data = await response.json();
      set({ dashboardStats: data, isLoading: false });
    } catch (error) {
      // Development Fallback: Computes dynamic counters directly from active arrays
      const currentCourses = get().courses || [];
      const currentPdfs = get().pdfs || [];
      
      set((state) => ({
        dashboardStats: {
          ...state.dashboardStats, // Preserves the other hardcoded traffic variables cleanly
          totalCourses: currentCourses.length,
          totalPdfs: currentPdfs.length,
        },
        isLoading: false,
        apiError: error.message
      }));
    }
  },

  // --- PUBLIC AND ADMINISTRATIVE ACTIONS SHARED LOGIC ---
  fetchCourses: async () => {
    set({ isLoading: true, apiError: null });
    try {
      const response = await fetch("http://localhost:5000/api/contents");
      if (!response.ok) throw new Error("Failed to load records.");
      const data = await response.json();
      
      const safeData = Array.isArray(data) ? data : [];
      set({ 
        courses: safeData.filter(item => item && item.contentType === "course"),
        pdfs: safeData.filter(item => item && item.contentType === "pdf"),
        isLoading: false 
      });
    } catch (error) {
      const saved = localStorage.getItem("app_dynamic_contents");
      const fallback = saved ? JSON.parse(saved) : [];
      const safeFallback = Array.isArray(fallback) ? fallback : [];
      
      set({ 
        courses: safeFallback.filter(item => item && (item.contentType === "course" || !item.contentType)),
        pdfs: safeFallback.filter(item => item && item.contentType === "pdf"),
        isLoading: false, 
        apiError: error.message 
      });
    }
  },

  uploadCourse: async (newContentData) => {
    set({ isLoading: true, apiError: null });
    try {
      const response = await fetch("http://localhost:5000/api/contents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newContentData),
      });
      if (!response.ok) throw new Error("Could not save to database.");
      const savedItem = await response.json();
      
      set((state) => ({
        courses: savedItem.contentType === "course" ? [savedItem, ...state.courses] : state.courses,
        pdfs: savedItem.contentType === "pdf" ? [savedItem, ...state.pdfs] : state.pdfs,
        isLoading: false
      }));
    } catch (error) {
      const currentCourses = get().courses || [];
      const currentPdfs = get().pdfs || [];
      const mockedMongoDocument = {
        _id: Date.now().toString(),
        ...newContentData
      };
      
      try {
        const saved = localStorage.getItem("app_dynamic_contents");
        const totalList = saved ? JSON.parse(saved) : [];
        const safeTotalList = Array.isArray(totalList) ? totalList : [];
        localStorage.setItem("app_dynamic_contents", JSON.stringify([mockedMongoDocument, ...safeTotalList]));
      } catch (e) {
        console.error("Local storage error:", e);
      }

      if (newContentData.contentType === "course") {
        set({ courses: [mockedMongoDocument, ...currentCourses], isLoading: false });
      } else {
        set({ pdfs: [mockedMongoDocument, ...currentPdfs], isLoading: false });
      }
    }
  },

  deleteCourse: async (id) => {
    try {
      await fetch(`http://localhost:5000/api/contents/${id}`, { method: "DELETE" });
      set((state) => ({
        courses: (state.courses || []).filter((c) => c._id !== id && c.id !== id),
        pdfs: (state.pdfs || []).filter((p) => p._id !== id && p.id !== id)
      }));
    } catch (error) {
      set((state) => {
        const nextCourses = (state.courses || []).filter((c) => c._id !== id && c.id !== id);
        const nextPdfs = (state.pdfs || []).filter((p) => p._id !== id && p.id !== id);
        localStorage.setItem("app_dynamic_contents", JSON.stringify([...nextCourses, ...nextPdfs]));
        return { courses: nextCourses, pdfs: nextPdfs };
      });
    }
  }
}));
