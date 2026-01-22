const light = document.querySelector('.light');
const size = 200;

const setPosition = ({ pageX, pageY }) => {
  light.style.top = `${pageY - size / 2}px`;
  light.style.left = `${pageX - size / 2}px`;
};

document.addEventListener('mousemove', setPosition);
document.addEventListener('touchmove', e => setPosition(e.touches[0]));
