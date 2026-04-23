import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { GoogleLogin } from "@react-oauth/google";


export default function SignupPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [activeSlide, setActiveSlide] = useState(2);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

   const images = [
  "https://images.hdqwalls.com/download/mac-os-mojave-5k-np-2048x2048.jpg",
  "https://cdn.displate.com/artwork/270x380/2024-12-14/d06c6882-d673-4310-9499-3aee7d736b3c.jpg",
  "https://cdn.displate.com/artwork/857x1200/2025-08-04/83379c83-7729-46f3-b71e-1304455fbc22.jpg"
];

  useEffect(() => {
  const interval = setInterval(() => {
    setActiveSlide((prev) => (prev + 1) % images.length);
  }, 3000); // change image every 3 seconds

  return () => clearInterval(interval);
}, []);


const handleTouchStart = (e) => {
  setTouchStart(e.targetTouches[0].clientX);
};

const handleTouchMove = (e) => {
  setTouchEnd(e.targetTouches[0].clientX);
};

const handleTouchEnd = () => {
  if (touchStart - touchEnd > 50) {
    // swipe left → next image
    setActiveSlide((prev) => (prev + 1) % images.length);
  }

  if (touchStart - touchEnd < -50) {
    // swipe right → previous image
    setActiveSlide((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  }
};


const focusEffect = {
  onFocus: (e) => {
    e.target.style.border = "1px solid #a78bfa";
    e.target.style.boxShadow = "0 0 10px rgba(124,58,237,0.5)";
    e.target.style.transform = "scale(1.03)";
  },
  onBlur: (e) => {
    e.target.style.border = "1px solid #3a3558";
    e.target.style.boxShadow = "none";
    e.target.style.transform = "scale(1)";
  },
};
  

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#2d2a3e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      {/* Card */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: "880px",
          height: "540px",
          borderRadius: "18px",
          overflow: "hidden",
          boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
          backgroundColor: "#1e1b2e",
        }}
      >
        {/* ── LEFT PANEL ── */}
        <div
          style={{
            position: "relative",
            width: "440px",
            flexShrink: 0,
            height: "100%",
            overflow: "hidden",
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}

        >
          {/* Background image */}
          {/* Background image */}
        <div style={{ position: "absolute", inset: 0 }}>
          {images.map((img, i) => (
            <div
              key={i}
              style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              opacity: i === activeSlide ? 1 : 0,
              transition: "opacity 0.8s ease-in-out",
              }}
            />
          ))}
        </div>

          {/* Dark gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(15,10,35,0.2) 0%, rgba(15,10,35,0.55) 55%, rgba(15,10,35,0.85) 100%)",
            }}
          />

          {/* Top bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 22px",
            }}
          >
            <span
              style={{
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "20px",
                letterSpacing: "0.06em",
                fontFamily:"Inter, sans-serif",
              }}
            >
              ΛMU
            </span>

            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                color: "#ffffff",
                fontSize: "12px",
                padding: "6px 14px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.35)",
                backgroundColor: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(8px)",
                cursor: "pointer",
              }}
            >
              Back to website
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Bottom caption + dots */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "0 28px 24px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                color: "#ffffff",
                fontSize: "19px",
                fontWeight: 600,
                lineHeight: 1.4,
                marginBottom: "14px",
              }}
            >
              Capturing Moments,
              <br />
              Creating Memories
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: "6px" }}>
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  style={{
                    height: "7px",
                    width: i === activeSlide ? "26px" : "7px",
                    borderRadius: "999px",
                    backgroundColor: i === activeSlide ? "#ffffff" : "rgba(255,255,255,0.4)",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#1e1b2e",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "40px 44px",
            boxSizing: "border-box",
          }}
        >
          <h1
            style={{
              color: "#ffffff",
              fontSize: "30px",
              fontWeight: 700,
              margin: "0 0 6px 0",
            }}
          >
            Create an account
          </h1>
          <p style={{ color: "#8b87a8", fontSize: "13px", margin: "0 0 22px 0" }}>
            Already have an account?{" "}
            <a href="#" style={{ color: "#a78bfa", textDecoration: "underline" }}>
              Log in
            </a>
          </p>

          {/* First + Last name */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
            <input
              type="text"
              defaultValue="First Name"
              style={inputStyle("#4c4670")}
              placeholder="First name"
              {...focusEffect}
            />
            <input
              type="text"
              style={inputStyle()}
              placeholder="Last name"
              {...focusEffect}
            />
          </div>

          {/* Email */}
          <input
            type="email"
            style={{ ...inputStyle(), marginBottom: "10px", width: "100%", boxSizing: "border-box" }}
            placeholder="Email"
            {...focusEffect}
          />
          {/* Password */}
          <div style={{ position: "relative", marginBottom: "16px" }}>
            <input
              type={showPassword ? "text" : "password"}
              style={{
                ...inputStyle(),
                width: "100%",
                paddingRight: "40px",
                boxSizing: "border-box",
              }}
              placeholder="Enter your password"
              {...focusEffect}
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#6b6890",
                display: "flex",
                alignItems: "center",
              }}
            >
              {showPassword ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>

          {/* Terms */}
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "18px",
              cursor: "pointer",
            }}
          >
            <div
              onClick={() => setAgreed(!agreed)}
              style={{
                width: "15px",
                height: "15px",
                borderRadius: "3px",
                backgroundColor: agreed ? "#7c3aed" : "transparent",
                border: agreed ? "none" : "1.5px solid #6b6890",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                cursor: "pointer",
              }}
            >
              {agreed && (
                <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <span style={{ color: "#8b87a8", fontSize: "12.5px" }}>
              I agree to the{" "}
              <a href="#" style={{ color: "#a78bfa", textDecoration: "underline" }}>
                Terms &amp; Conditions
              </a>
            </span>
          </label>

          {/* Create account button */}
          <button
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "9px",
              backgroundColor: "#7c3aed",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "14px",
              border: "none",
              cursor: "pointer",
              marginBottom: "18px",
            }}
          >
            Create account
          </button>

          

          {/* Divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "16px",
            }}
          >
            <div style={{ flex: 1, height: "1px", backgroundColor: "#3a3558" }} />
            <span style={{ color: "#6b6890", fontSize: "12px", whiteSpace: "nowrap" }}>
              Or register with
            </span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#3a3558" }} />
          </div>

          {/* Social buttons */}
          <div style={{ display: "flex", gap: "10px" }}>
            <GoogleLogin
              onSuccess={(credentialResponse) => {
              console.log("SUCCESS:", credentialResponse);

              navigate("/dashboard");
              }}
              onError={() => {
                console.log("Login Failed");
              }}
            />
            <button style={socialBtnStyle}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function inputStyle(borderColor = "#3a3558") {
  return {
    flex: 1,
    backgroundColor: "#2a2640",
    border: `1px solid ${borderColor}`,
    borderRadius: "8px",
    padding: "10px 14px",
    color: "#c4c0dc",
    fontSize: "13px",
    outline: "none",
    fontFamily: "inherit",

    // ✨ ADD THESE
    transition: "all 0.25s ease",
  };
}

const socialBtnStyle = {
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "7px",
  padding: "10px",
  borderRadius: "9px",
  border: "1px solid #3a3558",
  backgroundColor: "transparent",
  color: "#ffffff",
  fontSize: "13px",
  fontWeight: 500,
  cursor: "pointer",
  fontFamily: "inherit",
};