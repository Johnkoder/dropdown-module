import Dropdown from './Dropdown.js';
import './styles/main.css';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.dropdown-container').forEach((el) => {
    new Dropdown(el).initDropdown();
  });
});
