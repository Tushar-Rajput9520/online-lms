import React from "react";
import { Gift } from "lucide-react";

function ChapterTopicList({ course }) {
  const chapters = course?.courseJson?.chapters;

  if (!chapters?.length) return <p>No chapters found</p>;

  return (
    <div className="flex flex-col items-center mt-10">
      {chapters.map((chapter, chapterIndex) => (
        <div
          key={chapterIndex}
          className="flex flex-col items-center w-full mb-20"
        >
          {/* Chapter Card */}
          <div className="p-6 rounded-xl bg-purple-600 text-white w-full max-w-2xl text-center shadow-lg mb-8">
            <h2 className="font-semibold text-lg">
              Chapter {chapterIndex + 1}
            </h2>
            <h3 className="font-bold text-2xl mt-2">{chapter.chapterName}</h3>
            <div className="flex justify-between text-sm mt-2 px-4">
              <span>Duration: {chapter.duration || "N/A"}</span>
              <span>No. of Topics: {chapter?.topics?.length || 0}</span>
            </div>
          </div>

          {/* Topics Timeline */}
          <div className="relative flex flex-col items-center w-full max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-300"></div>

            {chapter?.topics?.map((topic, topicIndex) => (
              <div key={topicIndex} className="flex w-full items-center mb-10">
                {/* Left Side */}
                {topicIndex % 2 === 0 ? (
                  <div className="w-1/2 text-right pr-8">
                    <p className="text-gray-700">{topic}</p>
                  </div>
                ) : (
                  <div className="w-1/2"></div>
                )}

                {/* Circle in center */}
                <div className="bg-gray-300 rounded-full h-10 w-10 flex items-center justify-center font-bold text-gray-700 z-10">
                  {topicIndex + 1}
                </div>

                {/* Right Side */}
                {topicIndex % 2 === 1 ? (
                  <div className="w-1/2 text-left pl-8">
                    <p className="text-gray-700">{topic}</p>
                  </div>
                ) : (
                  <div className="w-1/2"></div>
                )}
              </div>
            ))}

            {/* 🎁 Gift Icon after last topic */}
            <Gift className="rounded-full bg-gray-300 h-14 w-14 text-gray-500 p-4 mt-6" />
          </div>
        </div>
      ))}

      {/* ✅ Finish Card */}
      <div className="p-6 rounded-xl bg-green-600 text-white w-full max-w-2xl text-center shadow-lg mt-10">
        <h2 className="font-bold text-xl">Finish</h2>
      </div>
    </div>
  );
}

export default ChapterTopicList;
