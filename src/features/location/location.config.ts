import { business } from '../../config/business.config'
import type { LngLatLike } from 'maplibre-gl'

const address = business.address.join(', ')
const encodedAddress = encodeURIComponent(address)

export const locationConfig = {
  name: business.name,
  address,

  // TODO: Insert verified property coordinates.
  coordinates: null as LngLatLike | null,

  map: {
    style: 'https://tiles.openfreemap.org/styles/liberty',
    terrainUrl: 'https://tiles.mapterhorn.com/tilejson.json',

    zoom: 15,
    pitch: 60,
    bearing: -20,
    exaggeration: 1.4,
    maxZoom: 19,
  },
} as const

export const navigationApps = [
  {
    id: 'google',
    name: 'Google Maps',
    url: `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`,
  },
  {
    id: 'apple',
    name: 'Apple Maps',
    url: `https://maps.apple.com/?daddr=${encodedAddress}`,
  },
  {
    id: 'waze',
    name: 'Waze',
    url: `https://waze.com/ul?q=${encodedAddress}&navigate=yes`,
  },
] as const
