import { useState, useRef } from 'react'
import useCoverStore from '../../store/useCoverStore'
import { downloadCoverPng, captureCoverDataUrl } from '../../utils/exportUtils'

export default function ExportPanel({ exportRef }) {
  const { getShareCode, loadFromCode, reset } = useCoverStore()
  const [shareCode, setShareCode] = useState('')
  const [importCode, setImportCode] = useState('')
  const [mockupUrl, setMockupUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [importResult, setImportResult] = useState(null)

  const handleDownload = async () => {
    if (!exportRef?.current) return
    setLoading(true)
    try {
      await downloadCoverPng(exportRef.current, 3)
    } finally {
      setLoading(false)
    }
  }

  const handleMockup = async () => {
    if (!exportRef?.current) return
    setLoading(true)
    try {
      const url = await captureCoverDataUrl(exportRef.current, 2)
      setMockupUrl(url)
    } finally {
      setLoading(false)
    }
  }

  const handleShare = () => {
    const code = getShareCode()
    setShareCode(code)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleImport = () => {
    const ok = loadFromCode(importCode.trim())
    setImportResult(ok ? 'success' : 'error')
    setTimeout(() => setImportResult(null), 3000)
    if (ok) setImportCode('')
  }

  const btnBase = {
    width: '100%',
    padding: '10px 16px',
    borderRadius: '8px',
    fontSize: '13px',
    fontFamily: 'Montserrat, sans-serif',
    letterSpacing: '0.5px',
    cursor: 'pointer',
    transition: 'all 0.15s',
    border: 'none',
  }

  return (
    <div className="space-y-4 px-1">

      {/* ── Download ── */}
      <section>
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">PNG 다운로드</p>
        <button
          onClick={handleDownload}
          disabled={loading}
          style={{
            ...btnBase,
            background: loading ? '#333' : 'linear-gradient(135deg, #D4AF37 0%, #b8960c 100%)',
            color: loading ? '#666' : '#1a1200',
            fontWeight: 600,
          }}
        >
          {loading ? '처리 중...' : '투명 배경 PNG로 저장'}
        </button>
        <p className="text-xs text-gray-600 mt-1">
          약 1200×1600px · Goodnotes 커버에 바로 사용 가능
        </p>
      </section>

      {/* ── Mockup preview ── */}
      <section>
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">목업 미리보기</p>
        <button
          onClick={handleMockup}
          disabled={loading}
          style={{
            ...btnBase,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: '#ccc',
          }}
        >
          목업 생성
        </button>

        {mockupUrl && (
          <div style={{ marginTop: '12px' }}>
            {/* Simulated desk/notebook mockup */}
            <div style={{
              background: 'linear-gradient(135deg, #2c2420 0%, #3a3030 100%)',
              borderRadius: '10px',
              padding: '20px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
            }}>
              {/* Desk shadow */}
              <div style={{
                position: 'absolute',
                bottom: '12px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '55%',
                height: '10px',
                background: 'rgba(0,0,0,0.4)',
                borderRadius: '50%',
                filter: 'blur(6px)',
              }} />
              <img
                src={mockupUrl}
                alt="Cover mockup"
                style={{
                  width: '50%',
                  borderRadius: '4px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                  position: 'relative',
                }}
              />
            </div>
            <a
              href={mockupUrl}
              download={`cover-mockup-${Date.now()}.png`}
              style={{
                display: 'block',
                textAlign: 'center',
                marginTop: '8px',
                fontSize: '11px',
                color: '#D4AF37',
                textDecoration: 'none',
                fontFamily: 'Montserrat, sans-serif',
              }}
            >
              목업 이미지 저장
            </a>
          </div>
        )}
      </section>

      {/* ── Share code ── */}
      <section>
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">디자인 공유</p>
        <button
          onClick={handleShare}
          style={{
            ...btnBase,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: '#ccc',
            marginBottom: '8px',
          }}
        >
          공유 코드 생성
        </button>

        {shareCode && (
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '6px',
            padding: '10px',
          }}>
            <p className="text-xs text-gray-500 mb-1">이 코드를 복사해 공유하세요:</p>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
              <textarea
                readOnly
                value={shareCode}
                rows={3}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  color: '#aaa',
                  fontSize: '9px',
                  fontFamily: 'monospace',
                  resize: 'none',
                  outline: 'none',
                  lineBreak: 'anywhere',
                }}
              />
              <button
                onClick={handleCopy}
                style={{
                  padding: '4px 8px',
                  borderRadius: '4px',
                  border: '1px solid rgba(212,175,55,0.4)',
                  background: copied ? 'rgba(212,175,55,0.15)' : 'transparent',
                  color: copied ? '#D4AF37' : '#888',
                  fontSize: '10px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontFamily: 'Montserrat, sans-serif',
                }}
              >
                {copied ? '복사됨!' : '복사'}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ── Import ── */}
      <section>
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">코드로 불러오기</p>
        <textarea
          value={importCode}
          onChange={(e) => setImportCode(e.target.value)}
          rows={3}
          placeholder="공유 코드를 붙여넣기 하세요..."
          style={{
            width: '100%',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '6px',
            padding: '8px',
            color: '#ccc',
            fontSize: '10px',
            fontFamily: 'monospace',
            resize: 'none',
            outline: 'none',
            marginBottom: '6px',
          }}
        />
        <button
          onClick={handleImport}
          disabled={!importCode.trim()}
          style={{
            ...btnBase,
            background: importCode.trim() ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: importCode.trim() ? '#ccc' : '#555',
          }}
        >
          불러오기
        </button>
        {importResult === 'success' && (
          <p style={{ color: '#6abf69', fontSize: '11px', marginTop: '4px', fontFamily: 'Montserrat,sans-serif' }}>
            디자인을 불러왔습니다!
          </p>
        )}
        {importResult === 'error' && (
          <p style={{ color: '#e05050', fontSize: '11px', marginTop: '4px', fontFamily: 'Montserrat,sans-serif' }}>
            유효하지 않은 코드입니다.
          </p>
        )}
      </section>

      {/* ── Reset ── */}
      <section style={{ paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <button
          onClick={() => { if (confirm('모든 설정을 초기화하시겠습니까?')) reset() }}
          style={{
            ...btnBase,
            background: 'transparent',
            border: '1px dashed rgba(200,80,80,0.25)',
            color: '#c05050',
          }}
        >
          초기화
        </button>
      </section>
    </div>
  )
}
