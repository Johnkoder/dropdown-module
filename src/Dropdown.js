import './index.html';
import './styles/dropDown.css';

export default class Dropdown {
  constructor(el) {
    this.dropDownContainer = el;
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
      this.dropDownItems.classList.toggle('visible');
    });
  }
}
