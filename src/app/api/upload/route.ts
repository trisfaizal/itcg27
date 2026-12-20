import { NextRequest, NextResponse } from 'next/server';
import { isUserAuthenticated } from '@/lib/auth';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { removeSpeakerPhotoFileIfUnused } from '@/lib/speakerPhoto';

const ALLOWED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.svg'];
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const SPEAKER_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp'];
const SPEAKER_MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB
const SPEAKER_MAX_DIMENSION = 1200;
const SPEAKER_WEBP_QUALITY = 82;

// Verify real file content (magic bytes), not just the client-provided name.
function detectImageType(b: Buffer): 'jpeg' | 'png' | 'webp' | null {
  if (b.length > 12 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpeg';
  if (b.length > 12 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (b.length > 12 && b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP') return 'webp';
  return null;
}

export async function POST(req: NextRequest) {
  try {
    if (!(await isUserAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;
    const requestedFolder = (formData.get('folder') as string) || 'booths';
    const folder =
      requestedFolder === 'sponsors' ? 'sponsors' : requestedFolder === 'speakers' ? 'speakers' : 'booths';
    const isSpeaker = folder === 'speakers';

    if (!file) {
      return NextResponse.json({ error: 'Tidak ada file yang diunggah' }, { status: 400 });
    }

    // Validate file size (max 2MB)
    if (file.size > (isSpeaker ? SPEAKER_MAX_FILE_SIZE : MAX_FILE_SIZE)) {
      return NextResponse.json(
        { error: isSpeaker ? 'Ukuran foto melebihi batas maksimal 3MB' : 'Ukuran file melebihi batas maksimal 2MB' },
        { status: 400 }
      );
    }

    // Validate file extension
    const ext = path.extname(file.name).toLowerCase();
    if (!(isSpeaker ? SPEAKER_EXTENSIONS : ALLOWED_EXTENSIONS).includes(ext)) {
      return NextResponse.json(
        { error: isSpeaker ? 'Format foto tidak didukung. Harap unggah JPEG, PNG, atau WebP.' : 'Format file tidak didukung. Harap unggah format PNG, JPG, WEBP, atau SVG.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    if (isSpeaker && !detectImageType(buffer)) {
      return NextResponse.json(
        { error: 'Isi file bukan gambar JPEG, PNG, atau WebP yang valid' },
        { status: 400 }
      );
    }

    // Ensure uploads directory exists
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads', folder);
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Sanitize filename
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    let filename = `${Date.now()}-${sanitizedName}`;
    let output: Buffer = buffer;
    if (isSpeaker) {
      // Compress to WebP (max 1200px on the longest side, aspect ratio kept, EXIF orientation applied).
      // Only the compressed result is stored; the original upload is never written to disk.
      try {
        output = await sharp(buffer)
          .rotate()
          .resize({ width: SPEAKER_MAX_DIMENSION, height: SPEAKER_MAX_DIMENSION, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: SPEAKER_WEBP_QUALITY })
          .toBuffer();
      } catch {
        return NextResponse.json({ error: 'Gambar tidak dapat diproses. Gunakan file JPEG, PNG, atau WebP yang valid.' }, { status: 400 });
      }
      filename = `${Date.now()}-${path.basename(sanitizedName, path.extname(sanitizedName)) || 'speaker'}.webp`;
    }
    const filePath = path.join(uploadsDir, filename);
    fs.writeFileSync(filePath, output);
    try {
      fs.chmodSync(filePath, 0o666);
    } catch {
      // ignore
    }

    const publicUrl = `/uploads/${folder}/${filename}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename,
    });
  } catch (error) {
    console.error('Error in upload API:', error);
    return NextResponse.json(
      { error: 'Gagal mengunggah file' },
      { status: 500 }
    );
  }
}

/** Discard a speaker photo that was uploaded but never attached to a session (only if unused). */
export async function DELETE(req: NextRequest) {
  try {
    if (!(await isUserAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { url } = await req.json().catch(() => ({ url: null }));
    if (typeof url !== 'string') {
      return NextResponse.json({ error: 'URL foto tidak valid' }, { status: 400 });
    }
    await removeSpeakerPhotoFileIfUnused(url);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error in upload cleanup API:', error);
    return NextResponse.json({ error: 'Gagal membersihkan file' }, { status: 500 });
  }
}
