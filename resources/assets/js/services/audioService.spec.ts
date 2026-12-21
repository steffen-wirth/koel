import { describe, expect, it } from 'vite-plus/test'
import { createHarness } from '@/__tests__/TestHarness'
import { audioService, dbToGain } from './audioService'

describe('audioService', () => {
  createHarness()

  describe('dbToGain', () => {
    it('converts 0 dB to gain of 1', () => {
      expect(dbToGain(0)).toBe(1)
    })

    it('converts positive dB to gain > 1', () => {
      expect(dbToGain(20)).toBeCloseTo(10)
    })

    it('converts negative dB to gain < 1', () => {
      expect(dbToGain(-20)).toBeCloseTo(0.1)
    })

    it('handles -Infinity as 0 gain', () => {
      expect(dbToGain(-Infinity)).toBe(0)
    })
  })

  describe('changeFilterGain', () => {
    it('passes dB through, as BiquadFilterNode.gain is already in dB', () => {
      const node = { gain: { value: NaN } } as BiquadFilterNode

      audioService.changeFilterGain(node, 0)
      expect(node.gain.value).toBe(0)

      audioService.changeFilterGain(node, -6)
      expect(node.gain.value).toBe(-6)
    })
  })
})
