'use client'

import { useEffect } from 'react'

export default function NotFound() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = 'http://njxc.xyz'
    }, 3000)
    
    return () => clearTimeout(timer)
  }, [])
  
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      backgroundColor: '#f8f9fa',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        textAlign: 'center',
        maxWidth: '600px',
        padding: '40px',
        borderRadius: '16px',
        backgroundColor: 'white',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          fontSize: '120px',
          fontWeight: 900,
          color: '#0066cc',
          marginBottom: '20px',
          lineHeight: 1
        }}>
          404
        </div>
        
        <h1 style={{
          fontSize: '28px',
          color: '#333',
          marginBottom: '16px',
          fontWeight: 600
        }}>
          页面不存在
        </h1>
        
        <p style={{
          fontSize: '18px',
          color: '#666',
          marginBottom: '24px',
          lineHeight: 1.5
        }}>
          即将自动跳转到
          <a 
            href="http://njxc.xyz" 
            style={{
              color: '#0066cc',
              textDecoration: 'none',
              fontWeight: 600,
              marginLeft: '8px'
            }}
            onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'}
            onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}
          >
            奈境星辰官网
          </a>
        </p>
        
        <div style={{
          display: 'inline-block',
          padding: '8px 16px',
          backgroundColor: '#e9ecef',
          borderRadius: '20px',
          color: '#666',
          fontSize: '14px'
        }}>
          3秒后自动跳转
        </div>
      </div>
    </div>
  )
}