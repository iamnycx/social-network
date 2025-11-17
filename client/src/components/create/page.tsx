import React from "react";
import Draft from "./draft";
import Post from "./post";

export default function Create() {
  const [activeWindow, setActiveWindow] = React.useState("post");

  const toggleWindow = () => {
    activeWindow === "post"
      ? setActiveWindow("draft")
      : setActiveWindow("post");
  };

  return (
    <div className="flex h-screen items-center">
      {activeWindow === "post" ? <Post /> : <Draft />}

      <div
        onClick={toggleWindow}
      >
        {activeWindow === "post" ? (
          <span>Draft(4)</span>
        ) : (
          <span>New Post</span>
        )}
      </div>
    </div>
  );
}
