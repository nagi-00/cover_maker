import html2canvas from 'html2canvas'

/**
 * Capture the cover element as a transparent-background PNG
 * and trigger a download.
 *
 * @param {HTMLElement} el   – the .cover-root element
 * @param {number}      scale – output scale (2 = 2× CSS pixels → ~1200px wide)
 */
export async function downloadCoverPng(el, scale = 3) {
  const canvas = await html2canvas(el, {
    backgroundColor: null,   // transparent
    scale,
    useCORS: true,
    allowTaint: true,
    logging: false,
  })

  const link = document.createElement('a')
  link.download = `diary-cover-${Date.now()}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

/**
 * Return a data-URL of the cover (for mockup preview).
 */
export async function captureCoverDataUrl(el, scale = 2) {
  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale,
    useCORS: true,
    logging: false,
  })
  return canvas.toDataURL('image/png')
}
