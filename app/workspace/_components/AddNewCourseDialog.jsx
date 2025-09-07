"use client";

import React, { useState } from "react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/navigation"; // ✅ FIXED
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2Icon, Sparkle } from "lucide-react";

export function AddNewCourseDialog({ children }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    courseName: "",
    courseDescription: "",
    numberOfChapters: "",
    includeVideo: false,
    difficultyLevel: "",
    category: "",
  });

  const router = useRouter();

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    const courseId = uuidv4(); // ✅ generate ID here
    try {
      const result = await axios.post("/api/generate-course-layout", {
        ...formData,
        courseId,
      });

      console.log("API Response:", result.data);

      // ✅ Redirect to edit-course page with generated courseId
      router.push('/workspace/edit-course/'+ result.data?.courseId);
    } catch (error) {
      console.error("Error creating course:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Course Using AI</DialogTitle>
          <DialogDescription asChild>
            <div className="flex flex-col gap-4 mt-3">
              <div>
                <label className="text-black">Course Name</label>
                <Input
                  placeholder="Course Name"
                  value={formData.courseName}
                  onChange={(e) =>
                    handleInputChange("courseName", e.target.value)
                  }
                  disabled={loading}
                />
              </div>

              <div>
                <label className="text-black">
                  Course Description (Optional)
                </label>
                <Textarea
                  placeholder="Course Description"
                  value={formData.courseDescription}
                  onChange={(e) =>
                    handleInputChange("courseDescription", e.target.value)
                  }
                  disabled={loading}
                />
              </div>

              <div>
                <label className="text-black">Number of Chapters</label>
                <Input
                  placeholder="Number of chapters"
                  type="number"
                  value={formData.numberOfChapters}
                  onChange={(e) =>
                    handleInputChange("numberOfChapters", e.target.value)
                  }
                  disabled={loading}
                />
              </div>

              <div className="flex gap-3 items-center">
                <label className="text-black">Include Video</label>
                <Switch
                  checked={formData.includeVideo}
                  onCheckedChange={(checked) =>
                    handleInputChange("includeVideo", checked)
                  }
                  disabled={loading}
                />
              </div>

              <div>
                <label className="text-black">Difficulty Level</label>
                <Select
                  value={formData.difficultyLevel}
                  onValueChange={(value) =>
                    handleInputChange("difficultyLevel", value)
                  }
                  disabled={loading}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Difficulty Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="advance">Advance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-black">Category</label>
                <Input
                  placeholder="Category (Separated by Comma)"
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  disabled={loading}
                />
              </div>

              <div className="mt-5">
                <Button
                  className="w-full"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2Icon className="animate-spin mr-2" />
                  ) : (
                    <Sparkle className="mr-2" />
                  )}
                  Generate Course
                </Button>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
