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
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
      position: 'relative',
      overflow: 'hidden',
      padding: '2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', 'Helvetica Neue', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    }}>
      {/* 全局样式 */}
      <style jsx global>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes digitFloat {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-10px) scale(1.1);
          }
        }
        
        @keyframes glitchAnim {
          0%, 7% {
            transform: translate(0);
          }
          2% {
            transform: translate(-2px, 2px);
          }
          4% {
            transform: translate(2px, -2px);
          }
          6% {
            transform: translate(0);
          }
        }
        
        .glitch-text {
          position: relative;
          animation: glitchAnim 5s infinite;
        }
        
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.8;
        }
        
        .glitch-text::before {
          animation: glitch1 0.4s infinite;
          color: #ff6b6b;
          z-index: -1;
        }
        
        .glitch-text::after {
          animation: glitch2 0.6s infinite;
          color: #51cf66;
          z-index: -2;
        }
        
        @keyframes glitch1 {
          0%, 100% {
            clip-path: inset(40% 0 61% 0);
            transform: translate(-2px, 2px);
          }
          50% {
            clip-path: inset(10% 0 85% 0);
            transform: translate(2px, -2px);
          }
        }
        
        @keyframes glitch2 {
          0%, 100% {
            clip-path: inset(80% 0 5% 0);
            transform: translate(-2px, 2px);
          }
          50% {
            clip-path: inset(5% 0 80% 0);
            transform: translate(2px, -2px);
          }
        }
        
        .dynamic-digit-0 { animation: digitFloat 3s ease-in-out infinite 0s; }
        .dynamic-digit-1 { animation: digitFloat 3s ease-in-out infinite 0.3s; }
        .dynamic-digit-2 { animation: digitFloat 3s ease-in-out infinite 0.6s; }
        
        .flowing-lines {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
        }
        
        .flowing-line {
          position: absolute;
          width: 1px;
          height: 200%;
          background: linear-gradient(to bottom, transparent 0%, var(--color, #0066cc) 15%, var(--color, #0066cc) 50%, transparent 100%);
          left: calc(var(--i, 0) * 12.5%);
          top: -50%;
          opacity: 0.3;
          animation: flowLine var(--duration, 20s) linear infinite;
          animation-delay: var(--delay, 0s);
        }
        
        @keyframes flowLine {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }
        
        .bouncing-balls {
          position: absolute;
          width: 100%;
          height: 100%;
          z-index: 0;
        }
        
        .bouncing-ball {
          position: absolute;
          width: var(--size, 30px);
          height: var(--size, 30px);
          background: var(--color, #0066cc);
          border-radius: 50%;
          opacity: 0.1;
          animation: bounceBall 4s ease-in-out infinite;
          animation-delay: calc(var(--i, 0) * 0.5s);
        }
        
        @keyframes bounceBall {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-100px) translateX(50px);
          }
          50% {
            transform: translateY(0) translateX(100px);
          }
          75% {
            transform: translateY(100px) translateX(50px);
          }
        }
        
        .button-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
          z-index: 1;
        }
        
        .magic-button:hover .button-glow {
          width: 200px;
          height: 200px;
        }
        
        .magic-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 102, 204, 0.4) !important;
        }
        
        .magic-button:active {
          transform: translateY(-1px) !important;
        }
        
        .nav-item:hover {
          background: #0066cc !important;
          color: white !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 4px 12px rgba(0, 102, 204, 0.2) !important;
        }
        
        @media (max-width: 768px) {
          .dynamic-404 {
            font-size: 5rem !important;
            padding: 0.5rem !important;
          }
          .glitch-text {
            font-size: 2rem !important;
          }
          .subtitle {
            font-size: 1rem !important;
          }
          .nav-item {
            min-width: 80px !important;
            padding: 0.8rem !important;
          }
          .nav-icon {
            font-size: 1.2rem !important;
          }
          .nav-label {
            font-size: 0.8rem !important;
          }
          .magic-button {
            padding: 0.8rem 2rem !important;
            font-size: 1rem !important;
          }
          .not-found-content {
            padding: 2rem 1.5rem !important;
          }
          .countdown-progress {
            padding: 1rem !important;
          }
        }
        
        @media (max-width: 480px) {
          .dynamic-404 {
            font-size: 4rem !important;
          }
          .glitch-text {
            font-size: 1.8rem !important;
          }
          .mini-nav {
            flex-direction: column !important;
            align-items: center !important;
          }
          .nav-item {
            width: 100% !important;
            max-width: 200px !important;
          }
        }
      `}</style>
      
      {/* 鼠标跟随光晕 */}
      <div 
        style={{
          position: 'fixed',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(0, 102, 204, 0.1) 0%, rgba(0, 102, 204, 0.05) 30%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 1,
          filter: 'blur(20px)',
          animation: 'pulseGlow 4s ease-in-out infinite',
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
      
      <div style={{
        position: 'relative',
        zIndex: 2,
        background: 'rgba(255, 255, 255, 0.9)',
        border: '1px solid rgba(0, 102, 204, 0.1)',
        borderRadius: '24px',
        padding: '3rem',
        maxWidth: '600px',
        width: '100%',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 102, 204, 0.1)',
        textAlign: 'center',
        animation: 'fadeInUp 0.8s ease-out',
        backdropFilter: 'blur(10px)'
      }}>
        {/* 动态404文字 */}
        <div style={{
          fontSize: '8rem',
          fontWeight: 800,
          marginBottom: '1rem',
          color: '#0066cc',
          lineHeight: 1,
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          padding: '1rem',
          background: 'linear-gradient(135deg, rgba(0, 102, 204, 0.05) 0%, rgba(0, 102, 204, 0.1) 100%)',
          borderRadius: '20px',
          marginBottom: '2rem'
        }}>
          {chars.map((char, index) => (
            <span 
              key={index} 
              className={`dynamic-digit-${index}`}
              data-char={char}
              style={{
                display: 'inline-block',
                textShadow: '0 4px 12px rgba(0, 102, 204, 0.2)'
              }}
            >
              {char}
            </span>
          ))}
        </div>
        
        {/* 标题 */}
        <h1 className="glitch-text" data-text="页面迷路了" style={{
          fontSize: '2.5rem',
          fontWeight: 700,
          marginBottom: '1.5rem',
          color: '#333',
          position: 'relative'
        }}>
          页面迷路了
        </h1>
        
        <p style={{
          fontSize: '1.1rem',
          lineHeight: 1.6,
          color: '#666',
          marginBottom: '2rem',
          maxWidth: '500px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          我们找不到你要找的页面，但找到了一个很棒的地方可以带你去
        </p>
        
        {/* 进度条 */}
        <div style={{
          background: 'rgba(0, 102, 204, 0.05)',
          borderRadius: '50px',
          padding: '1.5rem',
          marginBottom: '2rem',
          border: '1px solid rgba(0, 102, 204, 0.1)'
        }}>
          <div style={{
            height: '8px',
            background: 'rgba(0, 102, 204, 0.1)',
            borderRadius: '4px',
            overflow: 'hidden',
            marginBottom: '1rem'
          }}>
            <div 
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #0066cc 0%, #51cf66 50%, #ff6b6b 100%)',
                borderRadius: '4px',
                transition: 'width 1s ease',
                boxShadow: '0 0 10px rgba(0, 102, 204, 0.3)',
                width: `${(8 - countdown) / 8 * 100}%`
              }}
            />
          </div>
          <div style={{
            fontSize: '1rem',
            color: '#0066cc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
            <span style={{
              fontWeight: 700,
              fontSize: '1.2rem',
              background: 'linear-gradient(135deg, #0066cc, #51cf66)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>{countdown}</span>秒后自动跳转
          </div>
        </div>
        
        {/* 主要按钮 */}
        <div style={{ marginBottom: '2rem' }}>
          <Link 
            href="http://njxc.xyz" 
            className="magic-button"
            data-text="✨ 回到首页 ✨"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem 2.5rem',
              background: 'linear-gradient(135deg, #0066cc 0%, #004d99 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: 600,
              textDecoration: 'none',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0, 102, 204, 0.3)'
            }}
          >
            <span className="button-text">✨ 回到首页 ✨</span>
            <span className="button-glow" />
          </Link>
        </div>
        
        {/* 迷你导航 */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1.5rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          <a 
            href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" 
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem',
              background: 'rgba(255, 255, 255, 0.5)',
              border: '1px solid rgba(0, 102, 204, 0.1)',
              borderRadius: '16px',
              textDecoration: 'none',
              color: '#333',
              transition: 'all 0.3s ease',
              minWidth: '100px'
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>💬</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>联系客服</span>
          </a>
          <Link 
            href="mailto:njxc@njxc.xyz" 
            className="nav-item"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem',
              background: 'rgba(255, 255, 255, 0.5)',
              border: '1px solid rgba(0, 102, 204, 0.1)',
              borderRadius: '16px',
              textDecoration: 'none',
              color: '#333',
              transition: 'all 0.3s ease',
              minWidth: '100px'
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>📧</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>发邮件</span>
          </Link>
          <Link 
            href="http://njxc.xyz/#services" 
            className="nav-item"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem',
              background: 'rgba(255, 255, 255, 0.5)',
              border: '1px solid rgba(0, 102, 204, 0.1)',
              borderRadius: '16px',
              textDecoration: 'none',
              color: '#333',
              transition: 'all 0.3s ease',
              minWidth: '100px'
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>📚</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>看文档</span>
          </Link>
        </div>
        
        {/* 有趣的提示 */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            padding: '1rem',
            background: 'rgba(0, 102, 204, 0.05)',
            borderRadius: '12px',
            borderLeft: '4px solid #0066cc'
          }}>
            <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>💡</span>
            <span style={{ fontSize: '0.95rem', color: '#555' }}>试试刷新或者检查网址</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            padding: '1rem',
            background: 'rgba(0, 102, 204, 0.05)',
            borderRadius: '12px',
            borderLeft: '4px solid #51cf66'
          }}>
            <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>🎮</span>
            <span style={{ fontSize: '0.95rem', color: '#555' }}>移动鼠标看看效果</span>
          </div>
        </div>
        
        {/* 底部信息 */}
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid #dee2e6',
          color: '#666',
          fontSize: '0.9rem'
        }}>
          <p>
            返回 <a href="http://njxc.xyz" style={{
              color: '#0066cc',
              textDecoration: 'none',
              fontWeight: 600,
              transition: 'all 0.3s ease'
            }}>njxc.xyz</a>
          </p>
          <p style={{ marginTop: '0.5rem', opacity: 0.7 }}>© 2025 奈境星辰</p>
        </div>
      </div>
    </div>
  )
}