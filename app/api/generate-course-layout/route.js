import { currentUser } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { db } from "@/config/db";
import { coursesTable } from "@/config/schema";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";

// ------------------ PROMPT TEMPLATE ------------------
const PROMPT = `
Generate a Learning Course based on the following details. Make sure to include: 
- Course Name 
- Description 
- Category 
- Level 
- includeVideo (boolean) 
- noOfChapters (number) 
- Course Banner Image Prompt 
- Chapters (with chapterName, duration, and topics array)

Schema:
{
  "course": {
    "name": "string",
    "description": "string",
    "category": "string",
    "level": "string",
    "includeVideo": "boolean",
    "noOfChapters": "number",
    "bannerImagePrompt": "string",
    "chapters": [
      {
        "chapterName": "string",
        "duration": "string",
        "topics": ["string"]
      }
    ]
  }
}
`;

// ------------------ GET METHOD ------------------
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get("courseId");

    if (!courseId) {
      return NextResponse.json({ error: "Missing courseId" }, { status: 400 });
    }

    const course = await db.query.coursesTable.findFirst({
      where: (c, { eq }) => eq(c.cid, courseId),
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    return NextResponse.json(course);
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ------------------ POST METHOD ------------------
export async function POST(req) {
  try {
    const { courseId, ...formData } = await req.json();
    const user = await currentUser();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = PROMPT + "\nUser Input: " + JSON.stringify(formData);

    // --- Call Gemini ---
    const result = await model.generateContent(prompt);
    let text = result?.response?.text() || "";

    // --- Clean text ---
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
    console.log("RAW AI TEXT:", text);

    // --- Try parsing ---
    let jsonResp;
    try {
      jsonResp = JSON.parse(text);
    } catch (err) {
      console.error("JSON parsing failed:", err.message);
      return NextResponse.json(
        { error: "AI returned invalid JSON", raw: text },
        { status: 500 }
      );
    }

    const courseData = jsonResp.course;

    // --- Generate Image ---
    const imagePrompt =
      courseData?.bannerImagePrompt || "Modern course illustration";
    const bannerImageUrl = await GenerateImage(imagePrompt);

    // --- Save to DB ---
    const newCourseId = courseId || uuidv4();

    await db.insert(coursesTable).values({
      cid: newCourseId,
      name: courseData?.name || null,
      description: courseData?.description || null,
      category: courseData?.category || null,
      level: courseData?.level || null,
      includeVideo: courseData?.includeVideo ?? false,
      noOfChapters: courseData?.noOfChapters || 0,
      courseJson: courseData, // store full JSON
      userEmail: user?.primaryEmailAddress?.emailAddress || null,
      bannerImageUrl: bannerImageUrl || null,
    });

    return NextResponse.json({ success: true, courseId: newCourseId });
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error.message },
      { status: 500 }
    );
  }
}

// ------------------ HELPER: IMAGE GENERATION ------------------
const GenerateImage = async (ImagePrompt) => {
  const BASE_URL = "https://aigurulab.tech";
  try {
    const result = await axios.post(
      `${BASE_URL}/api/generate-image`,
      {
        width: 1024,
        height: 1024,
        input: ImagePrompt,
        model: "flux", // 'flux' optional
        aspectRatio: "16:9", // Only for Flux model
      },
      {
        headers: {
          "x-api-key": process?.env?.AI_GURU_LAB_API,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Generated Image:", result.data.image);
    return result.data.image;
  } catch (err) {
    console.error("Image Generation Failed:", err.message);
    return null;
  }
};
