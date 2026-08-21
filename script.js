(function(){
  var app = document.getElementById('app');
  var screens = document.querySelectorAll('[data-screen]');
  var live = document.getElementById('live-region');

  function showScreen(name){
    screens.forEach(function(s){ s.hidden = s.getAttribute('data-screen') !== name; });
    app.setAttribute('data-state', name);
    app.classList.toggle('unlocked', name === 'unlocked');
    window.scrollTo({top:0, behavior:'instant' in window ? 'instant' : 'auto'});
    if(name === 'payment') live.textContent = 'Payment screen. Scan the QR code or use the UPI ID to pay.';
    if(name === 'unlocked') live.textContent = 'Payment confirmed. All four modules are unlocked below.';
    if(name === 'landing') live.textContent = 'Course details.';
  }

  document.addEventListener('click', function(e){
    var el = e.target.closest('[data-action]');
    if(!el) return;
    var action = el.getAttribute('data-action');

    if(action === 'buy') showScreen('payment');
    if(action === 'back') showScreen('landing');
    if(action === 'confirm') showScreen('unlocked');

    if(action === 'copy-upi'){
      var id = document.getElementById('upi-id').textContent.trim();
      var done = function(){
        el.textContent = 'Copied';
        setTimeout(function(){ el.textContent = 'Copy'; }, 1500);
      };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(id).then(done).catch(done);
      } else {
        done();
      }
    }
  });
})();
