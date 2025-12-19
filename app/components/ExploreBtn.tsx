'use client';
import Image from "next/image";

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mx-auto mt-7" onClick={()=> console.log("clicked")} >
        <a href="#events">
            Explore Events
        </a>
    </button>
  )
}

export default ExploreBtn