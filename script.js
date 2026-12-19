// Menu điện thoại
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');
menuButton.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Mở menu');
}));
// Bài toán minh họa – không lưu thông tin người dùng.
const price = document.getElementById('price');
const quantity = document.getElementById('quantity');
const money = value => new Intl.NumberFormat('vi-VN').format(value) + 'đ';
function calculate() {
  const p = Number(price.value), q = Number(quantity.value);
  const valid = price.value !== '' && quantity.value !== '' && Number.isInteger(p) && Number.isInteger(q) && p >= 0 && p <= 1000000 && q >= 0 && q <= 100000;
  if (!valid) {
    ['revenue','cost','profit'].forEach(id => document.getElementById(id).textContent = '—');
    document.getElementById('calc-hint').textContent = 'Nhập giá và số lượng nguyên không âm, trong giới hạn của ô nhập.';
    return;
  }
  const revenue = p * q, cost = 50000 + 5000 * q, profit = revenue - cost;
  document.getElementById('revenue').textContent = money(revenue);
  document.getElementById('cost').textContent = money(cost);
  document.getElementById('profit').textContent = money(profit);
  document.getElementById('calc-hint').textContent = profit > 0 ? 'Quầy đang có lãi.' : profit === 0 ? 'Quầy đang hòa vốn.' : 'Quầy đang bị lỗ. Thử thay đổi giá hoặc số lượng!';
}
price.addEventListener('input', calculate);
quantity.addEventListener('input', calculate);
calculate();
// Khi BTC công bố Google Form, điền URL thật vào dòng dưới.
const REGISTRATION_URL = '';
if (REGISTRATION_URL) {
  const link = document.getElementById('registration-link');
  link.href = REGISTRATION_URL;
  link.textContent = 'Đăng ký tham gia ↗';
}
