interface Move {
  kind: string,
  fromId: string | null,
  pieceId: number | null,
  toId: string,
  promotionPossible: boolean
  promotionAccepted: boolean
}

export type { Move as default };

