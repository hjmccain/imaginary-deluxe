import React, { useMemo } from "react";
import { getAboutContent } from "../lib/contentLoader";
import img1 from "../assets/about/1-000020640028.jpg";
import img2 from "../assets/about/2-000020630029.jpg";
import img3 from "../assets/about/3-000020630002.jpg";
import img4 from "../assets/about/4-vertical-000020630010.jpg";
import img5 from "../assets/about/5-000020630006.jpg";

const About: React.FC = () => {
  // const images = [img1, img2, img3, img4, img5];
  const images = import.meta.glob("/assets/about/*.{png,jpg,jpeg,svg}", {
    eager: true,
  });

  console.log(Object.values(images));

  // Generate random margin-left values (0-150px) for each image
  const imageMargins = useMemo(() => {
    return Object.values(images).map(() => Math.floor(Math.random() * 290)); // 0-150px
  }, []);

  return (
    <div className="flex min-h-screen relative">
      {/* Text Section - Sticky */}
      <div className="max-w-lg ml-[10%] px-4 sm:px-6 lg:px-8 py-20 font-canela-light">
        <div className="sticky top-48">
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

      {/* Images Section - Scrollable */}
      <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20 overflow-x-hidden -ml-8">
        <div className="space-y-4">
          {Object.values(images).map((obj, index) => {
            const img = (obj as any).default;
            console.log(img);

            return (
              <div
                key={index}
                className="block"
                style={{
                  marginLeft: `${index < 1 ? 0 : `${imageMargins[index]}px`}`,
                }}>
                <img
                  src={img}
                  alt={`About image ${index + 1}`}
                  className={`${
                    img.includes("vertical") ? "max-h-[700px]" : "max-w-[700px]"
                  } w-auto h-auto object-contain`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
