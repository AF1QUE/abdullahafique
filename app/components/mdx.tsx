import Link from 'next/link'
import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { highlight } from 'sugar-high'
import type { ComponentProps, ReactNode } from 'react'

function Table({ data }: { data: { headers: ReactNode[]; rows: ReactNode[][] } }) {
  let headers = data.headers.map((header, index) => (
    <th key={index}>{header}</th>
  ))
  let rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ))

  return (
    <table>
      <thead>
        <tr>{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

function CustomLink({ href, ...props }: ComponentProps<'a'>) {
  if (href?.startsWith('/') && !href.startsWith('//')) {
    return <Link href={href} {...props} />
  }

  return <a href={href} {...props} />
}

function RoundedImage({ alt, ...props }: ComponentProps<typeof Image>) {
  return <Image className="rounded-lg" {...props} alt={alt} />
}

function Code({ children, ...props }: ComponentProps<'code'>) {
  if (typeof children !== 'string') return <code {...props}>{children}</code>

  return <code {...props} dangerouslySetInnerHTML={{ __html: highlight(children) }} />
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim() // Remove whitespace from both ends of a string
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/&/g, '-and-') // Replace & with 'and'
    .replace(/[^\w\-]+/g, '') // Remove all non-word characters except for -
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
}

function createHeading(Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') {
  const Heading = ({ children, ...props }: ComponentProps<'h2'>) => {
    const slug = typeof children === 'string' ? slugify(children) : ''
    return (
      <Tag id={slug || undefined} {...props}>
        {children}
        {slug && <a href={`#${slug}`} className="anchor" aria-label={`Link to ${children}`} />}
      </Tag>
    )
  }

  Heading.displayName = `Heading(${Tag})`

  return Heading
}

const components = {
  h1: createHeading('h1'),
  h2: createHeading('h2'),
  h3: createHeading('h3'),
  h4: createHeading('h4'),
  h5: createHeading('h5'),
  h6: createHeading('h6'),
  Image: RoundedImage,
  a: CustomLink,
  code: Code,
  Table,
}

export function CustomMDX(props: ComponentProps<typeof MDXRemote>) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  )
}
