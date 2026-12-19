/**
 * Contextual actions for an item (action bar above the selected item + primary button in the side panel).
 */
import type { PPE } from '../contracts/types'
import { liquidMl } from './engine/chemistry'
import { anchorWorld, vesselNearPoint } from './engine/geometry'
import { useLab } from './engine/store'
import { outletAtTip } from './engine/tools'
import { levelPercent } from './engine/burners'
import { igniterAimDeg } from './engine/pose'
import type { LabItem, LabState } from './engine/types'

export interface ItemAction {
  key: string            // i18n key
  vars?: Record<string, string | number>
  run: () => void
  active?: boolean
}

export function itemActions(s: LabState, it: LabItem | undefined): ItemAction[] {
  if (!it) return []
  const L = useLab.getState()
  const use = (zone?: 'valve' | 'collar') => () => L.use(it.id, zone ? { zone } : undefined)
  switch (it.kind) {
    case 'bunsenBurner':
    case 'microBurner': {
      // on/off key = gas valve (ignition is done with the igniter); flame level 0–100 = − / readout / + (also slider, wheel, +/- keys)
      const level = levelPercent(it)
      const gas = { key: it.flags.open ? 'lab.act.gasOff' : 'lab.act.gasOn', run: use('valve'), active: !!it.flags.open }
      const flame = [
        { key: 'lab.act.flameLess', run: () => L.use(it.id, { delta: -10 }) },
        { key: 'lab.flame.readout', vars: { p: level }, run: () => {} },
        { key: 'lab.act.flameMore', run: () => L.use(it.id, { delta: 10 }) },
      ]
      if (it.kind !== 'bunsenBurner') return [gas, ...flame]
      const air = it.flags.airHole ?? 0
      return [gas, ...flame, { key: 'lab.act.airPct', vars: { p: Math.round(air * 100) }, run: use('collar'), active: air >= 0.7 }]
    }
    case 'spiritLamp':
      return it.flags.on ? [{ key: 'lab.act.lampOut', run: use() }] : []
    case 'gasCylinderH2':
    case 'gasCylinderO2':
      return [{ key: it.flags.open ? 'lab.act.valveClose' : 'lab.act.valveOpen', run: use(), active: !!it.flags.open }]
    case 'igniter': {
      // the lean is automatic (near an open burner / lamp wick); the user can only straighten it back, or let it lean again
      const leaning = igniterAimDeg(s.items, it) !== 0
      // at an unlit outlet / wick the tip lights it automatically: the spark chip would cover the tip, so it hides there
      const auto = outletAtTip(s.items, it)
      const acts: ItemAction[] = auto && !auto.flags.on ? [] : [{ key: 'lab.act.spark', run: use() }]
      if (leaning) acts.push({ key: 'lab.act.straighten', run: () => L.setIgniterStraight(it.id, !it.flags.straight), active: !!it.flags.straight })
      return acts
    }
    case 'dropper': {
      const tip = anchorWorld(it, 'tip')
      const parent = it.attachedTo?.anchor === 'mouth' ? s.items[it.attachedTo.id] : null
      const target = parent ?? (tip ? vesselNearPoint(s.items, tip, [it.id], 55) : null)
      if (!target) return []
      return [{ key: liquidMl(it.contents) < 0.01 ? 'lab.act.draw' : 'lab.act.drop', run: use() }]
    }
    case 'syringe': {
      const tip = anchorWorld(it, 'tip')
      const target = tip ? vesselNearPoint(s.items, tip, [it.id], 55) : null
      if (!target) return []
      return [{ key: target.kind === 'reagentBottle' ? 'lab.act.draw' : 'lab.act.dispense', run: use() }]
    }
    case 'washBottle':
      return [{ key: 'lab.act.squirt', run: use() }]
    case 'electrolyzer':
      return [{ key: it.flags.on ? 'lab.act.currentOff' : 'lab.act.currentOn', run: use(), active: !!it.flags.on }]
    case 'reagentBottle':
      // no pour button: a carried bottle held over a vessel pours by itself (see armPour in store.ts)
      return []
    case 'tongs':
      // desktop only: rotation is the mouse wheel / Q·E keys (no on-screen turn buttons)
      return it.flags.holding ? [{ key: 'lab.act.release', run: use() }] : []
    case 'splint':
      return it.flags.on ? [{ key: 'lab.act.blowOut', run: use() }] : []
    case 'goggles':
    case 'gloves':
    case 'labCoat': {
      const worn = s.ppe.includes(it.kind as PPE)
      return [{ key: worn ? 'lab.act.takeOff' : 'lab.act.wear', run: use(), active: worn }]
    }
    default:
      return []
  }
}
