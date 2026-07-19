
export interface CounterInterface {
    counter: number,
    toggle?: boolean,
}

export const initialState: CounterInterface = {
    counter: 0,
    toggle: false,
}