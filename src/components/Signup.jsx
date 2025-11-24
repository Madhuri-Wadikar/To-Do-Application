import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; 
import emailjs from "@emailjs/browser";

export default function Signup({ onClose, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const sendOtp = (e) => {
    e.preventDefault();
  
    if (!formData.email.endsWith("@gmail.com")) {
      alert("Please use a valid Gmail address");
      return;
    }
  
    const newOtp = Math.floor(100000 + Math.random() * 900000); 
    setGeneratedOtp(newOtp);
  
    const templateParams = {
      to_email: formData.email,
      to_name: formData.firstName || "User",
      passcode: newOtp, 
      time: new Date().toLocaleTimeString(), 
    };
  
    emailjs
      .send(
        "service_hytnwhp", 
        "template_sh4iwrj", 
        templateParams,
        "nrshycUEWp4l9o0Y4" 
      )
      .then(
        () => {
          setIsOtpSent(true);
          toast.success("OTP sent to your gmail!!")
        },
        () => {

          toast.error("Failed to sent otp, Try Again!")
        }
      );
  };
  

 
  const verifyOtp = (e) => {
    e.preventDefault();
    if (otp === generatedOtp.toString()) {
      setIsVerified(true);
     toast.success("OTP verified Successfully!");
    } else {
      toast.error("Invalid OTP, please try again.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (!isVerified) {
      return toast.error("Please verify OTP before registering!");
    }
  
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match!");
    }
  
    fetch("http://localhost:8081/api/users/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      }),
    }).then((res) => {
      if (res.ok) {
        toast.success("Registered Successfully! 🎉");
  
        setTimeout(() => {
          onClose();
          onSwitchToLogin();
        }, 1000);
      } else {
        toast.error("Registration failed! Try again.");
      }
    });
  };
  

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        height:"100vh",
        overflow:"hidden",
        background: "rgba(0, 0, 0, 0.4)",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 20,
      }}
    >
      <div
        className="card p-4 shadow-lg position-relative"
        style={{
          width: "450px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          borderRadius: "15px",
        }}
      >
        <button
          onClick={onClose}
          className="btn-close position-absolute top-0 end-0 m-3"
        ></button>

        <h3 className="text-center mb-4 fw-bold text-dark">Sign Up</h3>

        <form onSubmit={isVerified ? handleSubmit : sendOtp}>
       
          <div className="mb-3">
            <label className="form-label fw-semibold">First Name</label>
            <input
              type="text"
              name="firstName"
              className="form-control"
              placeholder="Enter first name"
              required
              value={formData.firstName}
              onChange={handleChange}
              disabled={isOtpSent}
            />
          </div>

         
          <div className="mb-3">
            <label className="form-label fw-semibold">Last Name</label>
            <input
              type="text"
              name="lastName"
              className="form-control"
              placeholder="Enter last name"
              required
              value={formData.lastName}
              onChange={handleChange}
              disabled={isOtpSent}
            />
          </div>

         
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your Gmail"
              required
              value={formData.email}
              onChange={handleChange}
              disabled={isOtpSent}
            />
          </div> 

    
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password"
              required
              value={formData.password}
              onChange={handleChange}
              disabled={isOtpSent}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-control"
              placeholder="Confirm password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={isOtpSent}
            />
          </div>

          
          {isOtpSent && !isVerified && (
            <div className="mb-3">
              <label className="form-label fw-semibold">Enter OTP</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <button
                onClick={verifyOtp}
                className="btn btn-primary w-100 fw-semibold mt-2"
              >
                Verify OTP
              </button>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-success w-100 fw-semibold mt-3"
          >
            {isVerified ? "Register" : "Send OTP"}
          </button>

          <div className="text-center mt-3">
            <p>
              Already have an account?{" "}
              <span
                onClick={onSwitchToLogin}
                style={{ color: "blue", cursor: "pointer" }}
              >
                Login
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
