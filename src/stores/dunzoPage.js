import {makeAutoObservable, action, runInAction} from "mobx";

class DunzoPage {
  data = [];

  constructor(commonStore) {
    this.commonStore = commonStore;
    makeAutoObservable(this, {
      initialize: action
    });
  }

  async initialize() {
    try {
      const response = await fetch(`https://mocki.io/v1/ce8e3e4c-77b8-48b5-8b23-15f6efc3cbb4`);
      const result = await response.json();
      console.log("result:", {result, response})
    } catch (err) {
      console.log("here")
    }
  }
}

export default DunzoPage;
