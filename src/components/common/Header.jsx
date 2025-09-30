// import React, { useState, useEffect } from 'react';
// import { twMerge } from 'tailwind-merge';

// const Header = ({ className, ...props }) => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeNav, setActiveNav] = useState('');
//   const [isScrolled, setIsScrolled] = useState(false);

//   // Navigation items with dynamic state
//   const navigationItems = [
//     { id: 'engagement', label: 'ENGAGEMENT', href: '/engagement' },
//     { id: 'wedding', label: 'WEDDING', href: '/wedding' },
//     { id: 'jewellery', label: 'JEWELLERY', href: '/jewellery' },
//     { id: 'diamonds', label: 'DIAMONDS', href: '/diamonds' },
//     { id: 'gemstone', label: 'GEMSTONE', href: '/gemstone' },
//     { id: 'gifts', label: 'GIFTS', href: '/gifts' },
//     { id: 'about', label: 'ABOUT', href: '/about' }
//   ];

//   // Handle scroll effect for fixed header
//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollTop = window.scrollY;
//       setIsScrolled(scrollTop > 50);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Handle navigation item click
//   const handleNavClick = (itemId) => {
//     setActiveNav(itemId);
//     setMenuOpen(false);
//     // Here you would typically handle routing
//     console.log(`Navigating to: ${itemId}`);
//   };

//   // Handle mobile menu toggle
//   const toggleMenu = () => {
//     setMenuOpen(!menuOpen);
//   };

//   return (
//     <header 
//       className={twMerge(
//         'w-full bg-white shadow-[0px_4px_16px_#00000019] transition-all duration-300 z-50',
//         isScrolled ? 'fixed top-0 left-0 right-0 shadow-lg' : 'relative',
//         className
//       )}
//       {...props}
//     >
//       <div className="w-full max-w-[1440px] mx-auto">
//         {/* Top Banner */}
//         <div className="w-full bg-black">
//           <div className="flex justify-center items-center py-3 px-3">
//             <p className="text-xs text-white font-medium text-center">
//               Free Shipping and 30-Days Free Return
//             </p>
//           </div>
//         </div>

//         {/* Main Header Content */}
//         <div className="px-2 sm:px-4 lg:px-8">
//           <div className="flex flex-col gap-3 sm:gap-4">
//             {/* Top Row - Logo and Actions */}
//             <div className="flex justify-between items-end pt-3 sm:pt-4">
//               {/* Left Section - Visit Us Menu (Hidden on mobile) */}
//               <div className="hidden lg:flex items-center gap-4">
//                 <img 
//                   src="/images/img_image_6.png" 
//                   alt="Visit Us" 
//                   className="w-[37px] h-[25px] sm:w-[56px] sm:h-[38px] lg:w-[74px] lg:h-[50px]"
//                 />
//                 <nav className="flex items-center gap-4">
//                   <button 
//                     className="text-xs text-text-secondary hover:text-text-primary transition-colors"
//                     role="menuitem"
//                     onClick={() => console.log('Visit Us clicked')}
//                   >
//                     Visit Us
//                   </button>
//                   <button 
//                     className="text-xs text-text-secondary hover:text-text-primary transition-colors"
//                     role="menuitem"
//                     onClick={() => console.log('Contact clicked')}
//                   >
//                     Contact
//                   </button>
//                   <button 
//                     className="text-xs text-text-secondary hover:text-text-primary transition-colors"
//                     role="menuitem"
//                     onClick={() => console.log('Journal clicked')}
//                   >
//                     Journal
//                   </button>
//                 </nav>
//               </div>

//               {/* Center - Logo */}
//               <div className="flex items-center gap-2 flex-1 justify-center lg:justify-center">
//                 <button 
//                   onClick={() => {
//                     setActiveNav('');
//                     console.log('Home clicked');
//                   }}
//                   className="flex items-center gap-2 hover:opacity-80 transition-opacity"
//                 >
//                   <span className="text-lg sm:text-xl lg:text-5xl font-normal text-text-primary">
//                     ARRA
//                   </span>
//                   <span className="text-lg sm:text-xl lg:text-5xl font-normal text-text-primary">
//                     JEWELS
//                   </span>
//                 </button>
//               </div>

//               {/* Right Section - Action Icons */}
//               <div className="flex items-center gap-3 sm:gap-4">
//                 <button 
//                   className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                   onClick={() => console.log('Search clicked')}
//                   aria-label="Search"
//                 >
//                   <img 
//                     src="/images/img_search.svg" 
//                     alt="Search" 
//                     className="w-5 h-5 sm:w-6 sm:h-6"
//                   />
//                 </button>
//                 <button 
//                   className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                   onClick={() => console.log('Wishlist clicked')}
//                   aria-label="Wishlist"
//                 >
//                   <img 
//                     src="/images/img_ri_heart_line.svg" 
//                     alt="Wishlist" 
//                     className="w-5 h-5 sm:w-6 sm:h-6"
//                   />
//                 </button>
//                 <button 
//                   className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                   onClick={() => console.log('Cart clicked')}
//                   aria-label="Cart"
//                 >
//                   <img 
//                     src="/images/img_uil_cart.svg" 
//                     alt="Cart" 
//                     className="w-5 h-5 sm:w-6 sm:h-6"
//                   />
//                 </button>
//                 <button 
//                   className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                   onClick={() => console.log('Account clicked')}
//                   aria-label="Account"
//                 >
//                   <img 
//                     src="/images/img_charm_person.svg" 
//                     alt="Account" 
//                     className="w-6 h-6"
//                   />
//                 </button>
//               </div>
//             </div>

//             {/* Divider Line */}
//             <div className="hidden lg:block ml-12">
//               <div className="h-[3px] w-full bg-background-overlay"></div>
//             </div>

//             {/* Hamburger Menu (Mobile only) */}
//             <button 
//               className="lg:hidden p-3 self-start"
//               aria-label={menuOpen ? "Close menu" : "Open menu"}
//               onClick={toggleMenu}
//             >
//               <div className="w-6 h-6 flex flex-col justify-center items-center">
//                 <span className={`bg-text-primary block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${menuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
//                 <span className={`bg-text-primary block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${menuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
//                 <span className={`bg-text-primary block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${menuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
//               </div>
//             </button>

//             {/* Main Navigation Menu - Dynamic */}
//             <nav className={`${menuOpen ? 'block' : 'hidden'} lg:block pb-4 transition-all duration-300 ease-in-out`}>
//               <div className="flex flex-col lg:flex-row lg:justify-center lg:items-center gap-4 lg:gap-6 xl:gap-7">
//                 {navigationItems?.map((item) => (
//                   <button
//                     key={item?.id}
//                     className={twMerge(
//                       'text-sm sm:text-base text-text-tertiary hover:text-text-primary transition-all duration-200 text-left lg:text-center py-2 lg:py-0 relative',
//                       activeNav === item?.id ? 'text-text-primary font-medium' : ''
//                     )}
//                     role="menuitem"
//                     onClick={() => handleNavClick(item?.id)}
//                   >
//                     {item?.label}
//                     {/* Active indicator */}
//                     {activeNav === item?.id && (
//                       <span className="absolute bottom-0 left-0 w-full h-0.5 bg-text-primary lg:block hidden"></span>
//                     )}
//                   </button>
//                 ))}
//               </div>
//             </nav>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

// src/components/Header.jsx
import React, { useState, useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

/**
 * Header with Sign Up / Log In modal (Tailwind styles match provided screenshots)
 *
 * Behavior:
 * - Sign Up: saves user {id, name, email, password, avatar} to localStorage ("arra_users")
 * - After successful Sign Up: don't auto-login -> switch modal to Login tab and prefill email
 * - Log In: validates email+password against saved users, then saves current session ("arra_user")
 * - Logout clears current user from localStorage
 *
 * NOTE: This demo stores plaintext passwords in localStorage. Replace with real API & secure storage for production.
 */

/* --- menus --- */
const loggedInMenu = [
  { id: "profile", label: "Profile", href: "/profile" },
  { id: "orders", label: "Orders", href: "/orders" },
  { id: "wishlist", label: "Wish List", href: "/wishlist" },
  { id: "contact", label: "Contact Us", href: "/contact" },
  { id: "logout", label: "Log Out", href: "/logout", danger: true },
];

const loggedOutMenu = [
  { id: "signin", label: "Sign In", href: "/signin" },
  { id: "register", label: "Register", href: "/register" },
];

const USERS_KEY = "arra_users";
const USER_SESSION_KEY = "arra_user";

// fallback images (make sure these exist in /public/images or update paths)
const DEFAULT_AVATAR = "/images/avatar_placeholder.png";
const DEFAULT_LOGOUT_ICON = "/images/img_charm_person.svg";

const Header = ({ className, debug = false, ...props }) => {
  const [activeNav, setActiveNav] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // user state (null = logged out)
  const [user, setUser] = useState(null);

  // profile dropdown
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const ignoreNextDocClick = useRef(false);

  // auth modal
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authTab, setAuthTab] = useState("login");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // toast popup
  const [toast, setToast] = useState({ visible: false, message: "", type: "error" });

  // signup form
  const [signupForm, setSignupForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    subscribe: false,
  });

  // login form
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
    subscribe: false,
  });

  const navigationItems = [
    { id: "engagement", label: "ENGAGEMENT", href: "/engagement" },
    { id: "wedding", label: "WEDDING", href: "/wedding" },
    { id: "jewellery", label: "JEWELLERY", href: "/jewellery" },
    { id: "diamonds", label: "DIAMONDS", href: "/diamonds" },
    { id: "gemstone", label: "GEMSTONE", href: "/gemstone" },
    { id: "gifts", label: "GIFTS", href: "/gifts" },
    { id: "about", label: "ABOUT", href: "/about" },
  ];

  // ----- localStorage helpers -----
  const loadUsers = () => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const saveUsers = (arr) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(arr));
  };

  const loadCurrentUser = () => {
    try {
      const raw = localStorage.getItem(USER_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const saveCurrentUser = (u) => {
    if (u) localStorage.setItem(USER_SESSION_KEY, JSON.stringify(u));
    else localStorage.removeItem(USER_SESSION_KEY);
  };

  // load session on mount
  useEffect(() => {
    const existing = loadCurrentUser();
    if (existing) setUser(existing);
  }, []);

  // header scroll shadow
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // outside click & Esc handling
  useEffect(() => {
    const onDocClick = (e) => {
      if (ignoreNextDocClick.current) {
        ignoreNextDocClick.current = false;
        return;
      }
      const target = e.target;
      const clickedInside =
        profileRef.current &&
        (profileRef.current.contains(target) ||
          (e.composedPath && e.composedPath().includes(profileRef.current)));
      if (!clickedInside && profileOpen) setProfileOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (profileOpen) setProfileOpen(false);
        if (showAuthModal) setShowAuthModal(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [profileOpen, showAuthModal]);

  // toast helper
  const showToast = (message, type = "error", ms = 2500) => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), ms);
  };

  // modal helpers
  const openAuthModal = (tab = "login") => {
    setAuthTab(tab);
    setShowAuthModal(true);
    setAuthError("");
  };

  const handleProfileButtonMouseDown = () => (ignoreNextDocClick.current = true);
  const handleProfileToggle = (e) => {
    e.stopPropagation?.();
    setProfileOpen((s) => !s);
  };

  const handleProfileItemClick = (item) => {
    if (item.id === "logout") {
      setUser(null);
      saveCurrentUser(null);
      setProfileOpen(false);
      return;
    }
    if (item.id === "signin") {
      openAuthModal("login");
      setProfileOpen(false);
      return;
    }
    if (item.id === "register") {
      openAuthModal("signup");
      setProfileOpen(false);
      return;
    }
    setProfileOpen(false);
    console.log("Navigate to:", item.href);
  };

  // validators
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // ----- submit signup (does NOT auto-login) -----
  const submitSignUp = async (e) => {
    e?.preventDefault();
    setAuthError("");

    if (!signupForm.firstName) return setAuthError("First name is required.");
    if (!signupForm.lastName) return setAuthError("Last name is required.");
    if (!signupForm.email) return setAuthError("Email is required.");
    if (!validateEmail(signupForm.email)) return setAuthError("Enter a valid email.");
    if (!signupForm.password) return setAuthError("Password is required.");
    if (signupForm.password.length < 4) return setAuthError("Password must be at least 4 characters.");

    setAuthLoading(true);
    setTimeout(() => {
      const users = loadUsers();
      const exists = users.find((u) => u.email.toLowerCase() === signupForm.email.toLowerCase());
      if (exists) {
        setAuthLoading(false);
        setAuthError("Email is already registered. Please log in.");
        showToast("Email already registered", "error");
        return;
      }

      const newUser = {
        id: "user-" + Date.now(),
        name: `${signupForm.firstName} ${signupForm.lastName}`,
        email: signupForm.email,
        password: signupForm.password,
        avatar: "/images/avatar_logged_in.png",
      };
      users.push(newUser);
      saveUsers(users);

      // don't auto-login: switch to login tab, prefill email, keep modal open
      setSignupForm({ firstName: "", lastName: "", email: "", password: "", subscribe: false });
      setAuthLoading(false);
      setAuthError("");
      setAuthTab("login");
      setShowAuthModal(true);
      setLoginForm((s) => ({ ...s, email: newUser.email, password: "" }));
      showToast("Signed up successfully. Please log in.", "success");

      if (debug) console.log("[Header] demo sign-up success -> user saved (no auto-login)");
    }, 700);
  };

  // ----- submit login -----
  const submitLogin = async (e) => {
    e?.preventDefault();
    setAuthError("");

    if (!loginForm.email) return setAuthError("Email is required.");
    if (!validateEmail(loginForm.email)) return setAuthError("Enter a valid email.");
    if (!loginForm.password) return setAuthError("Password is required.");
    if (loginForm.password.length < 4) return setAuthError("Password must be at least 4 characters.");

    setAuthLoading(true);
    setTimeout(() => {
      const users = loadUsers();
      const found = users.find(
        (u) =>
          u.email.toLowerCase() === loginForm.email.toLowerCase() &&
          u.password === loginForm.password
      );

      if (!found) {
        setAuthLoading(false);
        setAuthError("Username and password are invalid.");
        showToast("Username and password are invalid", "error");
        return;
      }

      setUser(found);
      saveCurrentUser(found);
      setShowAuthModal(false);
      setLoginForm({ email: "", password: "", subscribe: false });
      setAuthLoading(false);
      showToast("Logged in successfully", "success");
      if (debug) console.log("[Header] demo login success -> user set");
    }, 700);
  };

  const menuToRender = user ? loggedInMenu : loggedOutMenu;

  const loggedInAvatar = user?.avatar ?? DEFAULT_AVATAR;
  const loggedOutIcon = DEFAULT_LOGOUT_ICON;

  // image onError handlers to avoid broken icons
  const handleImageError = (e) => {
    if (!e || !e.currentTarget) return;
    e.currentTarget.onerror = null;
    e.currentTarget.src = DEFAULT_AVATAR;
  };
  const handleIconError = (e) => {
    if (!e || !e.currentTarget) return;
    e.currentTarget.onerror = null;
    e.currentTarget.src = DEFAULT_LOGOUT_ICON;
  };

  return (
    <>
      <header
        className={twMerge(
          "w-full bg-white shadow-[0px_4px_16px_#00000019] transition-all duration-300 z-50",
          isScrolled ? "fixed top-0 left-0 right-0 shadow-lg" : "relative",
          className
        )}
        {...props}
      >
        <div className="w-full max-w-[1440px] mx-auto">
          {/* Top Banner */}
          <div className="w-full bg-black">
            <div className="flex justify-center items-center py-3 px-3">
              <p className="text-xs text-white font-medium text-center">
                Free Shipping and 30-Days Free Return
              </p>
            </div>
          </div>

          {/* Main Header */}
          <div className="px-2 sm:px-4 lg:px-8">
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex justify-between items-end pt-3 sm:pt-4">
                {/* Left logo area */}
                <div className="hidden lg:flex items-center gap-4">
                  <img
                    src="/images/img_image_6.png"
                    alt="Visit Us"
                    className="w-[37px] h-[25px] sm:w-[56px] sm:h-[38px] lg:w-[74px] lg:h-[50px]"
                    onError={handleImageError}
                  />
                </div>

                {/* Center - Logo */}
                <div className="flex items-center gap-2 flex-1 justify-center">
                  <button
                    onClick={() => setActiveNav("")}
                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    <span className="text-lg sm:text-xl lg:text-5xl font-normal text-text-primary">
                      ARRA
                    </span>
                    <span className="text-lg sm:text-xl lg:text-5xl font-normal text-text-primary">
                      JEWELS
                    </span>
                  </button>
                </div>

                {/* Right - Icons */}
                <div className="flex items-center gap-3 sm:gap-4 relative">
                  <button className="p-2 hover:bg-gray-100 rounded-full" aria-label="Search">
                    <img src="/images/img_search.svg" alt="Search" className="w-6 h-6" onError={handleIconError} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-full" aria-label="Wishlist">
                    <img src="/images/img_ri_heart_line.svg" alt="Wishlist" className="w-6 h-6" onError={handleIconError} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-full" aria-label="Cart">
                    <img src="/images/img_uil_cart.svg" alt="Cart" className="w-6 h-6" onError={handleIconError} />
                  </button>

                  {/* Profile Button */}
                  <div ref={profileRef} className="relative">
                    <button
                      onMouseDown={handleProfileButtonMouseDown}
                      onClick={handleProfileToggle}
                      aria-haspopup="true"
                      aria-expanded={profileOpen}
                      className="p-2 hover:bg-gray-100 rounded-full flex items-center"
                      aria-label="Account"
                    >
                      {user ? (
                        <img
                          src={loggedInAvatar}
                          alt={user.name ?? "User"}
                          className="w-8 h-8 rounded-full object-cover"
                          onError={handleImageError}
                        />
                      ) : (
                        <img
                          src={loggedOutIcon}
                          alt="Account"
                          className="w-6 h-6"
                          onError={handleIconError}
                        />
                      )}
                    </button>

                    {/* Dropdown */}
                    <div
                      id="profile-dropdown"
                      role="menu"
                      aria-orientation="vertical"
                      aria-label="Profile menu"
                      style={{ display: profileOpen ? "block" : "none" }}
                      className={twMerge(
                        "absolute right-0 mt-2 rounded-xl shadow-lg ring-1 ring-black/10 bg-white transform transition-all duration-150",
                        "w-48",
                        profileOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
                      )}
                    >
                      <div className="py-2">
                        {menuToRender.map((item) => {
                          const baseClasses =
                            "w-full flex items-center px-4 py-2 text-sm whitespace-nowrap hover:bg-gray-100 transition-colors";
                          const dangerClass = item.danger ? "text-red-500 font-medium" : "text-gray-800";
                          return (
                            <button
                              key={item.id}
                              className={twMerge(baseClasses, "text-gray-800", dangerClass)}
                              role="menuitem"
                              onClick={() => handleProfileItemClick(item)}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden lg:block ml-12">
                <div className="h-[3px] w-full bg-background-overlay" />
              </div>

              {/* Nav */}
              <nav className="hidden lg:block pb-4">
                <div className="flex flex-row justify-center items-center gap-6">
                  {navigationItems.map((item) => (
                    <button
                      key={item.id}
                      className={twMerge(
                        "text-sm sm:text-base text-text-tertiary hover:text-text-primary transition-all duration-200",
                        activeNav === item.id ? "text-text-primary font-medium" : ""
                      )}
                      onClick={() => setActiveNav(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* ========================= AUTH MODAL (Sign Up / Log In) ========================= */}
      {showAuthModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-6"
          aria-modal="true"
          role="dialog"
        >
          {/* backdrop */}
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowAuthModal(false)} />

          {/* modal box */}
          <div className="relative z-10 w-full max-w-[760px] bg-white rounded-xl p-10 shadow-2xl">
            {/* Tabs */}
            <div className="flex justify-center gap-10 mb-8">
              <button
                onClick={() => setAuthTab("signup")}
                className={twMerge(
                  "uppercase tracking-wider text-sm pb-2",
                  authTab === "signup" ? "text-black border-b-2 border-black font-medium" : "text-gray-400"
                )}
              >
                Sign Up
              </button>

              <button
                onClick={() => setAuthTab("login")}
                className={twMerge(
                  "uppercase tracking-wider text-sm pb-2",
                  authTab === "login" ? "text-black border-b-2 border-black font-medium" : "text-gray-400"
                )}
              >
                Log In
              </button>
            </div>

            {/* Content (unified styling) */}
            {authTab === "signup" ? (
              <form onSubmit={submitSignUp} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-500 mb-2">First Name</label>
                    <input
                      type="text"
                      value={signupForm.firstName}
                      onChange={(e) => setSignupForm((s) => ({ ...s, firstName: e.target.value }))}
                      className="w-full h-12 px-4 rounded-lg bg-[#FBF5F9] border border-transparent focus:border-gray-300 outline-none placeholder:text-gray-300"
                      placeholder="First name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-500 mb-2">Last Name</label>
                    <input
                      type="text"
                      value={signupForm.lastName}
                      onChange={(e) => setSignupForm((s) => ({ ...s, lastName: e.target.value }))}
                      className="w-full h-12 px-4 rounded-lg bg-[#FBF5F9] border border-transparent focus:border-gray-300 outline-none placeholder:text-gray-300"
                      placeholder="Last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm((s) => ({ ...s, email: e.target.value }))}
                    className="w-full h-12 px-4 rounded-lg bg-[#FBF5F9] border border-transparent focus:border-gray-300 outline-none placeholder:text-gray-300"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2">Password</label>
                  <input
                    type="password"
                    value={signupForm.password}
                    onChange={(e) => setSignupForm((s) => ({ ...s, password: e.target.value }))}
                    className="w-full h-12 px-4 rounded-lg bg-[#FBF5F9] border border-transparent focus:border-gray-300 outline-none placeholder:text-gray-300"
                    placeholder="Enter your password"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="signup-subscribe"
                    type="checkbox"
                    checked={signupForm.subscribe}
                    onChange={(e) => setSignupForm((s) => ({ ...s, subscribe: e.target.checked }))}
                    className="mt-1 w-4 h-4 border-gray-300"
                  />
                  <label htmlFor="signup-subscribe" className="text-sm text-gray-400">
                    Sign me up for product updates and promotions from Arra jewels by Email
                  </label>
                </div>

                {authError && <div className="text-sm text-red-500">{authError}</div>}

                <div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-4 rounded-xl bg-[#B25AAE] text-white font-medium text-lg"
                  >
                    {authLoading ? "Signing up..." : "Sign Up"}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={submitLogin} className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-500 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm((s) => ({ ...s, email: e.target.value }))}
                    className="w-full h-12 px-4 rounded-lg bg-[#FBF5F9] border border-transparent focus:border-gray-300 outline-none placeholder:text-gray-300"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2">Password</label>
                  <input
                    type="password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm((s) => ({ ...s, password: e.target.value }))}
                    className="w-full h-12 px-4 rounded-lg bg-[#FBF5F9] border border-transparent focus:border-gray-300 outline-none placeholder:text-gray-300"
                    placeholder="Enter your password"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="login-subscribe"
                    type="checkbox"
                    checked={loginForm.subscribe}
                    onChange={(e) => setLoginForm((s) => ({ ...s, subscribe: e.target.checked }))}
                    className="mt-1 w-4 h-4 border-gray-300"
                  />
                  <label htmlFor="login-subscribe" className="text-sm text-gray-400">
                    Sign me up for product updates and promotions from Arra jewels by Email
                  </label>
                </div>

                {authError && <div className="text-sm text-red-500">{authError}</div>}

                <div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-4 rounded-xl bg-[#B25AAE] text-white font-medium text-lg"
                  >
                    {authLoading ? "Signing in..." : "Log In"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Toast popup */}
      <div aria-live="polite" className="fixed right-6 bottom-6 z-60 pointer-events-none">
        {toast.visible && (
          <div
            className={twMerge(
              "pointer-events-auto px-4 py-3 rounded-lg shadow-lg max-w-xs",
              toast.type === "error" ? "bg-red-600 text-white" : "bg-green-600 text-white"
            )}
          >
            {toast.message}
          </div>
        )}
      </div>
    </>
  );
};

export default Header;
