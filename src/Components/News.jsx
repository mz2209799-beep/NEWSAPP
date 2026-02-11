import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import NewsItem from "./NewsItem";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const { category, country, apiKey, pagesize, setProgress } = props;
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [TotalResults, setTotalResults] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  
  useEffect(() => {
    document.title = `${category.charAt(0).toUpperCase() + category.slice(1)} - Every Time News`;
    const fetchNews = async () => {
      setProgress(10);
      const initialPage = 1;
      setPage(initialPage);
      const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}&page=${initialPage}&pageSize=${pagesize}`;
      let data = await fetch(url);
      let parsedData = await data.json();
      setArticles(parsedData.articles);
      setTotalResults(parsedData.totalResults);

      setProgress(100);
    };

    fetchNews();
  }, [category, country, apiKey, pagesize, setProgress]);

  const fetchMoreData = async () => {
    const nextPage = page + 1;
    const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}&page=${nextPage}&pageSize=${pagesize}`;
    let data = await fetch(url);  
    let parsedData = await data.json();
    if (!parsedData.articles || parsedData.articles.length === 0) {
      setHasMore(false);
      return;
    }

    setPage(nextPage);
    setArticles(articles.concat(parsedData.articles));
    setTotalResults(parsedData.totalResults);
  };    return (
      <div>
        <h1 className="text-center" style={{marginTop:'70px', marginBottom:'20px'}}>
          Every Time - Top{" "}
          {category.charAt(0).toUpperCase() + category.slice(1)}{" "}
          News
        </h1>
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={hasMore}
          loader={<h4 className="text-center my-4">Loading...</h4>}
          endMessage={
            <p className="text-center my-4">
              <b>No more news to show</b>
            </p>
          }
        >
          <div className="container">
            <div className="row">
              {articles.map((element) => (
                <div className="col-md-4" key={element.url}>
                  <NewsItem
                    title={element.title?.slice(0, 40)}
                    description={element.description?.slice(0, 100)}
                    imageUrl={element.urlToImage}
                    NewsUrl={element.url}
                    author={element.author || "Unknown"}
                    publishedAt={element.publishedAt || "Unknown"}
                    source={element.source?.name || "Unknown"}
                  />
                </div>
              ))}
            </div>
          </div>
        </InfiniteScroll>
        </div>
      );
  };
  
  News.defaultProps = {
    country: "uk",
    pagesize: 10,
    category: "general",
  };

  News.propTypes = {
    country: PropTypes.string,
    pagesize: PropTypes.number,
    category: PropTypes.string,
  };
export default News;

