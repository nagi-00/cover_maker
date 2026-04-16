import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const MATERIALS = [
  { id: 'smooth',    label: '스무스 가죽' },
  { id: 'saffiano',  label: '사피아노' },
  { id: 'linen',     label: '린넨/캔버스' },
  { id: 'velvet',    label: '벨벳' },
  { id: 'metallic',  label: '메탈릭' },
]

export const PATTERNS = [
  { id: null,         label: '없음' },
  { id: 'dots-sm',   label: '작은 도트' },
  { id: 'dots-lg',   label: '큰 도트' },
  { id: 'check',     label: '체크' },
  { id: 'stripes',   label: '스트라이프' },
]

export const HARDWARE_TYPES = [
  { id: 'round-clasp',  label: '둥근 클래스프' },
  { id: 'heart-lock',   label: '하트 자물쇠' },
  { id: 'strap',        label: '세로 스트랩' },
  { id: 'charm-clasp',  label: '참 클래스프' },
]

export const TEXT_EFFECTS = [
  { id: 'emboss',       label: '엠보싱' },
  { id: 'foil-gold',    label: '금박' },
  { id: 'foil-silver',  label: '은박' },
  { id: 'color',        label: '컬러' },
]

export const TEXT_FONTS = [
  { id: 'cormorant', label: 'Cormorant',  sample: 'My Diary' },
  { id: 'playfair',  label: 'Playfair',   sample: 'My Diary' },
  { id: 'montserrat',label: 'Montserrat', sample: 'MY DIARY' },
]

export const STICKER_TYPES = [
  { id: 'polaroid',   label: '폴라로이드', emoji: '📷' },
  { id: 'nametag',    label: '네임택',    emoji: '🏷️' },
  { id: 'tape-h',     label: '마스킹테이프(가로)', emoji: '📌' },
  { id: 'tape-d',     label: '마스킹테이프(대각)', emoji: '📌' },
  { id: 'stamp',      label: '우표',      emoji: '✉️' },
  { id: 'flower',     label: '드라이플라워', emoji: '🌸' },
]

const DEFAULT_STATE = {
  cover: {
    material: 'smooth',
    color: '#F2D0DC',
    finish: 'matte',       // matte | glossy
    pattern: null,
    patternColor: '#FFFFFF',
    patternOpacity: 0.35,
    stitch: true,
    stitchColor: '#E8B8C8',
    stitchOpacity: 0.55,
  },
  hardware: {
    type: 'round-clasp',
    metalColor: '#D4AF37',
    tabColor: null,        // null = same as cover color
  },
  text: {
    enabled: false,
    content: 'MY DIARY',
    font: 'cormorant',
    effect: 'emboss',
    color: '#D4AF37',
    x: 50,
    y: 65,
    size: 18,
    letterSpacing: 4,
    uppercase: false,
  },
  stickers: [],
}

const useCoverStore = create(
  persist(
    (set, get) => ({
      ...DEFAULT_STATE,

      updateCover: (updates) =>
        set((state) => ({ cover: { ...state.cover, ...updates } })),

      updateHardware: (updates) =>
        set((state) => ({ hardware: { ...state.hardware, ...updates } })),

      updateText: (updates) =>
        set((state) => ({ text: { ...state.text, ...updates } })),

      addSticker: (type) =>
        set((state) => ({
          stickers: [
            ...state.stickers,
            {
              id: `s_${Date.now()}`,
              type,
              x: 60 + Math.random() * 60,
              y: 60 + Math.random() * 80,
              rotation: Math.round((Math.random() - 0.5) * 20),
              scale: 1,
              color: '#FFFFFF',
              text: type === 'nametag' ? 'My Name' : '',
            },
          ],
        })),

      updateSticker: (id, updates) =>
        set((state) => ({
          stickers: state.stickers.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        })),

      removeSticker: (id) =>
        set((state) => ({
          stickers: state.stickers.filter((s) => s.id !== id),
        })),

      clearStickers: () => set({ stickers: [] }),

      reset: () => set(DEFAULT_STATE),

      // ── Share / Load ──
      getShareCode: () => {
        const { cover, hardware, text, stickers } = get()
        return btoa(
          encodeURIComponent(JSON.stringify({ cover, hardware, text, stickers }))
        )
      },

      loadFromCode: (code) => {
        try {
          const data = JSON.parse(decodeURIComponent(atob(code)))
          set({
            cover:    { ...DEFAULT_STATE.cover,    ...data.cover },
            hardware: { ...DEFAULT_STATE.hardware, ...data.hardware },
            text:     { ...DEFAULT_STATE.text,     ...data.text },
            stickers: Array.isArray(data.stickers) ? data.stickers : [],
          })
          return true
        } catch {
          return false
        }
      },
    }),
    {
      name: 'cover-maker-v1',
      version: 1,
    }
  )
)

export default useCoverStore
