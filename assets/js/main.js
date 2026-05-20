document.addEventListener('DOMContentLoaded',function(){
  const form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const status=document.getElementById('formStatus');
      status.textContent='Sending...';
      // This is a demo: in production wire this to your backend or service
      setTimeout(()=>{status.textContent='Message sent — thanks!';form.reset()},700);
    });
  }
});
