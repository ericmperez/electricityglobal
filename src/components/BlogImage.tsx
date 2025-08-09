'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'

interface BlogImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
}

export default function BlogImage({ 
  src, 
  alt, 
  width = 800, 
  height = 400, 
  className = "",
  priority = false 
}: BlogImageProps) {
  const [imageError, setImageError] = useState(false)

  // Generate a placeholder gradient based on the alt text
  const generateGradient = (text: string) => {
    const colors = [
      'from-green-100 to-blue-100',
      'from-blue-100 to-purple-100',
      'from-purple-100 to-pink-100',
      'from-pink-100 to-red-100',
      'from-red-100 to-orange-100',
      'from-orange-100 to-yellow-100',
      'from-yellow-100 to-green-100'
    ]
    
    const hash = text.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    
    return colors[Math.abs(hash) % colors.length]
  }

  if (imageError || !src || src === '') {
    return (
      <div className={`relative bg-gradient-to-br ${generateGradient(alt)} ${className}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-sm text-gray-600 font-medium">{alt}</p>
            <p className="text-xs text-gray-500 mt-1">Image placeholder</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="w-full h-full object-cover"
        priority={priority}
        onError={() => setImageError(true)}
      />
    </div>
  )
}



