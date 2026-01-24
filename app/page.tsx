'use client'

import { useState, useEffect } from 'react'

// 多语言配置
const translations = {
  'zh-CN': {
    'slogan': '探索数字世界的无限可能',
    'contact-btn': '联系客服',
    'join-us': '加入我们',
    'contact-email': '联系邮箱',
    'terms': '服务协议',
    'copyright': '© 2025 奈境星辰 保留所有权利',
    'service-title': '服务协议',
    'services-title': '我们的服务',
    'join-title': '加入奈境星辰',
    'join-description': '我们正在寻找志同道合的伙伴，一起探索数字世界的无限可能。无论您是技术专家、创意人才还是行业新星，只要您有激情、有想法，都欢迎加入我们的团队！',
    'terms-content': `
      <p><strong>更新日期：2025年3月</strong></p>
      <h3>1. 服务范围</h3>
      <p>我们提供数字创新领域的专业服务，具体内容以双方签订的实际协议为准。</p>
      <h3>2. 知识产权</h3>
      <p>所有交付成果的知识产权归奈境星辰所有，客户获得指定范围的使用授权。</p>
      <h3>3. 保密条款</h3>
      <p>双方应对合作过程中获悉的商业秘密和技术信息承担永久保密义务。</p>
      <h3>4. 责任声明</h3>
      <p>因不可抗力导致的服务中断，我们将在能力范围内提供应急解决方案。</p>
      <h3>5. 使用规范</h3>
      <p>用户不得利用本服务从事任何违法活动或侵犯第三方权益的行为。</p>
      <h3>6. 协议变更</h3>
      <p>我们保留随时修改本协议条款的权利，修改后的协议将在官网公布后生效。</p>
    `,
    'sitemap-title': '站点地图',
    'official-website': '官方网站',
    'about-title': '关于我们',
    'about-content': '奈境星辰是一家专注于数字创新的工作室，致力于探索前沿技术与创意设计的融合。我们由一群热爱技术的年轻人组成，希望通过数字化的方式解决现实问题，创造更美好的未来体验。',
    'language-btn': 'English',
    'darkmode-btn': '明亮模式'
  },
  'en-US': {
    'slogan': 'Exploring Digital Possibilities',
    'contact-btn': 'Contact Support',
    'join-us': 'Join Us',
    'contact-email': 'Contact Email',
    'terms': 'Terms of Service',
    'copyright': '© 2025 NJXC. All Rights Reserved',
    'service-title': 'Terms of Service',
    'services-title': 'Our Services',
    'join-title': 'Join NJXC',
    'join-description': 'We are looking for like-minded partners to explore the infinite possibilities of the digital world together. Whether you are a technical expert, creative talent or industry rising star, as long as you have passion and ideas, you are welcome to join our team!',
    'terms-content': `
      <p><strong>Last Updated: March 2025</strong></p>
      <h3>1. Service Scope</h3>
      <p>We provide professional services in the field of digital innovation, subject to the actual agreement signed by both parties.</p>
      <h3>2. Intellectual Property</h3>
      <p>All intellectual property rights of deliverables belong to NJXC, and clients obtain specified usage rights.</p>
      <h3>3. Confidentiality</h3>
      <p>Both parties shall maintain permanent confidentiality of business secrets and technical information obtained during cooperation.</p>
      <h3>4. Liability Statement</h3>
      <p>For service interruptions caused by force majeure, we will provide contingency solutions within our capabilities.</p>
      <h3>5. Usage Guidelines</h3>
      <p>Users shall not use the service for any illegal activities or infringement of third-party rights.</p>
      <h3>6. Agreement Changes</h3>
      <p>We reserve the right to modify the terms of this agreement at any time, and the modified agreement will take effect after being published on the official website.</p>
    `,
    'sitemap-title': 'Site Map',
    'official-website': 'Official Website',
    'about-title': 'About Us',
    'about-content': 'NJXC is a digital innovation studio dedicated to exploring the integration of cutting-edge technology and creative design. We are a group of technology enthusiasts who aim to solve real-world problems through digital solutions and create better future experiences.',
    'language-btn': '中文',
    'darkmode-btn': 'Light Mode'
  }
}

// 服务图标
const serviceIcons = [
  'fa-rocket', 'fa-cloud', 'fa-code', 'fa-mobile-alt', 
  'fa-server', 'fa-chart-line', 'fa-lock', 'fa-paint-brush'
]

// 默认服务列表
const defaultServices = [
  '快喝水吧小程序 http://drink.njxc.xyz',
  '服务数据文件 http://njxc.xyz/i.txt',
  '官网备用链接 http://njxc.xyz'
]

export default function Home() {
  const [currentLang, setCurrentLang] = useState('zh-CN')
  const [currentTheme, setCurrentTheme] = useState('dark')
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // 初始化状态
    const savedLang = localStorage.getItem('lang') || 'zh-CN'
    const savedTheme = localStorage.getItem('theme') || 'dark'
    
    setCurrentLang(savedLang)
    setCurrentTheme(savedTheme)

    // 设置主题
    document.documentElement.setAttribute('data-theme', savedTheme === 'dark' ? '' : 'light')

    // 模拟进度条
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        return prev + Math.random() * 5
      })
    }, 100)

    // 滚动监听
    const handleScroll = () => {
      setShowBackToTop(window.pageYOffset > 300)
    }
    
    window.addEventListener('scroll', handleScroll)

    return () => {
      clearInterval(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // 切换语言
  const handleLanguageToggle = () => {
    const newLang = currentLang === 'zh-CN' ? 'en-US' : 'zh-CN'
    setCurrentLang(newLang)
    localStorage.setItem('lang', newLang)
  }

  // 切换主题
  const handleThemeToggle = () => {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
    setCurrentTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme === 'dark' ? '' : 'light')
  }

  // 返回顶部
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // 打开/关闭模态框
  const openModal = () => setShowModal(true)
  const closeModal = () => setShowModal(false)

  const t = translations[currentLang as keyof typeof translations]

  return (
    <>
      {/* 进度条 */}
      <div id="nprogress">
        <div className="bar" role="bar" style={{ width: `${progress}%` }}>
          <div className="peg"></div>
        </div>
      </div>

      {/* 返回顶部按钮 */}
      <div 
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`} 
        onClick={handleBackToTop}
      >
        <i className="fas fa-arrow-up"></i>
      </div>

      <div className="container">
        {/* 头部内容 */}
        <header>
          <div className="logo-container" data-aos="fade-up">
            <img 
              src="https://cdn.magicalapk.com/square/bcb805a7-751f-494d-b968-bb299c3e8c83.jpg"
              alt="奈境星辰品牌标志"
              className="logo"
              onLoad={(e) => {
                e.currentTarget.classList.add('loaded')
              }}
            />
          </div>
          <h1 data-aos="fade-up" data-aos-delay="100">奈境星辰</h1>
          <p className="subtitle" data-aos="fade-up" data-aos-delay="200">{t['slogan']}</p>
        </header>

        {/* 按钮组 */}
        <div className="button-group" data-aos="fade-up" data-aos-delay="300">
          <a href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" className="btn" target="_blank">
            <i className="fas fa-headset"></i>{t['contact-btn']}
          </a>
          <a href="#join-us" className="btn btn-primary">
            <i className="fas fa-user-plus"></i>{t['join-us']}
          </a>
        </div>

        {/* 加入我们 */}
        <section className="join-section" id="join-us" data-aos="fade-up">
          <h2 className="section-title">{t['join-title']}</h2>
          <div className="section-container">
            <p className="section-description">{t['join-description']}</p>
            <iframe 
              className="tally-form" 
              src="https://tally.so/embed/wL4kD1?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1"
              loading="lazy"
            ></iframe>
          </div>
        </section>

        {/* 服务区域 */}
        <section className="services-section" data-aos="fade-up" data-aos-delay="100">
          <h2 className="section-title">{t['services-title']}</h2>
          <div className="section-container">
            <div className="services-container">
              {defaultServices.map((line, index) => {
                const [name, url] = line.trim().split(/\s+/)
                if (!name || !url) return null
                
                const icon = serviceIcons[index % serviceIcons.length] || 'fa-cube'
                
                return (
                  <a 
                    key={index}
                    href={url.startsWith('http') ? url : `http://${url}`}
                    className="service-link"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className={`fas ${icon}`}></i>{name}
                  </a>
                )
              })}
            </div>
          </div>
        </section>
      </div>

      {/* 页脚 */}
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-section-title">{t['sitemap-title']}</h3>
            <div className="footer-links">
              <a href="#join-us" className="footer-link">{t['join-us']}</a>
              <a href="http://njxc.xyz" className="footer-link" target="_blank" rel="noopener noreferrer">{t['official-website']}</a>
              <a href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" className="footer-link" target="_blank" rel="noopener noreferrer">{t['contact-btn']}</a>
              <a href="mailto:ceo@startech7.top" className="footer-link">{t['contact-email']}</a>
              <a href="javascript:void(0)" onClick={openModal} className="footer-link">{t['terms']}</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3 className="footer-section-title">{t['services-title']}</h3>
            <div className="footer-links">
              <a href="http://drink.njxc.xyz" className="footer-link" target="_blank" rel="noopener noreferrer">快喝水吧小程序</a>
              <a href="http://njxc.xyz/i.txt" className="footer-link" target="_blank" rel="noopener noreferrer">服务数据文件</a>
              <a href="http://njxc.xyz" className="footer-link" target="_blank" rel="noopener noreferrer">官网备用链接</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3 className="footer-section-title">{t['about-title']}</h3>
            <p style={{ lineHeight: '1.7', marginBottom: '1rem' }}>{t['about-content']}</p>
          </div>
        </div>
        
        <div className="footer-controls">
          <button className="control-btn lang-btn" onClick={handleLanguageToggle}>
            <i className="fas fa-globe"></i>{t['language-btn']}
          </button>
          <button className="control-btn dark-mode-btn" onClick={handleThemeToggle}>
            <i className={currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'}></i>
            {currentTheme === 'dark' ? (currentLang === 'zh-CN' ? '明亮模式' : 'Light Mode') : 
             (currentLang === 'zh-CN' ? '暗黑模式' : 'Dark Mode')}
          </button>
        </div>
        
        <p className="copyright">{t['copyright']}</p>
      </footer>

      {/* 模态框 */}
      {showModal && (
        <div className="modal show" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={closeModal}>&times;</span>
            <h2>{t['service-title']}</h2>
            <div 
              className="terms-content" 
              dangerouslySetInnerHTML={{ __html: t['terms-content'] }}
            />
          </div>
        </div>
      )}
    </>
  )
}