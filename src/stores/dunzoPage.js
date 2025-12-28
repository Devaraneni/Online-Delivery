import {makeAutoObservable} from "mobx";

class RestaurantStore {
  restaurants = [];

  constructor() {
    makeAutoObservable(this);
  }
}

export default RestaurantStore;
