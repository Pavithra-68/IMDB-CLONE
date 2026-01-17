import React from "react";

function Banner() {
  console.log('Banner')
  return (
    <div
      className="relative h-[20vh] md:h-[75vh] bg-cover bg-center w-full"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/bjUWGw0Ao0qVWxagN3VCwBJHVo6.jpg)`
      }}
    >
      <div className="absolute bottom-0 left-0 text-white text-xl w-full p-2 text-center bg-gray-900/60">
        Zootopia
      </div>
    </div>
  );
}


export default Banner;
