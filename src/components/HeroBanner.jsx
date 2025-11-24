import React from "react";
import image1 from "./images/image1.jpg";

const HeroBanner = () => {
  return (
    <div className="d-none d-md-block position-relative">
      <img
        src={image1}
        alt="Banner"
        className="w-100 img-fluid"
        style={{
          height: "650px",
          objectFit: "cover",
          filter: "brightness(70%)",
        }}
      />
    </div>
  );
};

export default HeroBanner;
