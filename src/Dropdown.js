import './index.html';

export default class Dropdown {
  constructor() {
    this.dropDownContainer = document.querySelector('.dropdown-container');
    this.dropDownBtn = this.dropDownContainer.querySelector('.dropdown-btn');
    this.dropDownItems = this.dropDownContainer.querySelector('.dropdown-items');
    this.dropDownItem = this.dropDownItems.querySelector('.dropdown-item');
  }

  initDropdown() {
    this.handleEvents();
  }

  handleEvents() {
    this.handleDropDownBtn();
  }

  handleDropDownBtn() {
    this.dropDownBtn.addEventListener('click', () => {
      console.log('hi');
    });
  }
}
