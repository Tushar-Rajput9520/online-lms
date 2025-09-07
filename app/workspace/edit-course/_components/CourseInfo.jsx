import { Clock, Book, TrendingUp, Settings } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useState } from "react";

function CourseInfo({ course }) {
  const courseName = course?.name;
  const courseDescription = course?.description;

  // ✅ Add loading state
  const [loading, setLoading] = useState(false);

  const handleGenerateContent = async () => {
  setLoading(true);
  try {
    const res = await axios.post("/api/generate-course-content", {
      courseJson: course?.courseJson,
      courseTitle: course?.name,
      courseId: course?.cid,
    });

    if (res.data.error) {
      alert(`❌ ${res.data.error}`);
      return;
    }

    console.log("Generated Content:", res.data.courseContent);
    alert("✅ Course content generated!");
  } catch (err) {
    console.error("Axios error:", err);
    alert("❌ Failed to generate content");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex flex-col-reverse md:flex-row gap-6 p-6 bg-white rounded-3xl shadow-xl transition-all duration-300 hover:shadow-2xl">

      {/* Left Side: Course Details */}
      <div className="flex-1 flex flex-col gap-5">
        <h2 className="font-extrabold text-3xl text-gray-900">
          {courseName || "Loading..."}
        </h2>
        <p className="line-clamp-3 text-gray-600 text-base">
          {courseDescription || "Description not available"}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
            <Clock className="text-blue-500 w-5 h-5"/>
            <div>
              <h3 className="font-semibold text-gray-700 text-sm">Duration</h3>
              <p className="text-gray-900 font-medium text-sm">
                {course?.duration || "N/A"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-100 to-green-50 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
            <Book className="text-green-500 w-5 h-5"/>
            <div>
              <h3 className="font-semibold text-gray-700 text-sm">Chapters</h3>
              <p className="text-gray-900 font-medium text-sm">
                {course?.courseJson?.chapters?.length || 0}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-red-100 to-red-50 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
            <TrendingUp className="text-red-500 w-5 h-5"/>
            <div>
              <h3 className="font-semibold text-gray-700 text-sm">Difficulty</h3>
              <p className="text-gray-900 font-medium text-sm">
                {course?.level || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="mt-4">
          <Button
            className="w-full sm:w-auto flex items-center gap-2 justify-center"
            onClick={handleGenerateContent}
            disabled={loading} // disable button while loading
          >
            <Settings className="w-4 h-4"/>
            {loading ? "Generating..." : "Generate Content"}
          </Button>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="w-full md:w-64 h-48 md:h-auto relative rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
        <span className="absolute top-3 left-3 bg-yellow-400 text-white font-bold text-xs px-2 py-1 rounded-full z-10">
          New
        </span>
        <Image
          src={course?.bannerImageUrl || "/default-banner.jpg"}
          alt="banner"
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
    </div>
  );
}

export default CourseInfo;
