'use client'

import { useEffect } from 'react'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    // 强制HTTP访问
    if (typeof window !== 'undefined' && window.location.protocol === 'https:') {
      window.location.href = 'http:' + window.location.href.substring(window.location.protocol.length)
    }
    
    // 初始化主题
    const savedTheme = localStorage.getItem('theme') || 'dark'
    document.documentElement.setAttribute('data-theme', savedTheme === 'dark' ? '' : 'light')
    
    // 创建星空背景
    createStars()
    
    // 监听主题变化
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme') {
          setTimeout(createStars, 100)
        }
      })
    })
    
    observer.observe(document.documentElement, { attributes: true })
    
    return () => {
      observer.disconnect()
    }
  }, [])
  
  const createStars = () => {
    const starsContainer = document.querySelector('.stars')
    if (!starsContainer) return
    
    // 清空现有星星
    starsContainer.innerHTML = ''
    
    const starsCount = 200
    const cometCount = 3
    
    // 创建星星
    for (let i = 0; i < starsCount; i++) {
      const star = document.createElement('div')
      star.classList.add('star')
      
      const left = Math.random() * 100
      const top = Math.random() * 100
      const size = Math.random() * 3
      
      star.style.left = `${left}%`
      star.style.top = `${top}%`
      star.style.width = `${size}px`
      star.style.height = `${size}px`
      star.style.setProperty('--duration', `${Math.random() * 5 + 3}s`)
      star.style.setProperty('--delay', `${Math.random() * 5}s`)
      
      starsContainer.appendChild(star)
    }
    
    // 创建流星
    for (let i = 0; i < cometCount; i++) {
      setTimeout(() => {
        createComet()
        setInterval(createComet, 15000)
      }, i * 5000)
    }
  }
  
  const createComet = () => {
    const comet = document.createElement('div')
    comet.classList.add('comet')
    
    const top = Math.random() * 50
    const left = -20
    const angle = Math.random() * 20 - 10
    const length = Math.random() * 100 + 200
    
    comet.style.top = `${top}%`
    comet.style.left = `${left}%`
    comet.style.width = `${length}px`
    comet.style.setProperty('--angle', `${angle}deg`)
    comet.style.animationDuration = `${Math.random() * 3 + 5}s`
    
    const background = document.querySelector('.starry-background')
    if (background) {
      background.appendChild(comet)
      
      setTimeout(() => {
        if (comet.parentNode) {
          comet.remove()
        }
      }, 10000)
    }
  }
  
  return (
    <html lang="zh-CN">
      <head>
        <title>奈境星辰 | 数字未来探索者</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        {/* 星空背景 */}
        <div className="starry-background" id="starryBackground">
          <div className="stars"></div>
        </div>
        
        {children}
      </body>
    </html>
  )
}