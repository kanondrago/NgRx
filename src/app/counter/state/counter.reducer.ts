import { createReducer, on } from "@ngrx/store";
import { initialState } from "./counter.state";
import { customIncrement, decrement, increment, reset, showToogle } from "./counter.action";


export const counterReducer = createReducer(
    initialState,
    on(increment, (state) => {return {...state, counter: state.counter+1}}),
    on(decrement, (state) => {return {...state, counter: state.counter-1}}),
    on(reset, (state) => {return {...state, counter: 0}}),
    on(customIncrement, (state, payload) => {
        console.log('action => ',payload)
        return {
            ...state, 
            counter: state.counter + payload.value
        }}),
    on(showToogle, (state) => {
        return {
            ...state,
            toggle: !state.toggle,
        }
    })
)
