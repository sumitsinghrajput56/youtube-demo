import React, { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../utils/constants";
import VideoCard from "./VideoCard";
import { Link } from "react-router-dom";

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    getYoutubeVideos();
  }, []);

  const getYoutubeVideos = async () => {
    const data = await fetch(YOUTUBE_VIDEOS_API);

    const json = await data.json();

    setVideos(json.items);
  };

  return (
    <div className="flex m-5 flex-wrap">
      {videos.map((videoInfo) => (
        <Link key={videoInfo.id} to={"/watch?v=" + videoInfo.id}>
          <VideoCard videoInfo={videoInfo} />
        </Link>
      ))}
    </div>
  );
};

export default VideoContainer;
