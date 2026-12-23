import {
  CalendarCheck,
  Car,
  CigaretteOff,
  ClipboardList,
  Clock,
  Compass,
  House,
  KeyRound,
  MapPin,
  MessageCircleQuestion,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Umbrella,
  VolumeX,
  Wifi,
  type LucideIcon,
} from 'lucide-react'
import { paths, type RouteKey } from '../routes/paths'
export type Group = 'stay' | 'info' | 'explore'
export interface NavItem {
  key: Exclude<RouteKey, 'home'>
  path: string
  icon: LucideIcon
  group: Group
}
const item = (key: NavItem['key'], icon: LucideIcon, group: Group): NavItem => ({
  key,
  icon,
  group,
  path: paths[key],
})
export const navigation: NavItem[] = [
  item('location', MapPin, 'stay'),
  item('wifi', Wifi, 'stay'),
  item('contacts', Phone, 'stay'),
  item('hours', Clock, 'stay'),
  item('beaches', Umbrella, 'explore'),
  item('about', House, 'stay'),
  item('experiences', Compass, 'explore'),
  item('nearby', ShoppingBag, 'explore'),
  item('checkIn', KeyRound, 'info'),
  item('checkOut', CalendarCheck, 'info'),
  item('safety', ShieldCheck, 'info'),
  item('smoking', CigaretteOff, 'info'),
  item('quiet', VolumeX, 'info'),
  item('rules', ClipboardList, 'info'),
  item('transport', Car, 'explore'),
  item('faq', MessageCircleQuestion, 'info'),
]
export const groups: Group[] = ['stay', 'info', 'explore']
