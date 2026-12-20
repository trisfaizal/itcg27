'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';

export const SPEAKER_PHOTO_MAX_BYTES = 3 * 1024 * 1024;
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp'];

export function speakerInitials(name: string) {
  return (
    name
      .replace(/\b(Ir|Dr|Prof|M\.?T|S\.?T|M\.?Kom)\.?,?/gi, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join('') || 'IT'
  );
}

/** Upload speaker photo to /api/upload (folder=speakers). Returns the stored URL. */
export async function uploadSpeakerPhoto(file: File): Promise<string> {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('folder', 'speakers');
  const res = await fetch('/api/upload', { method: 'POST', body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) throw new Error(data.error || 'Gagal mengunggah foto pembicara.');
  return data.url as string;
}

/** Best-effort cleanup of a photo that was uploaded but whose session save failed. */
export async function discardUploadedSpeakerPhoto(url?: string | null) {
  if (!url) return;
  try {
    await fetch('/api/upload', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });
  } catch {
    // ignore
  }
}
interface Props {
  /** Photo already saved for this speaker ('' / null when none). */
  savedUrl?: string | null;
  /** Newly chosen file, not yet uploaded. */
  file: File | null;
  onFileChange: (file: File | null) => void;
  /** True when the admin removed the saved photo. */
  removed: boolean;
  onRemovedChange: (removed: boolean) => void;
  speakerName: string;
  disabled?: boolean;
}

export default function SpeakerPhotoField({
  savedUrl,
  file,
  onFileChange,
  removed,
  onRemovedChange,
  speakerName,
  disabled,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const shown = previewUrl || (!removed && savedUrl ? savedUrl : null);

  const handlePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    e.target.value = '';
    if (!picked) return;
    if (!ACCEPTED.includes(picked.type)) {
      setError('Format harus JPEG, PNG, atau WebP.');
      return;
    }
    if (picked.size > SPEAKER_PHOTO_MAX_BYTES) {
      setError('Ukuran foto maksimal 3MB.');
      return;
    }
    setError('');
    onFileChange(picked);
    onRemovedChange(false);
  };

  const handleRemove = () => {
    setError('');
    onFileChange(null);
    if (savedUrl) onRemovedChange(true);
  };

  return (
    <div>
      <label className="block text-xs font-heading font-bold text-itcg-navy mb-1">
        Foto Pembicara (Speaker Photo)
      </label>
      <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-itcg-navy">
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shown} alt={speakerName ? `Foto ${speakerName}` : 'Foto pembicara'} className="h-full w-full object-cover object-top" />
          ) : (
            <span className="flex h-full w-full items-center justify-center font-heading text-2xl font-black text-white" aria-label="Avatar default">
              {speakerInitials(speakerName)}
            </span>
          )}
          {previewUrl && (
            <span className="absolute inset-x-0 bottom-0 bg-itcg-blue px-1 py-0.5 text-center text-[9px] font-bold uppercase tracking-wider text-white">
              Pratinjau
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePick} className="hidden" disabled={disabled} />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-itcg-navy px-3 py-1.5 text-xs font-heading font-bold text-white transition-colors hover:bg-itcg-blue disabled:opacity-50"
            >
              <ImagePlus className="h-3.5 w-3.5" />
              {shown ? 'Ganti Foto' : 'Unggah Foto'}
            </button>
            {shown && (
              <button
                type="button"
                disabled={disabled}
                onClick={handleRemove}
                className="inline-flex items-center gap-1.5 rounded-lg border border-itcg-red/30 px-3 py-1.5 text-xs font-heading font-bold text-itcg-red transition-colors hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Hapus Foto
              </button>
            )}
          </div>
          <p className="mt-2 text-[11px] text-slate-500">JPEG, PNG, atau WebP. Maks. 3MB. Rasio 4:5 disarankan. Disimpan saat tombol simpan ditekan.</p>
          {error && <p className="mt-1 text-[11px] font-bold text-itcg-red" role="alert">{error}</p>}
        </div>
      </div>
    </div>
  );
}
