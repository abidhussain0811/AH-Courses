import {
  useState,
  useEffect,
} from "react";

import {
  useNavigate,
  NavLink,
} from "react-router-dom";

import {
  useAuthStore,
} from "../store/useAuthStore";

import {
  FaSearch,
  FaSignOutAlt,
  FaSlidersH,
} from "react-icons/fa";

import "../Css/UserNavbar.css";

export default function UserNavbar() {
  const navigate =
    useNavigate();

  // =====================================================
  // ZUSTAND AUTH STATE
  // =====================================================

  const isAuthenticated =
    useAuthStore(
      (state) =>
        state.isAuthenticated
    );

  const user =
    useAuthStore(
      (state) => state.user
    );

  const logoutUser =
    useAuthStore(
      (state) =>
        state.logoutUser
    );

  // =====================================================
  // LOCAL STATE
  // =====================================================

  const [
    menuOpen,
    setMenuOpen,
  ] = useState(false);

  const [
    isScrolled,
    setIsScrolled,
  ] = useState(false);

  const [
    dropdownOpen,
    setDropdownOpen,
  ] = useState(false);

  const [
    searchQuery,
    setSearchQuery,
  ] = useState("");

  // =====================================================
  // DEBUG USER STATE
  // =====================================================

  useEffect(() => {
    console.log(
      "Navbar Authentication:",
      isAuthenticated
    );

    console.log(
      "Navbar User:",
      user
    );
  }, [
    isAuthenticated,
    user,
  ]);

  // =====================================================
  // SCROLL
  // =====================================================

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.scrollY > 50
      ) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  // =====================================================
  // SEARCH
  // =====================================================

  const handleSearchSubmit = (
    e
  ) => {
    e.preventDefault();

    if (
      searchQuery.trim()
    ) {
      navigate(
        `/courses?search=${encodeURIComponent(
          searchQuery
        )}`
      );

      setSearchQuery("");
    }
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogoutAction =
    () => {
      logoutUser();

      setDropdownOpen(
        false
      );

      navigate("/login");
    };

  // =====================================================
  // PROFILE INITIAL
  // =====================================================

  const getProfileInitial =
    (fullName) => {
      if (!fullName) {
        return "U";
      }

      return fullName
        .charAt(0)
        .toUpperCase();
    };

  // =====================================================
  // GET PROFILE IMAGE
  // =====================================================

  const profileImage =
    user?.image ||
    user?.picture ||
    "";

  // =====================================================
  // GET USER FIRST NAME
  // =====================================================

  const firstName =
    user?.name
      ? user.name
          .split(" ")[0]
          .toUpperCase()
      : "LEARNER";

  // =====================================================
  // UI
  // =====================================================

  return (
    <header
      className={`header ${
        isScrolled
          ? "scrolled"
          : ""
      }`}
    >

      {/* =================================================
          TOP BAR
      ================================================= */}

      {!isScrolled && (
        <div className="top-bar">

          <div className="container top-content">

            <p>
              NEED HELP?
            </p>

            <div className="top-nav-auth-links">

              {/* =================================================
                  AUTHENTICATED USER
              ================================================= */}

              {isAuthenticated &&
              user ? (

                <div
                  className="navbar-user-profile-envelope"
                  style={{
                    position:
                      "relative",
                    display:
                      "inline-block",
                  }}
                >

                  {/* Profile Trigger */}
                  <div
                    className="profile-trigger-pill-flex"
                    onClick={() =>
                      setDropdownOpen(
                        !dropdownOpen
                      )
                    }
                    style={{
                      display:
                        "flex",
                      alignItems:
                        "center",
                      gap: "10px",
                      cursor:
                        "pointer",
                    }}
                  >

                    {/* Name */}
                    <span
                      className="student-header-display-name"
                      style={{
                        color:
                          "#ff2d20",
                        fontSize:
                          "12px",
                        fontWeight:
                          "bold",
                        letterSpacing:
                          "0.5px",
                      }}
                    >
                      HELLO,{" "}
                      {firstName}
                    </span>

                    {/* Avatar */}
                    <div
                      className="student-avatar-frame-sphere"
                      style={{
                        width:
                          "32px",
                        height:
                          "32px",
                        borderRadius:
                          "50%",
                        overflow:
                          "hidden",
                        border:
                          "1px solid #ff2d20",
                        display:
                          "inline-flex",
                        alignItems:
                          "center",
                        justifyContent:
                          "center",
                        background:
                          "#ff2d20",
                        color:
                          "#fff",
                        fontWeight:
                          "bold",
                        fontSize:
                          "12px",
                      }}
                    >

                      {profileImage ? (

                        <img
                          src={
                            profileImage
                          }
                          alt={
                            user?.name ||
                            "User"
                          }
                          referrerPolicy="no-referrer"
                          onError={(
                            e
                          ) => {
                            e.currentTarget.style.display =
                              "none";
                          }}
                          style={{
                            width:
                              "100%",
                            height:
                              "100%",
                            objectFit:
                              "cover",
                          }}
                        />

                      ) : (

                        <div
                          style={{
                            width:
                              "100%",
                            height:
                              "100%",
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "center",
                          }}
                        >
                          {getProfileInitial(
                            user?.name
                          )}
                        </div>

                      )}

                    </div>

                  </div>

                  {/* =================================================
                      DROPDOWN
                  ================================================= */}

                  {dropdownOpen && (

                    <div
                      className="profile-floating-dropdown-card"
                      style={{
                        position:
                          "absolute",
                        top:
                          "35px",
                        right: 0,
                        width:
                          "220px",
                        background:
                          "#0b0e18",
                        border:
                          "1px solid rgba(255,255,255,0.12)",
                        borderRadius:
                          "8px",
                        padding:
                          "14px",
                        boxShadow:
                          "0 15px 35px rgba(0,0,0,0.6)",
                        display:
                          "flex",
                        flexDirection:
                          "column",
                        zIndex:
                          3000,
                        textAlign:
                          "left",
                      }}
                    >

                      {/* User Information */}
                      <div
                        className="dropdown-user-meta-summary"
                        style={{
                          marginBottom:
                            "6px",
                        }}
                      >

                        <h5
                          style={{
                            color:
                              "white",
                            margin:
                              "0 0 2px 0",
                            fontSize:
                              "13px",
                            fontWeight:
                              "bold",
                          }}
                        >
                          {user?.name ||
                            "User"}
                        </h5>

                        <p
                          style={{
                            color:
                              "#718096",
                            margin: 0,
                            fontSize:
                              "11px",
                            wordBreak:
                              "break-all",
                          }}
                        >
                          {user?.email ||
                            ""}
                        </p>

                      </div>

                      {/* Divider */}
                      <div
                        className="dropdown-divider-line"
                        style={{
                          height:
                            "1px",
                          background:
                            "rgba(255,255,255,0.08)",
                          margin:
                            "8px 0",
                        }}
                      />

                      {/* Admin */}
                      {user?.role ===
                        "admin" && (

                        <div
                          className="dropdown-node-item link-accent"
                          style={{
                            display:
                              "flex",
                            alignItems:
                              "center",
                            gap:
                              "10px",
                            padding:
                              "8px 0",
                            color:
                              "#a0aec0",
                            fontSize:
                              "12px",
                            cursor:
                              "pointer",
                            fontWeight:
                              "600",
                          }}
                          onClick={() => {
                            setDropdownOpen(
                              false
                            );

                            navigate(
                              "/admin/dashboard"
                            );
                          }}
                        >
                          <FaSlidersH
                            style={{
                              color:
                                "#ff2d20",
                            }}
                          />

                          <span>
                            Admin Console
                          </span>

                        </div>

                      )}

                      {/* Logout */}
                      <div
                        className="dropdown-node-item logout-accent"
                        style={{
                          display:
                            "flex",
                          alignItems:
                            "center",
                          gap:
                            "10px",
                          padding:
                            "8px 0",
                          color:
                            "#f56565",
                          fontSize:
                            "12px",
                          cursor:
                            "pointer",
                          fontWeight:
                            "600",
                        }}
                        onClick={
                          handleLogoutAction
                        }
                      >

                        <FaSignOutAlt />

                        <span>
                          Sign Out
                        </span>

                      </div>

                    </div>

                  )}

                </div>

              ) : (

                /* =================================================
                   NOT LOGGED IN
                ================================================= */

                <>
                  <span
                    className="auth-clickable-text"
                    onClick={() =>
                      navigate(
                        "/login"
                      )
                    }
                  >
                    LOGIN
                  </span>

                  <span className="auth-divider">
                    /
                  </span>

                  <span
                    className="auth-clickable-text"
                    onClick={() =>
                      navigate(
                        "/register"
                      )
                    }
                  >
                    REGISTER
                  </span>
                </>

              )}

            </div>

          </div>

        </div>
      )}

      {/* =================================================
          MAIN NAVBAR
      ================================================= */}

      <nav className="navbar">

        <div className="container nav-content">

          {/* Logo */}
          <div
            className="logo"
            onClick={() =>
              navigate("/")
            }
            style={{
              cursor:
                "pointer",
            }}
          >
            <h2>
              AH-Courses{" "}
              <span>
                LEARN EASY
              </span>
            </h2>
          </div>

          {/* Hamburger */}
          <div
            className="hamburger"
            onClick={() =>
              setMenuOpen(
                !menuOpen
              )
            }
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Menu */}
          <div
            className={`nav-menu-wrapper ${
              menuOpen
                ? "active"
                : ""
            }`}
          >

            <ul className="nav-links">

              <li>
                <NavLink
                  to="/"
                  end
                  onClick={() =>
                    setMenuOpen(
                      false
                    )
                  }
                >
                  HOME
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/about"
                  onClick={() =>
                    setMenuOpen(
                      false
                    )
                  }
                >
                  ABOUT
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/courses"
                  onClick={() =>
                    setMenuOpen(
                      false
                    )
                  }
                >
                  ALL COURSES
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/faqs"
                  onClick={() =>
                    setMenuOpen(
                      false
                    )
                  }
                >
                  FAQS
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/PdfPage"
                  onClick={() =>
                    setMenuOpen(
                      false
                    )
                  }
                >
                  PDF
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/contact"
                  onClick={() =>
                    setMenuOpen(
                      false
                    )
                  }
                >
                  CONTACT
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/talent-pool"
                  onClick={() =>
                    setMenuOpen(
                      false
                    )
                  }
                >
                  FREE TOOLS
                </NavLink>
              </li>

            </ul>

            {/* Search */}
            <form
              onSubmit={
                handleSearchSubmit
              }
              className="nav-search-form"
            >

              <input
                type="text"
                placeholder="Search courses..."
                value={
                  searchQuery
                }
                onChange={(e) =>
                  setSearchQuery(
                    e.target.value
                  )
                }
                className="nav-search-input"
              />

              <button
                type="submit"
                className="nav-search-btn"
              >
                <FaSearch />
              </button>

            </form>

          </div>

        </div>

      </nav>

    </header>
  );
}