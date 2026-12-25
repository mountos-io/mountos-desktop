import { beforeEach, describe, expect, it, vi } from 'vitest'
import { appState, confirmStopGatewayPrompt, requestStopGateway, stopGatewayLaunch } from './app-state.svelte'
import * as tauri from './tauri'
import type { MountInstance } from './types'

vi.mock('./tauri', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./tauri')>()),
  stopGateway: vi.fn(async () => {}),
  stopGatewayOnly: vi.fn(async () => {}),
}))

const mount = { key: 'm', name: 'vol', mountPath: '/mnt/vol', profileId: 'p' } as MountInstance

function launch(mountPath?: string) {
  return { id: 'l', profileId: 'p', profileName: 'vol', mountPath, protocols: [], pid: 42, endpoints: [] }
}

describe('stop gateway', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    appState.skipUnmountConfirm = false
    appState.unmountPromptFor = null
  })

  it('sends a mount row to the unmount confirm and stops no process', async () => {
    requestStopGateway(mount)
    await confirmStopGatewayPrompt()
    expect(appState.unmountPromptFor).toEqual(mount)
    expect(appState.unmountPromptForce).toBe(false)
    expect(tauri.stopGatewayOnly).not.toHaveBeenCalled()
    expect(tauri.stopGateway).not.toHaveBeenCalled()
  })

  it('does not stop the process of a launch that has a mount', async () => {
    appState.gatewayLaunches = [launch('/mnt/vol')]
    await stopGatewayLaunch('l')
    expect(tauri.stopGateway).not.toHaveBeenCalled()
    expect(appState.gatewayLaunches).toHaveLength(1)
  })

  it('stops the process of a gateway-only launch', async () => {
    appState.gatewayLaunches = [launch()]
    await stopGatewayLaunch('l')
    expect(tauri.stopGateway).toHaveBeenCalledWith(42)
    expect(appState.gatewayLaunches).toHaveLength(0)
  })
})
