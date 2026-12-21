const iOS = () =>
  ['iPad Simulator', 'iPhone Simulator', 'iPod Simulator', 'iPad', 'iPhone', 'iPod'].includes(navigator.platform) ||
  // iPad on iOS 13 detection
  (navigator.userAgent.includes('Mac') && 'ontouchend' in document)

export const isBitPerfectAvailable = !iOS()

// Stored per browser rather than per user, as it depends on the device's audio hardware.
export const isBitPerfectEnabled = () => localStorage.getItem('bit-perfect') === 'true'

export const setBitPerfect = (enabled: boolean) => {
  localStorage.setItem('bit-perfect', String(enabled))
  // An <audio> element can't be detached from an AudioContext again, so start over.
  window.location.reload()
}

/**
 * Check if AudioContext is supported by the current browser.
 * Notice that event though iOS technically supports AudioContext, turning it on will cause a problem
 * where switching to another app will pause script execution and mute the audio.
 */
// Bit-perfect playback bypasses the AudioContext (and thus the equalizer and visualizer).
export const isAudioContextSupported = !window.RUNNING_UNIT_TESTS && !iOS() && !isBitPerfectEnabled()

/**
 * Checks if the browser supports reading (and thus uploading) a whole directory.
 */
export const isDirectoryReadingSupported =
  window.DataTransferItem && typeof window.DataTransferItem.prototype.webkitGetAsEntry === 'function'

export const isFullscreenSupported = (): boolean => document.fullscreenEnabled ?? false
