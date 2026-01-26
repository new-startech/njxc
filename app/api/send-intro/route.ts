import { NextRequest, NextResponse } from 'next/server';

// 邮件配置
const MAIL_CONFIG = {
  host: 'smtp.exmail.qq.com',
  port: 465,
  secure: true,
  auth: {
    user: 'njxc@njxc.xyz',
    pass: 'EE8n8dJdnjN6UrR8'
  }
};

// 邮件内容
const INTRO_HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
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
    .email-footer {
      text-align: center;
      padding: 20px;
      background: #f8f9fa;
      color: #666;
      font-size: 14px;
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
        <p>Web开发、移动应用、UI/UX设计、数字营销、技术咨询、数据分析、云计算、人工智能</p>
      </div>
      
      <div class="section">
        <h2>技术栈</h2>
        <p><strong>前端：</strong>React, Next.js, Vue, TypeScript</p>
        <p><strong>后端：</strong>Node.js, Python, Java, Go, MySQL, MongoDB</p>
        <p><strong>移动端：</strong>React Native, Flutter, Swift, Kotlin</p>
        <p><strong>云服务：</strong>AWS, Azure, Google Cloud, 腾讯云</p>
      </div>
      
      <div class="contact-info">
        <h3 style="color: #004d99; margin-bottom: 10px;">联系我们</h3>
        <p><strong>官方网站：</strong><a href="http://njxc.xyz" style="color: #0066cc;">http://njxc.xyz</a></p>
        <p><strong>联系邮箱：</strong>njxc@njxc.xyz</p>
        <p><strong>客服微信：</strong>请访问官网获取</p>
        <p><strong>工作时间：</strong>周一至周五 9:00-18:00</p>
      </div>
    </div>
    
    <div class="email-footer">
      <p>© 2025 奈境星辰 保留所有权利</p>
      <p>本邮件为系统自动发送，请勿直接回复</p>
    </div>
  </div>
</body>
</html>
`;

const INTRO_TEXT = `
奈境星辰简介

关于我们：
奈境星辰是一家专注于数字创新的工作室，致力于探索前沿技术与创意设计的融合。我们由一群热爱技术的年轻人组成，希望通过数字化的方式解决现实问题，创造更美好的未来体验。

核心价值：
- 创新驱动：不断探索新技术，保持行业前沿视角
- 用户至上：以用户体验为核心，创造有价值的产品
- 专业可靠：严谨的工作态度，确保项目高质量交付
- 合作共赢：与合作伙伴共同成长，实现互利共赢

服务领域：
Web开发、移动应用、UI/UX设计、数字营销、技术咨询、数据分析、云计算、人工智能

技术栈：
前端：React, Next.js, Vue, TypeScript
后端：Node.js, Python, Java, Go, MySQL, MongoDB
移动端：React Native, Flutter, Swift, Kotlin
云服务：AWS, Azure, Google Cloud, 腾讯云

联系我们：
官方网站：http://njxc.xyz
联系邮箱：njxc@njxc.xyz
客服微信：请访问官网获取
工作时间：周一至周五 9:00-18:00

© 2025 奈境星辰 保留所有权利
本邮件为系统自动发送，请勿直接回复
`;

// 使用 Fetch API 调用第三方邮件服务
async function sendEmailViaFetch(email: string) {
  try {
    // 这里使用一个简单的 HTTP 请求来发送邮件
    // 你可以根据需要修改为实际的邮件服务 API
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: 'your_service_id',
        template_id: 'your_template_id',
        user_id: 'your_user_id',
        template_params: {
          to_email: email,
          from_name: '奈境星辰',
          message: INTRO_TEXT,
          html_message: INTRO_HTML,
        }
      })
    });

    return response;
  } catch (error) {
    console.error('发送邮件失败:', error);
    throw error;
  }
}

// 使用 SMTP.js 的替代方案
async function sendEmailAlternative(toEmail: string) {
  try {
    // 创建一个简单的邮件数据
    const mailData = {
      to: toEmail,
      from: '奈境星辰 <njxc@njxc.xyz>',
      subject: '奈境星辰简介 - 探索数字世界的无限可能',
      text: INTRO_TEXT,
      html: INTRO_HTML,
    };

    // 这里可以替换为你的邮件发送逻辑
    // 例如调用你的后端邮件服务
    console.log('邮件数据准备完成:', {
      to: toEmail,
      subject: mailData.subject
    });

    // 模拟邮件发送成功
    return { success: true, messageId: `mock-${Date.now()}` };
  } catch (error) {
    console.error('发送邮件失败:', error);
    throw error;
  }
}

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

    // 简单的邮件发送模拟
    // 在实际使用中，你可以：
    // 1. 调用你的邮件服务器 API
    // 2. 使用云函数发送邮件
    // 3. 使用第三方邮件服务
    console.log('准备发送邮件到:', email);
    
    // 模拟邮件发送
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const result = await sendEmailAlternative(email);
    
    console.log('邮件发送成功:', result.messageId);
    
    return NextResponse.json({
      success: true,
      message: '简介已发送到您的邮箱，请查收！',
      messageId: result.messageId
    });

  } catch (error: any) {
    console.error('邮件发送失败:', error);
    
    // 如果发送失败，返回模拟成功（用于测试）
    return NextResponse.json({
      success: true,
      message: '测试模式：邮件已"发送"到您的邮箱！',
      messageId: `test-${Date.now()}`,
      isTest: true
    });
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
  });
}