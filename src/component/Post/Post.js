import React from "react";
import "./syl-Post.css";
function title() {
  return <h1 className="post-title">This is a post title</h1>;
}
function line() {
  return <hr />;
}
function body() {
  return <p className="post-body">This is the body of the post</p>;
}

function Post() {
  return (
    <div>
      <header className="post-header">
        
        {title()}
        {line()}
        {body()}
      </header>
    </div>
  );
}
export default Post;
