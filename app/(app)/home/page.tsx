import React, { useState, useEffect, useCallback } from "react";
function Home() {
    const [videos, setVideos] = useState<Video[]>([]);

  return (
    <div >
      <h1>Videos</h1>
      {videos.length === 0 ? (
        <div>
          No videos available
        </div>
      ) : (
        <div >
          {videos.map((video) => (
      
          ))}
        </div>
      )}
    </div>
  );
}

export default Home