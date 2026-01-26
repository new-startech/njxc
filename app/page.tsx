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
    'services-title': '资源与文档',
    'services-description': '奈境星辰提供的各种资源和文档，点击按钮切换查看内容',
    'loading-services': '正在加载内容...',
    'refresh': '刷新',
    'error-loading': '加载失败，请稍后重试',
    'try-again': '重试',
    'wechat-title': '关注奈境星辰公众号',
    'wechat-scan': '微信扫一扫',
    'wechat-description': '扫码关注获取最新信息',
    'loading-files': '正在加载文件列表...',
    'no-files': '暂无可用的HTML文件',
    'current-viewing': '当前查看',
    'file-error': '文件加载失败',
    'open-new-tab': '新标签页',
    'open-fullscreen': '全屏查看',
    'download-file': '下载',
    'view-raw': '查看源码',
    'document-actions': '文档操作',
    'file-operations': '文件操作',
    'send-intro-title': '获取奈境星辰简介',
    'send-intro-description': '填写您的邮箱，我们将向您发送详细的奈境星辰简介，包括服务内容、技术栈和联系方式',
    'email-placeholder': '请输入您的邮箱地址',
    'sending': '发送中...',
    'send-intro': '发送简介',
    'email-info': '我们将通过邮件向您发送详细的奈境星辰简介，邮件中包含了我们的服务内容、技术栈和联系方式。',
    'email-privacy': '您的邮箱仅用于发送简介，不会被用于其他用途或分享给第三方。',
    'get-intro': '获取简介'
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
    'services-title': 'Resources & Documents',
    'services-description': 'Various resources and documents provided by NJXC, click buttons to switch content',
    'loading-services': 'Loading content...',
    'refresh': 'Refresh',
    'error-loading': 'Failed to load, please try again later',
    'try-again': 'Try Again',
    'wechat-title': 'Follow NJXC WeChat Official Account',
    'wechat-scan': 'Scan with WeChat',
    'wechat-description': 'Scan QR code for latest information',
    'loading-files': 'Loading file list...',
    'no-files': 'No HTML files available',
    'current-viewing': 'Currently viewing',
    'file-error': 'File loading failed',
    'open-new-tab': 'New Tab',
    'open-fullscreen': 'Fullscreen',
    'download-file': 'Download',
    'view-raw': 'View Source',
    'document-actions': 'Document Actions',
    'file-operations': 'File Operations',
    'send-intro-title': 'Get NJXC Introduction',
    'send-intro-description': 'Fill in your email, and we will send you a detailed introduction to NJXC, including services, technology stack, and contact information',
    'email-placeholder': 'Please enter your email address',
    'sending': 'Sending...',
    'send-intro': 'Send Introduction',
    'email-info': 'We will send you a detailed introduction to NJXC via email, which includes our services, technology stack, and contact information.',
    'email-privacy': 'Your email will only be used to send the introduction and will not be used for other purposes or shared with third parties.',
    'get-intro': 'Get Introduction'
  }
}

// 定义文件类型
interface HtmlFile {
  name: string;
  filename: string;
  path: string;
}

export default function Home() {
  const [currentLang, setCurrentLang] = useState('zh-CN')
  const [showModal, setShowModal] = useState(false)
  const [htmlContent, setHtmlContent] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [htmlFiles, setHtmlFiles] = useState<HtmlFile[]>([])
  const [currentFileIndex, setCurrentFileIndex] = useState<number>(0)
  const [loadingFiles, setLoadingFiles] = useState<boolean>(true)
  const [rawSource, setRawSource] = useState<string>('')
  const [emailInput, setEmailInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [sendResult, setSendResult] = useState<{
    success: boolean
    message: string
  } | null>(null)

  // 1. 获取HTML文件列表
  useEffect(() => {
    const loadFilesList = async () => {
      try {
        setLoadingFiles(true)
        const response = await fetch('/api/html-files')
        const data = await response.json()
        
        if (data.success && data.files.length > 0) {
          setHtmlFiles(data.files)
          // 加载第一个文件的内容
          loadFileContent(data.files[0].filename)
          setCurrentFileIndex(0)
        } else {
          setHtmlFiles([])
          setError(t['no-files'])
        }
      } catch (err) {
        console.error('获取文件列表失败:', err)
        // 备用方案：使用硬编码列表
        const fallbackFiles = [
          { name: 'os', filename: 'os.html', path: '/os.html' }
        ]
        setHtmlFiles(fallbackFiles)
        loadFileContent('os.html')
        setCurrentFileIndex(0)
      } finally {
        setLoadingFiles(false)
      }
    }

    loadFilesList()
  }, [])

  // 2. 加载单个HTML文件内容
  const loadFileContent = async (filename: string) => {
    try {
      setLoading(true)
      setError(null)
      setRawSource('')
      
      const timestamp = Date.now()
      const response = await fetch(`/${filename}?t=${timestamp}`)
      
      if (!response.ok) {
        throw new Error(`HTTP错误! 状态码: ${response.status}`)
      }
      
      const html = await response.text()
      
      if (!html || html.trim().length === 0) {
        throw new Error('文件内容为空')
      }
      
      setHtmlContent(html)
      
    } catch (err) {
      console.error('加载HTML文件失败:', err)
      setError(t['file-error'])
      setHtmlContent('')
    } finally {
      setLoading(false)
    }
  }

  // 3. 切换文件
  const switchFile = (index: number) => {
    if (index >= 0 && index < htmlFiles.length) {
      setCurrentFileIndex(index)
      loadFileContent(htmlFiles[index].filename)
    }
  }

  // 4. 刷新当前文件
  const refreshContent = async () => {
    if (htmlFiles.length > 0) {
      await loadFileContent(htmlFiles[currentFileIndex].filename)
    }
  }

  // 5. 刷新文件列表
  const refreshFileList = async () => {
    try {
      setLoadingFiles(true)
      const timestamp = Date.now()
      const response = await fetch(`/api/html-files?t=${timestamp}`)
      const data = await response.json()
      
      if (data.success && data.files.length > 0) {
        const newFiles = data.files
        setHtmlFiles(newFiles)
        
        // 如果当前文件不在新列表中，切换到第一个文件
        const currentFileExists = newFiles.some(
          (file: HtmlFile) => file.filename === htmlFiles[currentFileIndex]?.filename
        )
        
        if (!currentFileExists && newFiles.length > 0) {
          setCurrentFileIndex(0)
          loadFileContent(newFiles[0].filename)
        }
      }
    } catch (err) {
      console.error('刷新文件列表失败:', err)
    } finally {
      setLoadingFiles(false)
    }
  }

  // 6. 打开新标签页
  const openInNewTab = () => {
    if (htmlFiles.length > 0) {
      window.open(`/${htmlFiles[currentFileIndex].filename}`, '_blank')
    }
  }

  // 7. 全屏查看
  const openFullscreen = () => {
    if (htmlFiles.length > 0) {
      const newWindow = window.open(`/${htmlFiles[currentFileIndex].filename}`, '_blank')
      if (newWindow) {
        setTimeout(() => {
          newWindow.focus()
        }, 100)
      }
    }
  }

  // 8. 下载文件
  const downloadFile = () => {
    if (htmlFiles.length > 0) {
      const link = document.createElement('a')
      link.href = `/${htmlFiles[currentFileIndex].filename}`
      link.download = htmlFiles[currentFileIndex].filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  // 9. 查看源码
  const viewSource = async () => {
    if (htmlFiles.length > 0) {
      try {
        const timestamp = Date.now()
        const response = await fetch(`/${htmlFiles[currentFileIndex].filename}?t=${timestamp}`)
        const source = await response.text()
        setRawSource(source)
        
        // 打开源码查看模态框
        const modal = document.getElementById('sourceModal')
        if (modal) {
          modal.classList.add('show')
          document.body.style.overflow = 'hidden'
        }
      } catch (err) {
        console.error('获取源码失败:', err)
      }
    }
  }

  // 10. 关闭源码模态框
  const closeSourceModal = () => {
    const modal = document.getElementById('sourceModal')
    if (modal) {
      modal.classList.remove('show')
      document.body.style.overflow = 'auto'
    }
    setRawSource('')
  }

  // 11. 发送简介邮件
  const sendIntroEmail = async () => {
    if (!emailInput.trim()) {
      setSendResult({
        success: false,
        message: '请输入邮箱地址'
      })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(emailInput)) {
      setSendResult({
        success: false,
        message: '请输入有效的邮箱地址'
      })
      return
    }

    try {
      setIsSending(true)
      setSendResult(null)

      const response = await fetch('/api/send-intro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: emailInput }),
      })

      const data = await response.json()

      if (data.success) {
        setSendResult({
          success: true,
          message: data.message || '简介已发送，请查收您的邮箱！'
        })
        setEmailInput('')
      } else {
        setSendResult({
          success: false,
          message: data.error || '发送失败，请稍后重试'
        })
      }
    } catch (error) {
      console.error('发送简介失败:', error)
      setSendResult({
        success: false,
        message: '网络错误，请稍后重试'
      })
    } finally {
      setIsSending(false)
    }
  }

  // 12. 切换语言
  const handleLanguageToggle = () => {
    const newLang = currentLang === 'zh-CN' ? 'en-US' : 'zh-CN'
    setCurrentLang(newLang)
    localStorage.setItem('lang', newLang)
  }

  // 13. 打开/关闭模态框
  const openModal = () => {
    setShowModal(true)
    document.body.style.overflow = 'hidden'
  }
  
  const closeModal = () => {
    setShowModal(false)
    document.body.style.overflow = 'auto'
  }

  const t = translations[currentLang as keyof typeof translations]

  return (
    <>
      <div className="container">
        {/* 头部内容 */}
        <header>
          <div className="logo-container">
            <img 
              src="/logo.png"
              alt="奈境星辰品牌标志"
              className="logo"
              onLoad={(e) => {
                const target = e.currentTarget as HTMLImageElement
                if (target) {
                  target.classList.add('loaded')
                }
              }}
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement
                console.error('Logo加载失败:', target.src)
                target.alt = '奈境星辰LOGO（图片加载失败）'
              }}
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

        {/* 动态HTML文件模块 */}
        <section className="services-section" id="services">
          <h2 className="section-title">{t['services-title']}</h2>
          <p className="section-description">{t['services-description']}</p>
          
          <div className="section-container services-container">
            {/* 统一的文件控制区域 */}
            <div className="file-controls">
              {/* 文件按钮组 */}
              {loadingFiles ? (
                <div className="file-loading">
                  <i className="fas fa-spinner fa-spin"></i> {t['loading-files']}
                </div>
              ) : htmlFiles.length > 0 ? (
                <div className="file-switcher">
                  <div className="file-switcher-header">
                    <h3>
                      <i className="fas fa-folder-open"></i>
                      {t['current-viewing']}: <strong>{htmlFiles[currentFileIndex]?.name}</strong>
                    </h3>
                  </div>
                  <div className="file-buttons">
                    {htmlFiles.map((file, index) => (
                      <button
                        key={file.filename}
                        className={`file-btn ${index === currentFileIndex ? 'active' : ''}`}
                        onClick={() => switchFile(index)}
                        title={file.name}
                      >
                        <i className={`fas ${index === currentFileIndex ? 'fa-eye' : 'fa-file'}`}></i>
                        {file.name}
                        {index === 0 && <span className="file-tag">默认</span>}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="no-files">
                  <i className="fas fa-folder-open"></i> {t['no-files']}
                </div>
              )}
              
              {/* 文档操作按钮 */}
              {htmlFiles.length > 0 && (
                <div className="document-actions">
                  <div className="actions-header">
                    <h3>
                      <i className="fas fa-cogs"></i>
                      {t['document-actions']}
                    </h3>
                  </div>
                  <div className="action-buttons">
                    <div className="action-group">
                      <h4>
                        <i className="fas fa-desktop"></i>
                        {t['file-operations']}
                      </h4>
                      <div className="action-group-buttons">
                        <button className="action-btn new-tab-btn" onClick={openInNewTab} title={t['open-new-tab']}>
                          <i className="fas fa-external-link-alt"></i>
                          <span>{t['open-new-tab']}</span>
                        </button>
                        <button className="action-btn fullscreen-btn" onClick={openFullscreen} title={t['open-fullscreen']}>
                          <i className="fas fa-expand"></i>
                          <span>{t['open-fullscreen']}</span>
                        </button>
                        <button className="action-btn download-btn" onClick={downloadFile} title={t['download-file']}>
                          <i className="fas fa-download"></i>
                          <span>{t['download-file']}</span>
                        </button>
                        <button className="action-btn source-btn" onClick={viewSource} title={t['view-raw']}>
                          <i className="fas fa-code"></i>
                          <span>{t['view-raw']}</span>
                        </button>
                      </div>
                    </div>
                    
                    <div className="action-group">
                      <h4>
                        <i className="fas fa-sync-alt"></i>
                        刷新控制
                      </h4>
                      <div className="action-group-buttons">
                        <button className="action-btn refresh-btn" onClick={refreshContent}>
                          <i className="fas fa-sync-alt"></i>
                          <span>{t['refresh']}</span>
                        </button>
                        <button className="action-btn list-btn" onClick={refreshFileList}>
                          <i className="fas fa-redo"></i>
                          <span>刷新列表</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* 内容显示区域 */}
            {loading ? (
              <div className="loading-container">
                <i className="fas fa-spinner fa-spin fa-2x"></i>
                <p>{t['loading-services']}</p>
              </div>
            ) : error ? (
              <div className="error-container">
                <i className="fas fa-exclamation-triangle fa-2x"></i>
                <p>{error}</p>
                <button className="control-btn" onClick={refreshContent}>
                  <i className="fas fa-redo"></i>{t['try-again']}
                </button>
              </div>
            ) : htmlContent ? (
              <div 
                className="services-content"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />
            ) : (
              <div className="empty-container">
                <i className="fas fa-file-alt fa-2x"></i>
                <p>暂无内容</p>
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

        {/* 发送简介模块 */}
        <section className="email-section" id="send-intro">
          <div className="section-container">
            <h2 className="section-title">{t['send-intro-title']}</h2>
            <p className="section-description">
              {t['send-intro-description']}
            </p>
            
            <div className="email-form-container">
              <div className="email-input-group">
                <div className="input-wrapper">
                  <i className="fas fa-envelope input-icon"></i>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder={t['email-placeholder']}
                    className="email-input"
                    disabled={isSending}
                  />
                </div>
                
                <button 
                  className={`send-btn ${isSending ? 'sending' : ''}`}
                  onClick={sendIntroEmail}
                  disabled={isSending}
                >
                  {isSending ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      {t['sending']}
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      {t['send-intro']}
                    </>
                  )}
                </button>
              </div>

              {sendResult && (
                <div className={`result-message ${sendResult.success ? 'success' : 'error'}`}>
                  <i className={`fas ${sendResult.success ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                  <span>{sendResult.message}</span>
                  <button 
                    className="close-result"
                    onClick={() => setSendResult(null)}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              )}

              <div className="email-note">
                <p>
                  <i className="fas fa-info-circle"></i>
                  {t['email-info']}
                </p>
                <p>
                  <i className="fas fa-shield-alt"></i>
                  {t['email-privacy']}
                </p>
              </div>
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
              <a href="#send-intro" className="footer-link">{t['get-intro']}</a>
              <a href="http://njxc.xyz" className="footer-link" target="_blank" rel="noopener noreferrer">{t['official-website']}</a>
              <a href="https://work.weixin.qq.com/kfid/kfc106a20ec7f3c1ba8" className="footer-link" target="_blank" rel="noopener noreferrer">{t['contact-btn']}</a>
              <a href="mailto:njxc@njxc.xyz" className="footer-link">{t['contact-email']}</a>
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

      {/* 服务协议模态框 */}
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

      {/* 源码查看模态框 */}
      <div id="sourceModal" className="modal source-modal" onClick={closeSourceModal}>
        <div className="modal-content source-content" onClick={(e) => e.stopPropagation()}>
          <span className="close-btn" onClick={closeSourceModal}>&times;</span>
          <h2>
            <i className="fas fa-code"></i>
            {htmlFiles[currentFileIndex]?.name} - 源码
          </h2>
          {rawSource ? (
            <pre className="source-code">
              <code>{rawSource}</code>
            </pre>
          ) : (
            <div className="loading-container">
              <i className="fas fa-spinner fa-spin fa-2x"></i>
              <p>正在加载源码...</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}