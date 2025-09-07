"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import CourseInfo from "../_components/CourseInfo";
import ChapterTopicList from "../_components/ChapterTopicList";

export default function EditCoursePage() {
  const { courseId } = useParams();
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState(null);

  const GetCourseInfo = async () => {
    try {
      setLoading(true);
      const result = await axios.get("/api/courses?courseId=" + courseId);
      console.log("API result:", result.data); // 👈 Debugging
      setCourse(result.data);
    } catch (err) {
      console.error("Error fetching course:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("courseId:", courseId);
    GetCourseInfo();
  }, [courseId]);

  if (loading) return <p>Loading...</p>;
  if (!course) return <p>No course found</p>;

  return (
    <div className="flex flex-col gap-6">
      {/* Pass only the "course" JSON into CourseInfo */}
      <CourseInfo course={course.courseJson?.course || course} />

      {/* Pass the full course to ChapterTopicList (it extracts chapters inside) */}
      <ChapterTopicList course={course} />
    </div>
  );
}
