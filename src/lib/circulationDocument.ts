import { jsPDF } from 'jspdf'
import {
  circulationSteps,
  type CirculationReading,
  type CirculationResult,
} from '../constants/circulation.ts'

export type CirculationSheetInput = {
  name: string
  dateLabel: string
  answers: CirculationResult[]
  reading: CirculationReading
}

const WIDTH = 794
const HEIGHT = 1123
const SCALE = 2

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export async function renderCirculationSheet(input: CirculationSheetInput) {
  await document.fonts.load('700 28px Montserrat')
  await document.fonts.load('400 16px Inter')
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH * SCALE
  canvas.height = HEIGHT * SCALE
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Kanvas tidak tersedia')
  }
  ctx.scale(SCALE, SCALE)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  ctx.fillStyle = '#1f7a4d'
  ctx.fillRect(0, 0, WIDTH, 78)
  ctx.fillStyle = '#ffffff'
  ctx.font = '700 22px Montserrat, sans-serif'
  ctx.fillText('KINAKU', 40, 36)
  ctx.font = '400 14px Inter, sans-serif'
  ctx.fillText('Otot Kuat, Kaki Sehat', 40, 58)

  ctx.fillStyle = '#1b1f29'
  ctx.font = '700 22px Montserrat, sans-serif'
  ctx.fillText('Formulir Cek Sirkulasi Mandiri Kaki', 40, 116)
  ctx.font = '400 13px Inter, sans-serif'
  ctx.fillStyle = '#5c6570'
  const purpose = wrap(
    ctx,
    'Tujuan: mengevaluasi aliran darah ke kaki secara mandiri di rumah, terutama pada penderita diabetes.',
    WIDTH - 80,
  )
  purpose.forEach((line, index) => ctx.fillText(line, 40, 142 + index * 18))

  const metaY = 142 + purpose.length * 18 + 16
  ctx.fillStyle = '#f6f7f4'
  ctx.fillRect(40, metaY, WIDTH - 80, 48)
  ctx.fillStyle = '#1b1f29'
  ctx.font = '600 13px Inter, sans-serif'
  ctx.fillText(`Nama: ${input.name.trim() || 'Tidak diisi'}`, 56, metaY + 30)
  ctx.fillText(`Tanggal: ${input.dateLabel}`, 420, metaY + 30)

  let y = metaY + 72
  ctx.font = '700 12px Inter, sans-serif'
  ctx.fillStyle = '#5c6570'
  ctx.fillText('NO', 48, y)
  ctx.fillText('PEMERIKSAAN', 88, y)
  ctx.fillText('HASIL', 560, y)
  y += 10
  ctx.strokeStyle = '#e4e7e2'
  ctx.beginPath()
  ctx.moveTo(40, y)
  ctx.lineTo(WIDTH - 40, y)
  ctx.stroke()

  input.answers.forEach((answer, index) => {
    const step = circulationSteps[index]
    y += 16
    const rowTop = y - 12
    ctx.font = '700 14px Inter, sans-serif'
    ctx.fillStyle = '#1b1f29'
    ctx.fillText(String(index + 1), 50, y + 4)
    ctx.fillText(step.title, 88, y + 4)
    ctx.font = '400 12px Inter, sans-serif'
    ctx.fillStyle = '#5c6570'
    const instruction = wrap(ctx, step.instruction, 450)
    instruction.forEach((line, lineIndex) => ctx.fillText(line, 88, y + 24 + lineIndex * 16))
    const resultLabel = answer === 'normal' ? 'Normal' : 'Tidak normal'
    const resultDetail = answer === 'normal' ? step.normal : step.abnormal
    ctx.fillStyle = answer === 'normal' ? '#1f7a4d' : '#9f2d2d'
    ctx.font = '700 13px Inter, sans-serif'
    ctx.fillText(resultLabel, 560, y + 4)
    ctx.font = '400 11px Inter, sans-serif'
    const detailLines = wrap(ctx, resultDetail, 180)
    detailLines.forEach((line, lineIndex) => ctx.fillText(line, 560, y + 22 + lineIndex * 14))
    const rowHeight = Math.max(72, 36 + instruction.length * 16, 34 + detailLines.length * 14)
    y = rowTop + rowHeight
    ctx.strokeStyle = '#e4e7e2'
    ctx.beginPath()
    ctx.moveTo(40, y)
    ctx.lineTo(WIDTH - 40, y)
    ctx.stroke()
  })

  y += 28
  ctx.font = '400 13px Inter, sans-serif'
  const detail = wrap(ctx, input.reading.detail, WIDTH - 120)
  const blockHeight = 40 + detail.length * 18
  ctx.fillStyle = input.reading.tone === 'tinggi' ? '#9f2d2d' : '#1f7a4d'
  ctx.fillRect(40, y, 8, blockHeight)
  ctx.fillStyle = '#1b1f29'
  ctx.font = '700 16px Montserrat, sans-serif'
  ctx.fillText(input.reading.headline, 60, y + 22)
  ctx.font = '400 13px Inter, sans-serif'
  detail.forEach((line, index) => ctx.fillText(line, 60, y + 46 + index * 18))

  ctx.fillStyle = '#5c6570'
  ctx.font = '400 11px Inter, sans-serif'
  ctx.fillText('Hasil ini bukan diagnosis medis. Sumber: Formulir Cek Sirkulasi Mandiri Kaki, Kinaku.', 40, HEIGHT - 36)
  return canvas
}

export function downloadCirculationPng(canvas: HTMLCanvasElement, filename: string) {
  canvas.toBlob((blob) => {
    if (blob) downloadBlob(blob, filename)
  }, 'image/png')
}

export function downloadCirculationPdf(canvas: HTMLCanvasElement, filename: string) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 210, 297)
  pdf.save(filename)
}
