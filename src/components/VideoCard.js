import React from "react";

const VideoCard = ({ videoInfo }) => {
  const {  snippet, statistics } = videoInfo;

  const { viewCount } = statistics;

  const { thumbnails, channelTitle } = snippet;

  const { medium } = thumbnails;

  console.log("medium", medium.url);
  return (
    <div className="border border-black h-[200px] w-[215px] ml-5 mt-3 rounded-lg">
      <img
        src={medium.url}
        className="m-auto  hover: cursor-pointer"
        alt="video poster"
      />
      <h1 className="font-bold">{channelTitle}</h1>
      <p>View Count : {viewCount}</p>
    </div>
  );
};

export default VideoCard;
