import React from 'react'

type Props = {
  title: string
  body: string
  href: string
}

export default function Card({ title, body, href }: Props) {
  return (
    <li className="link-card">
      <a href={href} className="block w-full text-white bg-[#23262d] rounded-lg px-6 py-4">
        <h2 className="m-0 text-xl font-semibold">
          {title} <span>→</span>
        </h2>
        <p className="mt-2 mb-0">{body}</p>
      </a>
    </li>
  )
}
