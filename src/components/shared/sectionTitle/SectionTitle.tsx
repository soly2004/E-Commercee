import React from 'react'

interface SectionTitleProps{
    title:string;
}

export default function SectionTitle({title}:SectionTitleProps) {
  return (
    <div>
    <h2 className="text-4xl font-bold mb-10 mt-10 relative pl-8 before:content-[''] before:w-2 before:h-10 before:bg-green-600 before:absolute before:top-1/2 before:left-0 before:-translate-y-1/2 before:rounded-sm">
  {title}
</h2>
    </div>
  )
}
