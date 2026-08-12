"use client";

import { useState } from "react";
import Image from "next/image";

export default function ImageCarousel({
  imageUrls,
  type,
}: {
  imageUrls: string[];
  type: string;
}) {
  const [current, setCurrent] = useState(0);

  function prev() {
    setCurrent((i) => (i === 0 ? imageUrls.length - 1 : i - 1));
  }

  function next() {
    setCurrent((i) => (i === imageUrls.length - 1 ? 0 : i + 1));
  }

  return (
    <div
      className={`relative h-72 w-full ${type === "NEW_ARRIVAL" ? "bg-sage-mist" : "bg-sale-mist"}`}
    >
      <Image
        src={imageUrls[current]}
        alt={`image ${current + 1}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-contain"
      />

      {imageUrls.length > 1 && (
        <>
          <button
            onClick={prev}
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full border  hover:text-white transition ${type === "NEW_ARRIVAL" ? "border-sage-light bg-transparent text-sage-light hover:bg-sage-light/30" : "border-sale-light bg-transparent text-sale-light hover:bg-sale-light/30"} duration-200`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={next}
            className={`absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full border  hover:text-white transition ${type === "NEW_ARRIVAL" ? "border-sage-light bg-transparent text-sage-light hover:bg-sage-light/30" : "border-sale-light bg-transparent text-sale-light hover:bg-sale-light/30"} duration-200`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {imageUrls.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full ${
                  i === current ? "bg-white" : "bg-white bg-opacity-50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
