'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

// 多语言配置
const translations = {
  'zh-CN': {
    'title': '页面未找到',
    'subtitle': '抱歉，您访问的页面不存在',
    'description': '可能是链接地址有误，或者页面已经被移除。',
    'backHome': '返回首页',
    'or': '或者',
    'contactSupport': '联系客服',
    'slogan': '探索数字世界的无限可能'
  },
  'en-US': {
    'title': 'Page Not Found',
    'subtitle': 'Sorry, the page you visited does not exist.',
    'description': 'The link may be incorrect or the page may have been removed.',
    'backHome': 'Back to Home',
    'or': 'or',
    'contactSupport': 'Contact Support',
    'slogan': 'Exploring Digital Possibilities'
  }
}

export default function NotFound() {
  const [currentLang, setCurrentLang] = useState('zh-CN')
  const [countdown, setCountdown] = useState(10)
  
  // 自动切换语言（基于浏览器语言或本地存储）
  useEffect(() => {
    const savedLang = localStorage.getItem('lang')
    const browserLang = navigator.language.startsWith('zh') ? 'zh-CN' : 'en-US'
    setCurrentLang(savedLang || browserLang)
  }, [])
  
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
  
  const t = translations[currentLang as keyof typeof translations]
  
  // 切换语言
  const toggleLanguage = () => {
    const newLang = currentLang === 'zh-CN' ? 'en-US' : 'zh-CN'
    setCurrentLang(newLang)
    localStorage.setItem('lang', newLang)
  }
  
  return (
    <div className="not-found-container">
      {/* 背景装饰元素 */}
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>
      
      <div className="not-found-content">
        {/* Logo */}
        <div className="logo-container">
          <img 
            src="/logo.png" 
            alt="奈境星辰" 
            className="logo"
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement
              target.style.display = 'none'
              target.nextElementSibling?.classList.remove('hidden')
            }}
          />
          <div className="logo-text hidden">
            <h1>奈境星辰</h1>
            <p>{t.slogan}</p>
          </div>
        </div>
        
        {/* 错误码 */}
        <div className="error-code">
          <span className="digit digit-1">4</span>
          <span className="digit digit-0">0</span>
          <span className="digit digit-4">4</span>
        </div>
        
        {/* 错误信息 */}
        <div className="error-message">
          <h2>{t.title}</h2>
          <p className="subtitle">{t.subtitle}</p>
          <p className="description">{t.description}</p>
          
          {/* 倒计时提示 */}
          <div className="countdown">
            <i className="fas fa-clock"></i>
            <span>{countdown}秒后自动跳转到首页</span>
          </div>
        </div>
        
        {/* 操作按钮 */}
        <div className="action-buttons">
          <Link href="http://njxc.xyz" className="btn btn-primary">
            <i className="fas fa-home"></i>
            {t.backHome}
          </Link>
          
          <span className="separator">{t.or}</span>
          
          <a 
            href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" 
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fas fa-headset"></i>
            {t.contactSupport}
          </a>
        </div>
        
        {/* 快速链接 */}
        <div className="quick-links">
          <h3>快速导航</h3>
          <div className="links-grid">
            <Link href="http://njxc.xyz" className="link-item">
              <i className="fas fa-globe"></i>
              <span>官方网站</span>
            </Link>
            <Link href="http://njxc.xyz/#join-us" className="link-item">
              <i className="fas fa-user-plus"></i>
              <span>加入我们</span>
            </Link>
            <Link href="http://njxc.xyz/#services" className="link-item">
              <i className="fas fa-file-alt"></i>
              <span>资源文档</span>
            </Link>
            <Link href="mailto:njxc@njxc.xyz" className="link-item">
              <i className="fas fa-envelope"></i>
              <span>联系邮箱</span>
            </Link>
          </div>
        </div>
        
        {/* 语言切换 */}
        <div className="language-switcher">
          <button 
            className="lang-btn" 
            onClick={toggleLanguage}
            title={currentLang === 'zh-CN' ? 'Switch to English' : '切换到中文'}
          >
            <i className="fas fa-globe"></i>
            <span>{currentLang === 'zh-CN' ? 'English' : '中文'}</span>
          </button>
        </div>
        
        {/* 页脚 */}
        <footer className="not-found-footer">
          <p className="copyright">© 2025 奈境星辰 保留所有权利</p>
          <p className="redirect-note">
            正在重定向到 <a href="http://njxc.xyz" className="redirect-link">http://njxc.xyz</a>
          </p>
        </footer>
      </div>
      
      {/* 动画粒子 */}
      <div className="particles-container">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="particle" style={{
            '--i': i,
            '--x': `${Math.random() * 100}%`,
            '--y': `${Math.random() * 100}%`,
          } as React.CSSProperties}></div>
        ))}
      </div>
    </div>
  )
}