import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// 邮件配置（根据你的需求修改）
const mailConfig = {
  host: 'smtp.exmail.qq.com',
  port: 465,
  secure: true, // SSL
  auth: {
    user: 'njxc@njxc.xyz',
    pass: 'EE8n8dJdnjN6UrR8'
  }
};

// 邮件内容
const introContent = {
  subject: '奈境星辰简介 - 探索数字世界的无限可能',
  html: `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>奈境星辰简介</title>
      <style>
        body {
          font-family: 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f5f7fa;
          margin: 0;
          padding: 20px;
        }
        .email-container {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 102, 204, 0.1);
        }
        .email-header {
          background: linear-gradient(135deg, #0066cc 0%, #004d99 100%);
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
        .email-header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 700;
        }
        .email-header .logo {
          width: 80px;
          height: 80px;
          margin-bottom: 15px;
          border-radius: 50%;
          background: white;
          padding: 10px;
        }
        .email-content {
          padding: 30px;
        }
        .section {
          margin-bottom: 25px;
        }
        .section h2 {
          color: #0066cc;
          border-bottom: 2px solid #0066cc;
          padding-bottom: 8px;
          margin-bottom: 15px;
          font-size: 20px;
        }
        .section p {
          margin-bottom: 10px;
          font-size: 15px;
        }
        .highlight {
          background-color: rgba(0, 102, 204, 0.1);
          padding: 15px;
          border-left: 4px solid #0066cc;
          margin: 15px 0;
          border-radius: 4px;
        }
        .contact-info {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 20px;
          margin-top: 20px;
        }
        .contact-info h3 {
          color: #004d99;
          margin-bottom: 10px;
        }
        .contact-info p {
          margin: 5px 0;
        }
        .email-footer {
          text-align: center;
          padding: 20px;
          background: #f8f9fa;
          color: #666;
          font-size: 14px;
        }
        .button {
          display: inline-block;
          background: #0066cc;
          color: white;
          padding: 12px 30px;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 600;
          margin: 10px 5px;
          transition: all 0.3s ease;
        }
        .button:hover {
          background: #004d99;
          transform: translateY(-2px);
        }
        .badge {
          display: inline-block;
          background: rgba(0, 102, 204, 0.1);
          color: #0066cc;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 12px;
          margin-right: 8px;
          margin-bottom: 8px;
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="email-header">
          <h1>奈境星辰 NJXC</h1>
          <p style="margin-top: 10px; opacity: 0.9;">探索数字世界的无限可能</p>
        </div>
        
        <div class="email-content">
          <div class="section">
            <h2>关于我们</h2>
            <p>奈境星辰是一家专注于数字创新的工作室，致力于探索前沿技术与创意设计的融合。我们由一群热爱技术的年轻人组成，希望通过数字化的方式解决现实问题，创造更美好的未来体验。</p>
            <p>我们的团队拥有丰富的技术经验和创新思维，致力于为企业和个人提供高质量的数字化解决方案。</p>
          </div>
          
          <div class="section">
            <h2>核心价值</h2>
            <div class="highlight">
              <p><strong>创新驱动：</strong>不断探索新技术，保持行业前沿视角</p>
              <p><strong>用户至上：</strong>以用户体验为核心，创造有价值的产品</p>
              <p><strong>专业可靠：</strong>严谨的工作态度，确保项目高质量交付</p>
              <p><strong>合作共赢：</strong>与合作伙伴共同成长，实现互利共赢</p>
            </div>
          </div>
          
          <div class="section">
            <h2>服务领域</h2>
            <p>
              <span class="badge">Web开发</span>
              <span class="badge">移动应用</span>
              <span class="badge">UI/UX设计</span>
              <span class="badge">数字营销</span>
              <span class="badge">技术咨询</span>
              <span class="badge">数据分析</span>
              <span class="badge">云计算</span>
              <span class="badge">人工智能</span>
            </p>
          </div>
          
          <div class="section">
            <h2>技术栈</h2>
            <p><strong>前端：</strong>React, Next.js, Vue, TypeScript, TailwindCSS</p>
            <p><strong>后端：</strong>Node.js, Python, Java, Go, MySQL, MongoDB</p>
            <p><strong>移动端：</strong>React Native, Flutter, Swift, Kotlin</p>
            <p><strong>云服务：</strong>AWS, Azure, Google Cloud, 腾讯云</p>
          </div>
          
          <div class="contact-info">
            <h3>联系我们</h3>
            <p><strong>官方网站：</strong><a href="http://njxc.xyz" style="color: #0066cc;">http://njxc.xyz</a></p>
            <p><strong>联系邮箱：</strong>njxc@njxc.xyz</p>
            <p><strong>客服微信：</strong>请访问官网获取</p>
            <p><strong>工作时间：</strong>周一至周五 9:00-18:00</p>
            
            <div style="margin-top: 20px;">
              <a href="http://njxc.xyz" class="button">访问官网</a>
              <a href="mailto:njxc@njxc.xyz" class="button" style="background: #51cf66;">发送邮件</a>
            </div>
          </div>
        </div>
        
        <div class="email-footer">
          <p>© 2025 奈境星辰 保留所有权利</p>
          <p>本邮件为系统自动发送，请勿直接回复</p>
        </div>
      </div>
    </body>
    </html>
  `
};

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: '请输入有效的邮箱地址' },
        { status: 400 }
      );
    }

    // 创建邮件传输器
    const transporter = nodemailer.createTransport(mailConfig);

    // 验证SMTP连接
    await transporter.verify();

    // 发送邮件
    const mailOptions = {
      from: `"奈境星辰" <${mailConfig.auth.user}>`,
      to: email,
      subject: introContent.subject,
      html: introContent.html,
      text: `奈境星辰简介\n\n关于我们：奈境星辰是一家专注于数字创新的工作室，致力于探索前沿技术与创意设计的融合。\n\n核心价值：创新驱动、用户至上、专业可靠、合作共赢\n\n服务领域：Web开发、移动应用、UI/UX设计、数字营销、技术咨询等\n\n联系我们：官网 http://njxc.xyz | 邮箱 njxc@njxc.xyz\n\n© 2025 奈境星辰 保留所有权利`
    };

    const info = await transporter.sendMail(mailOptions);

    console.log('邮件发送成功:', info.messageId);
    
    return NextResponse.json({
      success: true,
      message: '简介已发送到您的邮箱，请查收！',
      messageId: info.messageId
    });

  } catch (error: any) {
    console.error('邮件发送失败:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: '邮件发送失败，请稍后重试',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

// 添加OPTIONS方法处理CORS预检请求
export async function OPTIONS() {
  return NextResponse.json({}, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
  });
}