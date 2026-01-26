'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function NotFound() {
  const [countdown, setCountdown] = useState(8)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  
  // 倒计时重定向
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      window.location.href = 'http://njxc.xyz'
    }
  }, [countdown])
  
  // 鼠标移动效果
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
  
  // 404字符动画
  const [chars, setChars] = useState(['4', '0', '4'])
  useEffect(() => {
    const interval = setInterval(() => {
      setChars(prev => {
        const newChars = [...prev]
        const randomIndex = Math.floor(Math.random() * 3)
        const randomChar = Math.random() > 0.5 ? 
          ['4', '0', '4'][Math.floor(Math.random() * 3)] : 
          ['⚡', '✨', '💫', '🌟', '🎯', '🌀'][Math.floor(Math.random() * 6)]
        newChars[randomIndex] = randomChar
        return newChars
      })
    }, 300)
    return () => clearInterval(interval)
  }, [])
  
  return (
    <div className="not-found-simple">
      {/* 鼠标跟随光晕 */}
      <div 
        className="mouse-glow"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      />
      
      {/* 流动背景线条 */}
      <div className="flowing-lines">
        {Array.from({ length: 8 }).map((_, i) => (
          <div 
            key={i} 
            className="flowing-line"
            style={{
              '--i': i,
              '--delay': `${i * 0.5}s`,
              '--duration': `${15 + i * 2}s`,
              '--color': i % 3 === 0 ? '#0066cc' : i % 3 === 1 ? '#51cf66' : '#ff6b6b'
            } as React.CSSProperties}
          />
        ))}
      </div>
      
      {/* 跳动的小球 */}
      <div className="bouncing-balls">
        {Array.from({ length: 5 }).map((_, i) => (
          <div 
            key={i} 
            className="bouncing-ball"
            style={{
              '--i': i,
              '--color': i % 3 === 0 ? '#0066cc' : i % 3 === 1 ? '#51cf66' : '#ff6b6b',
              '--size': `${20 + i * 10}px`
            } as React.CSSProperties}
          />
        ))}
      </div>
      
      <div className="not-found-simple-content">
        {/* 动态404文字 */}
        <div className="dynamic-404">
          {chars.map((char, index) => (
            <span 
              key={index} 
              className={`dynamic-digit digit-${index}`}
              data-char={char}
            >
              {char}
            </span>
          ))}
        </div>
        
        {/* 标题 */}
        <h1 className="glitch-text" data-text="页面迷路了">
          页面迷路了
        </h1>
        
        <p className="subtitle">
          我们找不到你要找的页面，但找到了一个很棒的地方可以带你去
        </p>
        
        {/* 进度条 */}
        <div className="countdown-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${(8 - countdown) / 8 * 100}%` }}
            />
          </div>
          <div className="countdown-text">
            <span className="countdown-number">{countdown}</span>秒后自动跳转
          </div>
        </div>
        
        {/* 主要按钮 */}
        <div className="main-actions">
          <Link 
            href="http://njxc.xyz" 
            className="magic-button"
            data-text="✨ 回到首页 ✨"
          >
            <span className="button-text">✨ 回到首页 ✨</span>
            <span className="button-glow" />
          </Link>
        </div>
        
        {/* 迷你导航 */}
        <div className="mini-nav">
          <a 
            href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" 
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item"
          >
            <span className="nav-icon">💬</span>
            <span className="nav-label">联系客服</span>
          </a>
          <Link href="mailto:njxc@njxc.xyz" className="nav-item">
            <span className="nav-icon">📧</span>
            <span className="nav-label">发邮件</span>
          </Link>
          <Link href="http://njxc.xyz/#services" className="nav-item">
            <span className="nav-icon">📚</span>
            <span className="nav-label">看文档</span>
          </Link>
        </div>
        
        {/* 有趣的提示 */}
        <div className="fun-tips">
          <div className="tip tip-1">
            <span className="tip-icon">💡</span>
            <span className="tip-text">试试刷新或者检查网址</span>
          </div>
          <div className="tip tip-2">
            <span className="tip-icon">🎮</span>
            <span className="tip-text">移动鼠标看看效果</span>
          </div>
        </div>
        
        {/* 底部信息 */}
        <div className="footer-info">
          <p>
            返回 <a href="http://njxc.xyz" className="website-link">njxc.xyz</a>
          </p>
          <p className="copyright">© 2025 奈境星辰</p>
        </div>
      </div>
    </div>
  )
}