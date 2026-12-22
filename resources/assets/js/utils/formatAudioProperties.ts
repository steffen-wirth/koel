/** E.g. "FLAC · 44.1 kHz · 16 bit" */
export const formatAudioProperties = ({ mime_type, sample_rate, bits_per_sample }: Partial<Song>) => {
  if (!sample_rate) {
    return ''
  }

  const format = mime_type?.split('/')[1]?.replace('x-', '').replace('mpeg', 'mp3').toUpperCase()

  return [format, `${sample_rate / 1000} kHz`, bits_per_sample && `${bits_per_sample} bit`].filter(Boolean).join(' · ')
}
