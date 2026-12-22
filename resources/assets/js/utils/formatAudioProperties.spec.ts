import { describe, expect, it } from 'vite-plus/test'
import { formatAudioProperties } from './formatAudioProperties'

describe('formatAudioProperties', () => {
  it.each<[Partial<Song>, string]>([
    [{ mime_type: 'audio/flac', sample_rate: 44100, bits_per_sample: 16 }, 'FLAC · 44.1 kHz · 16 bit'],
    [{ mime_type: 'audio/x-flac', sample_rate: 96000, bits_per_sample: 24 }, 'FLAC · 96 kHz · 24 bit'],
    [{ mime_type: 'audio/mpeg', sample_rate: 48000, bits_per_sample: null }, 'MP3 · 48 kHz'],
    [{ mime_type: 'audio/flac', sample_rate: null }, ''],
  ])('formats %o', (song, expected) => expect(formatAudioProperties(song)).toBe(expected))
})
