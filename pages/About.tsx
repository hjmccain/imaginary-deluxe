import React, { useMemo, useState } from "react";

const About: React.FC = () => {
  const images = import.meta.glob("/assets/about/*.{png,jpg,jpeg,svg}", {
    eager: true,
  });

  // Sort images by their numeric prefix (first character of filename)
  const sortedImages = useMemo(() => {
    return Object.values(images)
      .map((obj: any) => obj.default)
      .sort((a: string, b: string) => {
        const aFilename = a.split("/").pop() || "";
        const bFilename = b.split("/").pop() || "";
        const aNum = parseInt(aFilename.charAt(0)) || 0;
        const bNum = parseInt(bFilename.charAt(0)) || 0;
        return aNum - bNum;
      });
  }, [images]);

  const firstImage = sortedImages[0];

  // Generate random margin-left values (0-290px) for each image
  const getImageMargins = () => {
    return sortedImages.map(() => Math.floor(Math.random() * 290));
  };

  const [imageMargins, setImageMargins] = useState(getImageMargins());

  const getMarginLeft = (
    isMobile: boolean,
    isFirst: boolean,
    index: number
  ) => {
    if (isMobile) {
      return 0;
    }
    return isFirst
      ? Math.floor(Math.random() * 40)
      : `${imageMargins[index]}px`;
  };

  const renderImage = (
    img: string,
    index: number,
    isFirst: boolean = false,
    isMobile: boolean = false
  ) => (
    <div
      key={index}
      className="block"
      onClick={() => {
        !isMobile && setImageMargins(getImageMargins());
      }}
      style={{
        marginLeft: getMarginLeft(isMobile, isFirst, index),
      }}>
      <img
        src={img}
        alt={`About image ${index + 1}`}
        className={`${
          img.includes("vertical")
            ? isMobile
              ? "w-screen"
              : "max-h-[700px]"
            : isMobile
            ? "w-screen"
            : "max-w-[700px]"
        } w-auto h-auto object-contain`}
      />
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen relative">
      {/* Mobile: First Image Above Text */}
      <div className="lg:hidden px-4 py-8">
        {firstImage && renderImage(firstImage, 0, true, true)}
      </div>

      {/* Text Section */}
      <div className="max-w-lg mx-auto lg:ml-[10%] lg:mr-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-20 font-canela-light">
        <div className="lg:sticky lg:top-48">
          <div className="prose prose-zinc prose-lg">
            <div className="space-y-6 text-zinc-600">
              <p className="text-justify">
                <span className="font-canela-light-italic">
                  IMAGINARY DELUXE
                </span>{" "}
                is an imaginary (not real) deluxe (highest quality) project
                and/or product.
                <br />
                <br />
                Though{" "}
                <span className="font-canela-light-italic">
                  IMAGINARY DELUXE
                </span>{" "}
                is{" "}
                <span className="font-canela-light-italic">conceptually</span>{" "}
                not real, the project does create and disseminate real objects
                such as poems, books, illustrations, and clothing. in time it is
                hoped that the productive output of{" "}
                <span className="font-canela-light-italic">
                  IMAGINARY DELUXE
                </span>{" "}
                will come to be more aligned with the concept of the project
                itself: that is, less real, or preferably not real at all.
              </p>
            </div>
          </div>
          <p className="font-teranoptia text-5xl my-8 text-center">,</p>
          <div>
            <div className="flex flex-wrap">
              <p className="font-canela-light-italic">
                CONTACT<span className="mx-4">•</span>
              </p>
              <a
                href="mailto:hello@imaginarydeluxe.com"
                className="font-medium text-zinc-900 hover:text-zinc-500 underline underline-offset-4 decoration-zinc-300 hover:decoration-zinc-500 transition-all">
                hello@imaginarydeluxe.com
              </a>
            </div>
            <div className="flex flex-wrap">
              <p className="font-canela-light-italic">
                SUBSTACK<span className="mx-4">•</span>
              </p>
              <a
                href="mailto:hello@imaginarydeluxe.com"
                className="font-medium text-zinc-900 hover:text-zinc-500 underline underline-offset-4 decoration-zinc-300 hover:decoration-zinc-500 transition-all">
                i am an open door
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Images Section - Desktop: All images on right, Mobile: Other images below text */}
      <div className="flex-1 px-4 sm:px-6 lg:px-8 py-8 lg:py-20 overflow-x-hidden lg:-ml-8">
        <div className="space-y-4">
          {/* Desktop: Show all images, Mobile: Show only other images (first image already shown above) */}
          {sortedImages.map((img, index) => {
            // On mobile, skip first image (already shown above)
            if (index === 0) {
              return (
                <div key={index} className="hidden lg:block">
                  {renderImage(img, index, true, false)}
                </div>
              );
            }
            // On mobile, render without margins and with mobile sizing
            return (
              <div key={index}>
                <div className="lg:hidden">
                  {renderImage(img, index, false, true)}
                </div>
                <div className="hidden lg:block">
                  {renderImage(img, index, false, false)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
