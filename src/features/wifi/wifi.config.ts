export interface WifiNetwork {
  id: string
  ssid: string
}

export const wifiNetworks: readonly WifiNetwork[] = [
  {
    id: 'chales-1',
    ssid: 'Chalés',
  },
  {
    id: 'chales-2',
    ssid: 'Chalés 2',
  },
]

export const wifiPassword = '20082015'
