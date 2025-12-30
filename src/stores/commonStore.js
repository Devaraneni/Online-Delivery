import dunzoPage from "../stores/dunzoPage";

class CommonStore {
  constructor() {
    this.dunzoPage = new dunzoPage(this);
  }
}

export default CommonStore;
