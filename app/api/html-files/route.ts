import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

// 定义返回的文件信息类型
interface FileInfo {
  name: string
  filename: string
  path: string
  size: number
  modified: Date
}

export async function GET(request: Request) {
  try {
    // 获取查询参数
    const { searchParams } = new URL(request.url)
    const refresh = searchParams.get('refresh')
    
    // 获取项目根目录
    const projectRoot = process.cwd()
    const publicDir = path.join(projectRoot, 'public')
    
    console.log('正在读取目录:', publicDir)
    
    // 检查目录是否存在
    if (!fs.existsSync(publicDir)) {
      return NextResponse.json({
        success: false,
        error: 'public目录不存在',
        files: []
      }, { status: 404 })
    }
    
    // 读取目录下所有文件
    const allFiles = fs.readdirSync(publicDir)
    
    console.log('找到的文件:', allFiles)
    
    // 过滤出 .html 文件（排除index.html）
    const htmlFiles = allFiles
      .filter(file => {
        const isHtml = file.endsWith('.html') || file.endsWith('.htm')
        const isNotIndex = file !== 'index.html'
        const isNotSystemFile = !file.startsWith('.')
        return isHtml && isNotIndex && isNotSystemFile
      })
      .map(file => {
        const filePath = path.join(publicDir, file)
        const stats = fs.statSync(filePath)
        
        return {
          name: file.replace(/\.html?$/i, ''), // 移除扩展名
          filename: file,
          path: `/${file}`,
          size: stats.size,
          modified: stats.mtime,
          sizeFormatted: formatFileSize(stats.size)
        } as FileInfo
      })
      .sort((a, b) => a.name.localeCompare(b.name)) // 按名称排序
    
    console.log('HTML文件列表:', htmlFiles.map(f => f.filename))
    
    return NextResponse.json({
      success: true,
      count: htmlFiles.length,
      files: htmlFiles,
      timestamp: new Date().toISOString()
    })
    
  } catch (error) {
    console.error('读取HTML文件失败:', error)
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : '未知错误',
      files: []
    }, { status: 500 })
  }
}

// 格式化文件大小
function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}