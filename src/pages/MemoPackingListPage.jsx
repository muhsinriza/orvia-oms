import React, { useState, useRef } from 'react'
import { useToast } from '../components/ui/Toast'
import { ClipboardList, Plus, Trash2, Download, Loader2 } from 'lucide-react'

const today = () => new Date().toISOString().slice(0, 10)
const emptyRow = (product = '') => ({ product, size: '', boxes: '' })
const FIELDS = ['product', 'size', 'boxes']

// Memo Fruits: standalone manual packing list (nothing is saved)
export default function MemoPackingListPage() {
  const { showToast } = useToast()
  const [head, setHead] = useState({ buyer_name: '', buyer_address: '', parti_no: '', container_no: '', date: today() })
  const [rows, setRows] = useState([emptyRow()])
  const [busy, setBusy] = useState(false)
  const refs = useRef({})

  function setH(key, val) { setHead(h => ({ ...h, [key]: val })) }
  function setCell(i, key, val) {
    if (key === 'size') val = val.replace(/\D/g, '')
    setRows(prev => prev.map((r, idx) => idx === i ? { ...r, [key]: val } : r))
  }
  function addRow() { setRows(prev => [...prev, emptyRow(prev[prev.length - 1]?.product || '')]) }
  function removeRow(i) { setRows(prev => prev.length === 1 ? prev : prev.filter((_, idx) => idx !== i)) }
  function focusCell(i, f) { setTimeout(() => refs.current[`${i}_${f}`]?.focus(), 30) }

  function onKeyDown(e, i, f) {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (i < rows.length - 1) focusCell(i + 1, f)
      else { addRow(); focusCell(i + 1, f) }
    } else if (e.key === 'ArrowDown' && i < rows.length - 1) { e.preventDefault(); focusCell(i + 1, f) }
    else if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); focusCell(i - 1, f) }
  }

  const totalBoxes = rows.reduce((s, r) => s + (parseFloat(r.boxes) || 0), 0)

  async function generate() {
    if (!head.buyer_name.trim()) { showToast('Alıcı adı zorunludur', 'error'); return }
    if (!rows.some(r => parseFloat(r.boxes) > 0)) { showToast('En az bir satırda koli adedi girin', 'error'); return }
    setBusy(true)
    try {
      const res = await fetch('/api/pdf/packing-list-memo', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...head, rows }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'PDF oluşturulamadı' }))
        throw new Error(err.error || 'PDF oluşturulamadı')
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `PackingList_${(head.parti_no || head.container_no || 'Memo').trim().replace(/[^A-Za-z0-9 ._-]/g, '_')}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      showToast(e.message || 'PDF oluşturulamadı', 'error')
    } finally {
      setBusy(false)
    }
  }

  function reset() { setHead({ buyer_name: '', buyer_address: '', parti_no: '', container_no: '', date: today() }); setRows([emptyRow()]) }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <ClipboardList size={20} className="text-rose-600" />
          <h1 className="text-xl font-bold text-gray-900">Memo Packing List</h1>
        </div>
        <p className="text-xs text-gray-400 mt-1">
          Manuel packing list. Satıcı: Memo Fruits. Sistemden bağımsızdır, hiçbir şey kaydedilmez; sayfa kapanınca form temizlenir.
        </p>
      </div>

      <div className="card p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Alıcı Adı <span className="text-red-500">*</span></label>
          <input className="input" value={head.buyer_name} onChange={e => setH('buyer_name', e.target.value)} placeholder="Ör: Seasons Agro Sdn Bhd" />
        </div>
        <div>
          <label className="label">Alıcı Adresi</label>
          <textarea className="input" rows={2} value={head.buyer_address} onChange={e => setH('buyer_address', e.target.value)} />
        </div>
        <div>
          <label className="label">Konteyner No</label>
          <input className="input" value={head.container_no} onChange={e => setH('container_no', e.target.value)} placeholder="Ör: HLBU 9337851" />
        </div>
        <div>
          <label className="label">Parti No</label>
          <input className="input" value={head.parti_no} onChange={e => setH('parti_no', e.target.value)} placeholder="Ör: 15-13/PORT KLANG" />
        </div>
        <div>
          <label className="label">Tarih</label>
          <input type="date" className="input" value={head.date} onChange={e => setH('date', e.target.value)} />
        </div>
      </div>

      <div className="card p-5 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-bold text-gray-900">Paletler</h2>
          <span className="text-xs text-gray-400">Enter: alt satır · ↑ ↓: satır değiştir</span>
          <div className="ml-auto text-xs text-gray-500">
            Total Pallets: <strong className="text-gray-800">{rows.length}</strong> · Total Boxes: <strong className="text-gray-800">{totalBoxes.toFixed(0)}</strong>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse" style={{ minWidth: 520 }}>
            <thead>
              <tr className="text-xs font-semibold text-gray-500 tracking-wide text-left">
                <th className="pb-2 pr-2 w-14">PALLET NO</th>
                <th className="pb-2 px-1">ÜRÜN</th>
                <th className="pb-2 px-1 w-28">SIZE</th>
                <th className="pb-2 px-1 w-32 text-right">QUANTITY (KOLİ)</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td className="pr-2 text-sm text-gray-400 font-mono align-middle">{i + 1}</td>
                  <td className="px-1 pb-1.5">
                    <input ref={el => { refs.current[`${i}_0`] = el }} className="input" value={r.product}
                      onChange={e => setCell(i, 'product', e.target.value)} onKeyDown={e => onKeyDown(e, i, 0)}
                      onFocus={e => e.target.select()} placeholder="Ör: Granny Smith" />
                  </td>
                  <td className="px-1 pb-1.5">
                    <input ref={el => { refs.current[`${i}_1`] = el }} className="input" inputMode="numeric" value={r.size}
                      onChange={e => setCell(i, 'size', e.target.value)} onKeyDown={e => onKeyDown(e, i, 1)}
                      onFocus={e => e.target.select()} placeholder="198" />
                  </td>
                  <td className="px-1 pb-1.5">
                    <input ref={el => { refs.current[`${i}_2`] = el }} type="number" min="0" step="any" className="input text-right" value={r.boxes}
                      onChange={e => setCell(i, 'boxes', e.target.value)} onKeyDown={e => onKeyDown(e, i, 2)}
                      onFocus={e => e.target.select()} placeholder="56" />
                  </td>
                  <td className="pl-1 pb-1.5">
                    <button type="button" onClick={() => removeRow(i)} disabled={rows.length === 1}
                      className="p-2 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-20">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button type="button" className="btn-secondary flex items-center gap-2" onClick={() => { addRow(); focusCell(rows.length, 0) }} disabled={rows.length >= 60}>
          <Plus size={14} /> Satır Ekle
        </button>
      </div>

      <div className="flex justify-end gap-2">
        <button type="button" className="btn-secondary" onClick={reset} disabled={busy}>Temizle</button>
        <button type="button" className="btn-primary flex items-center gap-2" onClick={generate} disabled={busy}>
          {busy ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
          PDF Oluştur
        </button>
      </div>
    </div>
  )
}
