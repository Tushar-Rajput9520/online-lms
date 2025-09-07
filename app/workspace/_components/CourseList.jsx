"use client"
import React, { useState } from 'react'
// If you're using Next.js, uncomment the below line
import Image from 'next/image'
import {Button }from "@/components/ui/button"
import { AddNewCourseDialog } from './AddNewCourseDialog'

function CourseList() {
  const [courseList, setCourseList] = useState([])

  return (  
    <div className='mt-5'>
      <h2 className="font-bold text-3xl">Course List</h2>

      {courseList.length === 0 ? (
        <div className='flex p-7 items-center justify-center flex-col border rounded-xl mt-2 bg-secondary'>
          {/* For normal React use <img>, for Next.js use <Image> */}
          <Image src="/Online.webp" alt="edu" width={140} height={140} />
          <h2 className='my-2 text-xl font-bold'>Look like you haven't created any courses yet.</h2>
          <AddNewCourseDialog>
          <Button >+Create your first course</Button>
          </AddNewCourseDialog>
        </div>
      ) : (
        <div>
          List of Courses
        </div>
      )}
    </div>
  )
}

export default CourseList
