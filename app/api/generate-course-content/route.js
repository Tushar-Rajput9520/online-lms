import { NextResponse } from "next/server";
import { ai } from "@/lib/ai.js";

const PROMPT = `Depends on Chapter name and Topic, Generate detailed content. 
Schema:
{
  chapterName: string,
  topic: string,
  content: string
}
:User Input:`;

export async function POST(req) {
  try {
    const { courseJson, courseTitle, courseId } = await req.json();

    if (!courseJson?.chapters?.length) {
      return NextResponse.json({ error: "No chapters found" }, { status: 400 });
    }

    const model = ai.getGenerativeModel({ model: "gemini-2.0-flash" });
    const courseContent = [];

    for (const chapter of courseJson.chapters) {
      if (!chapter.topics?.length) continue;

      for (const topic of chapter.topics) {
        try {
          const contents = [
            {
              role: "user",
              parts: [
                {
                  text: `${PROMPT}\n\nCourse Title: ${courseTitle}\nChapter: ${chapter.chapterName}\nTopic: ${topic}`,
                },
              ],
            },
          ];

          const response = await model.generateContent({ contents });
          const rawText = response.response.candidates[0].content.parts[0].text;

          // ✅ Clean text and check if it looks like JSON
          const cleanedText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();

          let parsed;
          if (cleanedText.startsWith("{") && cleanedText.endsWith("}")) {
            try {
              parsed = JSON.parse(cleanedText);
            } catch {
              parsed = { chapterName: chapter.chapterName, topic, content: cleanedText };
            }
          } else {
            parsed = { chapterName: chapter.chapterName, topic, content: rawText };
          }

          courseContent.push(parsed);
        } catch (err) {
          console.error(`Error generating content for ${chapter.chapterName} - ${topic}`, err);
          courseContent.push({ chapterName: chapter.chapterName, topic, content: "Error generating content" });
        }
      }
    }

    console.log("Generated Course Content:", JSON.stringify(courseContent, null, 2));
    return NextResponse.json({ courseContent });
  } catch (err) {
    console.error("Error in API route:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
