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
    'services-title': '我们的服务',
    'services-description': '奈境星辰提供全方位的数字解决方案，助力您的业务数字化转型',
    'loading-services': '正在加载服务信息...',
    'refresh': '刷新',
    'error-loading': '加载失败，请稍后重试',
    'try-again': '重试',
    'wechat-title': '关注奈境星辰公众号',
    'wechat-scan': '微信扫一扫',
    'wechat-description': '扫码关注获取最新信息'
  },
  'en-US': {
    'slogan': 'Exploring Digital Possibilities',
    'contact-btn': 'Contact Support',
    'join-us': 'Join Us',
    'contact-email': 'Contact Email',
    'terms': 'Terms of Service',
    'copyright': '© 2025 NJXC. All Rights Reserved',
    'service-title': 'Terms of Service',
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
    'services-title': 'Our Services',
    'services-description': 'NJXC provides comprehensive digital solutions to help your business digital transformation',
    'loading-services': 'Loading services information...',
    'refresh': 'Refresh',
    'error-loading': 'Failed to load, please try again later',
    'try-again': 'Try Again',
    'wechat-title': 'Follow NJXC WeChat Official Account',
    'wechat-scan': 'Scan with WeChat',
    'wechat-description': 'Scan QR code for latest information'
  }
}

export default function Home() {
  const [currentLang, setCurrentLang] = useState('zh-CN')
  const [showModal, setShowModal] = useState(false)
  const [osHtmlContent, setOsHtmlContent] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 加载os.html内容
  useEffect(() => {
    const loadOsHtml = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const timestamp = Date.now()
        const response = await fetch(`/os.html?t=${timestamp}`)
        
        if (!response.ok) {
          throw new Error(`HTTP错误! 状态码: ${response.status}`)
        }
        
        const html = await response.text()
        
        if (!html || html.trim().length === 0) {
          throw new Error('文件内容为空')
        }
        
        setOsHtmlContent(html)
        
      } catch (err) {
        console.error('加载os.html失败:', err)
        setError(t['error-loading'])
        setOsHtmlContent('')
      } finally {
        setLoading(false)
      }
    }

    loadOsHtml()
  }, [])

  // 切换语言
  const handleLanguageToggle = () => {
    const newLang = currentLang === 'zh-CN' ? 'en-US' : 'zh-CN'
    setCurrentLang(newLang)
    localStorage.setItem('lang', newLang)
  }

  // 打开/关闭模态框
  const openModal = () => {
    setShowModal(true)
    document.body.style.overflow = 'hidden'
  }
  
  const closeModal = () => {
    setShowModal(false)
    document.body.style.overflow = 'auto'
  }

  const t = translations[currentLang as keyof typeof translations]

  // 刷新服务内容
  const refreshServices = async () => {
    try {
      setLoading(true)
      setError(null)
      const timestamp = Date.now()
      const response = await fetch(`/os.html?t=${timestamp}`)
      if (!response.ok) throw new Error('刷新失败')
      const html = await response.text()
      setOsHtmlContent(html)
    } catch (err) {
      setError(t['error-loading'])
      setOsHtmlContent('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="container">
        {/* 头部内容 */}
        <header>
          <div className="logo-container">
            <img 
              src="https://cdn.magicalapk.com/square/bcb805a7-751f-494d-b968-bb299c3e8c83.jpg"
              alt="奈境星辰品牌标志"
              className="logo"
              onLoad={(e) => e.currentTarget.classList.add('loaded')}
            />
          </div>
          <h1>奈境星辰</h1>
          <p className="subtitle">{t['slogan']}</p>
        </header>

        {/* 按钮组 */}
        <div className="button-group">
          <a href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" className="btn" target="_blank" rel="noopener noreferrer">
            <i className="fas fa-headset"></i>{t['contact-btn']}
          </a>
          <a href="#join-us" className="btn btn-primary">
            <i className="fas fa-user-plus"></i>{t['join-us']}
          </a>
        </div>

        {/* 加入我们 */}
        <section className="join-section" id="join-us">
          <h2 className="section-title">{t['join-title']}</h2>
          <div className="section-container">
            <p className="section-description">{t['join-description']}</p>
            <iframe 
              className="tally-form" 
              src="https://tally.so/embed/wL4kD1?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1"
              title="加入我们表单"
              loading="lazy"
            ></iframe>
          </div>
        </section>

        {/* 服务模块 */}
        <section className="services-section" id="services">
          <h2 className="section-title">{t['services-title']}</h2>
          <p className="section-description">{t['services-description']}</p>
          
          <div className="section-container services-container">
            <div className="services-controls">
              <button className="control-btn" onClick={refreshServices}>
                <i className="fas fa-sync-alt"></i>{t['refresh']}
              </button>
            </div>
            
            {loading ? (
              <div className="loading-container">
                <i className="fas fa-spinner fa-spin fa-2x"></i>
                <p>{t['loading-services']}</p>
              </div>
            ) : error ? (
              <div className="error-container">
                <i className="fas fa-exclamation-triangle fa-2x"></i>
                <p>{error}</p>
                <button className="control-btn" onClick={refreshServices}>
                  <i className="fas fa-redo"></i>{t['try-again']}
                </button>
              </div>
            ) : osHtmlContent ? (
              <div 
                className="services-content"
                dangerouslySetInnerHTML={{ __html: osHtmlContent }}
              />
            ) : (
              <div className="empty-container">
                <i className="fas fa-file-alt fa-2x"></i>
                <p>暂无服务内容</p>
              </div>
            )}
          </div>
        </section>

        {/* 公众号二维码模块 */}
        <section className="qrcode-section">
          <div className="section-container">
            <h2 className="section-title">{t['wechat-title']}</h2>
            <div className="qrcode-container">
              <div className="qrcode-image-wrapper">
                <img 
                  src="https://cdn.magicalapk.com/square/86061276-4b4b-46b3-8c89-52520d599073.jpg" 
                  alt="奈境星辰公众号二维码"
                  className="qrcode-image"
                />
                <p className="qrcode-caption">{t['wechat-scan']}</p>
              </div>
              <p className="qrcode-description">{t['wechat-description']}</p>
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
              <a href="#services" className="footer-link">{t['services-title']}</a>
              <a href="http://njxc.xyz" className="footer-link" target="_blank" rel="noopener noreferrer">{t['official-website']}</a>
              <a href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" className="footer-link" target="_blank" rel="noopener noreferrer">{t['contact-btn']}</a>
              <a href="mailto:njxc@njxc.xyz" className="footer-link">{t['contact-email']}</a> {/* 这里已更新 */}
              <a href="javascript:void(0)" onClick={openModal} className="footer-link">{t['terms']}</a>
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