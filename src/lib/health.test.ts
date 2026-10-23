import { describe, expect, it } from 'vitest'
import { isLakeVolumeKind, isVolumeKind, volumeKindBadgeStyle, volumeKindLabel } from './health'

describe('volume kind helpers', () => {
  it('labels each kind and falls back to General', () => {
    expect(volumeKindLabel('general')).toBe('General')
    expect(volumeKindLabel('iceberg')).toBe('Iceberg')
    expect(volumeKindLabel('lance')).toBe('Lance')
    expect(volumeKindLabel(undefined)).toBe('General')
    expect(volumeKindLabel('toString')).toBe('General')
  })

  it('treats only iceberg and lance as lake kinds', () => {
    expect(isLakeVolumeKind('iceberg')).toBe(true)
    expect(isLakeVolumeKind('lance')).toBe(true)
    expect(isLakeVolumeKind('general')).toBe(false)
    expect(isLakeVolumeKind(undefined)).toBe(false)
  })

  it('accepts only known kinds from a raw config value', () => {
    expect(isVolumeKind('lance')).toBe(true)
    expect(isVolumeKind('Lance')).toBe(false)
    expect(isVolumeKind('')).toBe(false)
    expect(isVolumeKind(1)).toBe(false)
  })

  it('gives lance the lake badge tone', () => {
    expect(volumeKindBadgeStyle('lance')).toBe(volumeKindBadgeStyle('iceberg'))
  })
})
