"use client";
import React, { useEffect, useState } from "react";
import Image from 'next/image'
import Modal from "react-modal";

const ImagePreview = ({
  imagePath,
  images,
  index,
}: {
  imagePath: string;
  images: string[];
  index: number;
}) => {
  const [showModal, setShowModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(index);

  const openModal = () => {
    setCurrentIndex(index);
    setShowModal(true);
  };
  const closeModal = () => setShowModal(false);
  const showImage = (nextIndex: number) => {
    setCurrentIndex((nextIndex + images.length) % images.length);
  };

  useEffect(() => {
    if (!showModal || images.length <= 1) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrentIndex(
          (currentIndex) => (currentIndex - 1 + images.length) % images.length,
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setCurrentIndex((currentIndex) => (currentIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showModal, images.length]);

  return (
    <div>
      <Image
        src={imagePath}
        onClick={openModal}
        className="h-64 w-full cursor-pointer rounded-lg object-cover transition-opacity hover:opacity-90"
        alt=""
        width={720}
        height={720}
      />
      <Modal
        isOpen={showModal}
        onRequestClose={closeModal}
        className="mx-auto my-10 h-[calc(100vh-5rem)] w-[90vw] max-w-5xl bg-white p-2"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      >
        <div className="relative flex h-full w-full items-center justify-center">
          <Image
            src={images[currentIndex]}
            alt="Full Size Image"
            className="h-full w-full object-contain"
            width={720}
            height={720}
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => showImage(currentIndex - 1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Previous image"
              >
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => showImage(currentIndex + 1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Next image"
              >
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default ImagePreview;
