/** The plans of the Combat maps of one place each, e.g. a motel, which are drawn piece by piece with a Draft. */
import type { Draft } from '../draft.ts'
import type { Road } from '../roads.ts'
import type { Sides } from '../sides.ts'
import { agencyHeadquarters } from './agency-headquarters.ts'
import { agencyOffice } from './agency-office.ts'
import { bankSquare } from './bank-square.ts'
import { cityCentre } from './city-centre.ts'
import { communityHall } from './community-hall.ts'
import { countryHotel } from './country-hotel.ts'
import { desertAirstrip } from './desert-airstrip.ts'
import { forestOutpost } from './forest-outpost.ts'
import { logisticsHub } from './logistics-hub.ts'
import { medicalDepot } from './medical-depot.ts'
import { missileBase } from './missile-base.ts'
import { motel } from './motel.ts'
import { nuclearPlant } from './nuclear-plant.ts'
import { prison } from './prison.ts'
import { researchCampus } from './research-campus.ts'
import { restaurantStreet } from './restaurant-street.ts'
import { stoneFort } from './stone-fort.ts'
import { substation } from './substation.ts'
import { suburbanHouse } from './suburban-house.ts'
import { temple } from './temple.ts'
import { waterworks } from './waterworks.ts'

export interface PlaceMapPlan extends Sides {
  readonly id: string
  readonly name: string
  readonly width: number
  readonly height: number
  readonly seed: number
  /** The ground where the plan lays no other. */
  readonly ground: string
  readonly roads?: readonly Road[]
  readonly draw: (map: Draft) => void
}

export const PLACES: readonly PlaceMapPlan[] = [
  motel,
  communityHall,
  medicalDepot,
  substation,
  countryHotel,
  suburbanHouse,
  restaurantStreet,
  agencyOffice,
  forestOutpost,
  desertAirstrip,
  logisticsHub,
  waterworks,
  bankSquare,
  stoneFort,
  nuclearPlant,
  missileBase,
  temple,
  prison,
  researchCampus,
  cityCentre,
  agencyHeadquarters,
]
