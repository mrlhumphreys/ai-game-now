interface ActionData {
  fromId: number | null;
  captureIds: Array<number>;
  toIds: Array<number>;
};

interface Action {
  kind: string;
  data: ActionData;
}

export type { Action as default };

