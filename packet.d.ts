/* eslint no-unused-vars: 0 */
/* eslint no-undef: 0 */
/* eslint space-infix-ops: 0 */

/// <reference types="node" />

// mqtt-packet is ESM-only; without this a CJS consumer on module node16 gets TS1479
import type { Packet as IPacket } from 'mqtt-packet' with { 'resolution-mode': 'import' }

declare namespace aedes {

  type AedesPacket = IPacket & {
    brokerId: string
    brokerCounter: number
    // aedes-internal: absolute expiry time (ms epoch) for the MQTT v5 Message
    // Expiry Interval. Not part of mqtt-packet; never serialized to the wire.
    messageExpiry?: number
  }

  function Packet(object?: AedesPacket) : aedes.AedesPacket
}

export = aedes
