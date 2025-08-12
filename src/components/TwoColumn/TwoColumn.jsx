import React from "react";
import "./TwoColumn.css";

const TwoColumn = ({ reverse }) => {
  return (
    <div className={`two-column ${reverse ? "reverse" : ""}`}>
      <div className="text">
        <h2>Title Goes Here</h2>
        <p>
          This is the text content. You can put anything here — description, details, etc.
        </p>
      </div>
      <div className="media">
        <img
          src="https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/1200x1800-old/21181/SM1106136.jpg?date=Tue%20Aug%2012%202025%2021:22:08%20GMT+0530%20(India%20Standard%20Time)"
          alt="Example"
        />
      </div>
    </div>
  );
};

export default TwoColumn;
