// Simple script to handle FAQ toggle and other interactive features.
// You can expand this for navbar and sidebar interactivity.
document.querySelectorAll('.faq-item h3').forEach(function(el){
  el.addEventListener('click', function () {
    var p = el.nextElementSibling;
    p.style.display = (p.style.display === 'none') ? 'block' : 'none';
  });
});
const modal = document.getElementById("accountModal");
const btn = document.getElementById("addAccountBtn");
const closeBtn = document.getElementById("closeModal");

btn.onclick = () => { modal.style.display = "block"; }
closeBtn.onclick = () => { modal.style.display = "none"; }
window.onclick = (event) => {
  if (event.target === modal) modal.style.display = "none";
};
// Form submit placeholder
document.getElementById("accountForm").onsubmit = function(e){
  e.preventDefault();
  alert("Account request submitted!");
  modal.style.display = "none";
};

