// Before/after pictures: the range input moves the cut; without script both halves stay visible at 50 %.
document.querySelectorAll('[data-compare]').forEach(box => {
  const input = box.querySelector('input');
  input.hidden = false;
  input.addEventListener('input', () => box.style.setProperty('--cut', input.value + '%'));
});
