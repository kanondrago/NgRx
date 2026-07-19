import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CounterState } from "./counter.state";

// From this feature selector we create individual selectors.
const getCounterState = createFeatureSelector<CounterState>('counter')

// Here all the selectors:

export const getCounter = createSelector(getCounterState, (state) => {
    return state.counter;
});

export const getToggle = createSelector(getCounterState, (state) => {
    return state.toggle;
})