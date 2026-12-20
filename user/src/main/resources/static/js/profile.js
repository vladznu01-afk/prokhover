const back = document.querySelector('.back');
if (document.referrer) {
  const previous = new URL(document.referrer);
  if (previous.origin === location.origin && previous.pathname !== location.pathname &&
      !['/login', '/register', '/logout'].includes(previous.pathname)) {
    back.href = previous.href;
  }
}
