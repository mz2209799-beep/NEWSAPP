import React from "react";

const NewsItem = (props) => {
  let { title, description, imageUrl, NewsUrl, author, publishedAt, source } =
    props;
  return (
    <div className="my-2">
      <div className="card">
        <div>
          <span
            className="badge rounded-pill bg-danger"
            style={{
              display: "flex",
              justifyContent: "flex-end",
              position: "absolute",
              right: "0",
            }}
          >
            {source}
          </span>
        </div>
        <img
          src={
            !imageUrl
              ? "https://images.axios.com/K7oYGGVv5bW6Cbqvvz6buj6BAaE=/0x0:2478x1394/1366x768/2026/01/28/1769618538814.png"
              : imageUrl
          }
          className="card-img-top"
          alt="..."
        />
        <div className="card-body">
          <h5 className="card-title">{title}... </h5>
          <p className="card-text">{description}...</p>
          <p className="card-text">
            <small className="text-body-secondary">
              By {author} Last updated {new Date(publishedAt).toGMTString()} ago
            </small>
          </p>
          <a href={NewsUrl} target="_blank" className="btn btn-sm btn-dark">
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;
