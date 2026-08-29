import React from 'react'

export type CardProjectsProps = {
    img: string
    title: string
    description: string
    skills: string[]
}

export const CardProjects = ({ img, title, description, skills }: CardProjectsProps) => {
  return (
    <div>

        <img src={img} alt={img} />
        <h2>{title}</h2>
        <p>{description}</p>
        <div>
            {skills.map((s, i) => (
                <span key={i}>{s}</span>
            ))}
        </div>
    </div>
  )
}
