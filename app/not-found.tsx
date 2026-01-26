'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import './not-found.css'

export default function NotFound() {
  const [countdown, setCountdown] = useState(8)
  
  // 生成随机数字位置
  const [numbers, setNumbers] = useState<Array<{num: string, top: number, left: number}>>([])
  const [gridCells, setGridCells] = useState(400)
  
  // 初始化浮动数字
  useEffect(() => {
    const newNumbers = Array.from({ length: 50 }).map(() => ({
      num: Math.random() > 0.5 ? '4' : Math.random() > 0.5 ? '0' : '4',
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 10
    }))
    setNumbers(newNumbers)
  }, [])
  
  // 初始化网格
  useEffect(() => {
    setGridCells(Math.floor(window.innerWidth / 30) * Math.floor(window.innerHeight / 30))
  }, [])
  
  // 倒计时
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
  
  return (
    <>
      {/* SVG滤镜用于发光效果 */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="glow">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </svg>
      
      <div className="not-found-container">
        {/* 扫描线 */}
        <div className="scan-line" />
        
        {/* 浮动数字背景 */}
        <div className="floating-numbers">
          {numbers.map((num, i) => (
            <div 
              key={i}
              className="floating-number"
              style={{
                top: `${num.top}%`,
                left: `${num.left}%`,
                animationDelay: `${num.delay}s`
              }}
            >
              {num.num}
            </div>
          ))}
        </div>
        
        {/* 数字网格 */}
        <div className="matrix-grid">
          {Array.from({ length: gridCells }).map((_, i) => (
            <div key={i} className="grid-cell" />
          ))}
        </div>
        
        <div className="not-found-content">
          {/* 动态404数字 */}
          <div className="dynamic-404">
            <div className="dynamic-digits">
              <div className="digit" data-number="4">4</div>
              <div className="digit" data-number="0">0</div>
              <div className="digit" data-number="4">4</div>
            </div>
          </div>
          
          {/* 数字翻牌器 */}
          <div className="flip-counter">
            <div className="flip-digit">0</div>
            <div className="flip-digit">0</div>
            <div className="flip-digit">0</div>
          </div>
          
          <h1 className="error-title">页面失踪了</h1>
          
          <p className="error-desc">
            看起来这个页面去参加了数字世界的探险<br />
            别担心，让我们把你带回安全的港湾
          </p>
          
          {/* 主要重定向按钮 */}
          <Link 
            href="http://njxc.xyz" 
            className="redirect-button"
          >
            <span>🚀 {countdown}秒后自动跳转 | 立即返回</span>
          </Link>
          
          {/* 快捷链接 */}
          <div className="quick-links">
            <a 
              href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" 
              target="_blank"
              rel="noopener noreferrer"
              className="quick-link"
            >
              <span className="link-icon">💬</span>
              <span className="link-label">联系客服</span>
            </a>
            
            <Link href="mailto:njxc@njxc.xyz" className="quick-link">
              <span className="link-icon">📧</span>
              <span className="link-label">发送邮件</span>
            </Link>
            
            <Link href="http://njxc.xyz/#services" className="quick-link">
              <span className="link-icon">📚</span>
              <span className="link-label">查看文档</span>
            </Link>
            
            <Link href="http://njxc.xyz/#join-us" className="quick-link">
              <span className="link-icon">✨</span>
              <span className="link-label">加入我们</span>
            </Link>
          </div>
          
          {/* 底部信息 */}
          <div style={{ marginTop: '40px', opacity: 0.7 }}>
            <p style={{ fontSize: '14px', marginBottom: '10px' }}>
              奈境星辰 · 探索数字世界的无限可能
            </p>
            <p style={{ fontSize: '12px' }}>
              即将重定向到 <a 
                href="http://njxc.xyz" 
                style={{ 
                  color: '#51cf66', 
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                njxc.xyz
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}