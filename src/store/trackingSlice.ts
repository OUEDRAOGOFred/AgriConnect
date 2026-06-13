import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Animal {
  id: string;
  name: string;
  species: string;
  synced: boolean;
}

interface TrackingState {
  animals: Animal[];
}

const initialState: TrackingState = {
  animals: [],
};

const trackingSlice = createSlice({
  name: 'tracking',
  initialState,
  reducers: {
    addAnimal: (state, action: PayloadAction<Animal>) => {
      state.animals.push(action.payload);
    },
    syncAnimalSuccess: (state, action: PayloadAction<string>) => {
      const animal = state.animals.find(a => a.id === action.payload);
      if (animal) {
        animal.synced = true;
      }
    },
  },
});

export const { addAnimal, syncAnimalSuccess } = trackingSlice.actions;
export default trackingSlice.reducer;
