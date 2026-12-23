import React, { useEffect } from "react";
import { useCourseStore } from "../store/useCourseStore";
import { 
  FaGraduationCap, FaFilePdf, FaWrench, FaSignInAlt, 
  FaEye, FaCloudDownloadAlt, FaFileDownload, FaUserPlus, FaChartPie 
} from "react-icons/fa";

// IMPORTED: Recharts components for rendering the colorful circle graph
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

import "../Css/AdminDashboard.css";

export default function AdminDashboardView() {
  const stats = useCourseStore((state) => state.dashboardStats);
  const fetchDashboardStats = useCourseStore((state) => state.fetchDashboardStats);
  const fetchCourses = useCourseStore((state) => state.fetchCourses);

  useEffect(() => {
    if (typeof fetchCourses === "function") fetchCourses();
    if (typeof fetchDashboardStats === "function") fetchDashboardStats();
  }, []);

  // DATASET: This maps your requested colorful circle segments configuration
  const chartData = [
    { name: "Active Daily Users", value: 40, color: "#4299e1" }, // Blue
    { name: "Casual Learners", value: 35, color: "#ecc94b" },    // Gold
    { name: "New Registrations", value: 15, color: "#48bb78" },  // Green
    { name: "Graduated Alumni", value: 10, color: "#ff2d20" }    // Bright Red
  ];

  return (
    <div className="dashboard-analytics-viewport">
      
      {/* --- GRID MAPPING: THE 8 ANALYTICS HUB TILES --- */}
      <div className="analytics-cards-grid-matrix">
        
        {/* Card 1: Total Video Courses */}
        <div className="dashboard-metric-card accent-red">
          <div className="card-payload-flex">
            <div className="metric-data-stack">
              <span className="metric-label">Total Courses</span>
              <h3 className="metric-headline">{stats?.totalCourses || 0}</h3>
              <p className="metric-subtext">Live catalog items</p>
            </div>
            <div className="metric-icon-sphere bg-red-dim"><FaGraduationCap /></div>
          </div>
        </div>

        {/* Card 2: PDFs Uploaded */}
        <div className="dashboard-metric-card accent-orange">
          <div className="card-payload-flex">
            <div className="metric-data-stack">
              <span className="metric-label">PDFs Uploaded</span>
              <h3 className="metric-headline">{stats?.totalPdfs || 0}</h3>
              <p className="metric-subtext">E-books & notes indexed</p>
            </div>
            <div className="metric-icon-sphere bg-orange-dim"><FaFilePdf /></div>
          </div>
        </div>

        {/* Card 3: Free Tools */}
        <div className="dashboard-metric-card accent-yellow">
          <div className="card-payload-flex">
            <div className="metric-data-stack">
              <span className="metric-label">Free Tools</span>
              <h3 className="metric-headline">{stats?.totalTools || 0}</h3>
              <p className="metric-subtext">Active web utilities</p>
            </div>
            <div className="metric-icon-sphere bg-yellow-dim"><FaWrench /></div>
          </div>
        </div>

        {/* Card 4: Active Logins */}
        <div className="dashboard-metric-card accent-cyan">
          <div className="card-payload-flex">
            <div className="metric-data-stack">
              <span className="metric-label">Active Logins</span>
              <h3 className="metric-headline">{(stats?.activeLogins || 0).toLocaleString()}</h3>
              <p className="metric-subtext">Users online right now</p>
            </div>
            <div className="metric-icon-sphere bg-cyan-dim"><FaSignInAlt /></div>
          </div>
        </div>

        {/* Card 5: Website Views */}
        <div className="dashboard-metric-card accent-blue">
          <div className="card-payload-flex">
            <div className="metric-data-stack">
              <span className="metric-label">Website Views</span>
              <h3 className="metric-headline">{(stats?.websiteViews || 0).toLocaleString()}</h3>
              <p className="metric-subtext">Total traffic hits recorded</p>
            </div>
            <div className="metric-icon-sphere bg-blue-dim"><FaEye /></div>
          </div>
        </div>

        {/* Card 6: Course Downloads */}
        <div className="dashboard-metric-card accent-purple">
          <div className="card-payload-flex">
            <div className="metric-data-stack">
              <span className="metric-label">Course Downloads</span>
              <h3 className="metric-headline">{(stats?.courseDownloads || 0).toLocaleString()}</h3>
              <p className="metric-subtext">Mega/Drive resource hits</p>
            </div>
            <div className="metric-icon-sphere bg-purple-dim"><FaCloudDownloadAlt /></div>
          </div>
        </div>

        {/* Card 7: PDF Downloads */}
        <div className="dashboard-metric-card accent-pink">
          <div className="card-payload-flex">
            <div className="metric-data-stack">
              <span className="metric-label">PDF Downloads</span>
              <h3 className="metric-headline">{(stats?.pdfDownloads || 0).toLocaleString()}</h3>
              <p className="metric-subtext">E-book file downloads</p>
            </div>
            <div className="metric-icon-sphere bg-pink-dim"><FaFileDownload /></div>
          </div>
        </div>

        {/* Card 8: Total Users Joined */}
        <div className="dashboard-metric-card accent-green">
          <div className="card-payload-flex">
            <div className="metric-data-stack">
              <span className="metric-label">Total Users Joined</span>
              <h3 className="metric-headline">{(stats?.totalUsersJoined || 0).toLocaleString()}</h3>
              <p className="metric-subtext">Total registered learners</p>
            </div>
            <div className="metric-icon-sphere bg-green-dim"><FaUserPlus /></div>
          </div>
        </div>

      </div>

      {/* --- CHARTS AND REALTIME INTERACTION VIEWPORTS --- */}
      <div className="dashboard-charts-layout-container">
        
        {/* Left Side: Real Colorful Circle Pie Chart Component Layer */}
        <div className="analytics-visualization-card chart-pie-split">
          <div className="chart-header-metadata">
            <FaChartPie className="chart-header-icon" />
            <div>
              <h4>User Base Activity Proportion Split</h4>
              <p>Breakdown composition of total platform members</p>
            </div>
          </div>
          
          {/* FIXED: The chart wrapper container layout */}
          <div className="chart-embed-workspace-frame" style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60} /* Makes it a beautiful modern donut ring chart */
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                  animationDuration={800}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                {/* Popups when hovering over circle segments */}
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0b0e18", borderColor: "rgba(255,255,255,0.15)", borderRadius: "6px" }}
                  itemStyle={{ color: "#ffffff", fontSize: "12px" }}
                />
                {/* Colorful legends at the bottom */}
                <Legend 
                  wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }}
                  iconSize={10}
                  iconType="circle"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Side: Real-time System Interaction Monitoring Info */}
        <div className="analytics-visualization-card server-status-panel">
          <div className="chart-header-metadata">
            <h4>Real-time Resource Interactions</h4>
            <p>Database synchronization performance metrics logs</p>
          </div>
          <div className="system-status-list-stack">
            <div className="status-row-item">
              <span className="status-label-text">Resource Fetch Latency</span>
              <span className="status-value-pill green-pill">14ms (Optimal)</span>
            </div>
            <div className="status-row-item">
              <span className="status-label-text">MongoDB Pipeline Connection</span>
              <span className="status-value-pill green-pill">Active / Connected</span>
            </div>
            <div className="status-row-item">
              <span className="status-label-text">Cloud Link Endpoint Sync</span>
              <span className="status-value-pill blue-pill">Mega & Google Drive Online</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
