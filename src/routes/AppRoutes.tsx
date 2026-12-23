import { createBrowserRouter } from 'react-router'
import { GuestLayout } from '../layouts/GuestLayout/GuestLayout'
import { paths } from './paths'
import { Home } from '../pages/Home/Home'
import { NotFound } from '../pages/NotFound/NotFound'
import { Location } from '../pages/Location/Location'
import { Wifi } from '../pages/Wifi/Wifi'
import { Contacts } from '../pages/Contacts/Contacts'
import { OpeningHours } from '../pages/OpeningHours/OpeningHours'
import { Beaches } from '../pages/Beaches/Beaches'
import { About } from '../pages/About/About'
import { Experiences } from '../pages/Experiences/Experiences'
import { NearbyBusinesses } from '../pages/NearbyBusinesses/NearbyBusinesses'
import { CheckIn } from '../pages/CheckIn/CheckIn'
import { CheckOut } from '../pages/CheckOut/CheckOut'
import { Safety } from '../pages/Safety/Safety'
import { Smoking } from '../pages/Smoking/Smoking'
import { QuietHours } from '../pages/QuietHours/QuietHours'
import { Rules } from '../pages/Rules/Rules'
import { Transportation } from '../pages/Transportation/Transportation'
import { FAQ } from '../pages/FAQ/FAQ'
export const router = createBrowserRouter([
  {
    element: <GuestLayout />,
    children: [
      { path: paths.home, element: <Home /> },
      { path: paths.location, element: <Location /> },
      { path: paths.wifi, element: <Wifi /> },
      { path: paths.contacts, element: <Contacts /> },
      { path: paths.hours, element: <OpeningHours /> },
      { path: paths.beaches, element: <Beaches /> },
      { path: paths.about, element: <About /> },
      { path: paths.experiences, element: <Experiences /> },
      { path: paths.nearby, element: <NearbyBusinesses /> },
      { path: paths.checkIn, element: <CheckIn /> },
      { path: paths.checkOut, element: <CheckOut /> },
      { path: paths.safety, element: <Safety /> },
      { path: paths.smoking, element: <Smoking /> },
      { path: paths.quiet, element: <QuietHours /> },
      { path: paths.rules, element: <Rules /> },
      { path: paths.transport, element: <Transportation /> },
      { path: paths.faq, element: <FAQ /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
