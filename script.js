const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    toggle.textContent = isOpen ? '×' : '☰';
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.textContent = '☰';
    });
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const orderForm = document.getElementById("order-form");

if (orderForm) {
  orderForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitBtn = orderForm.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.textContent = "Sending order...";
    submitBtn.disabled = true;

    const formData = new FormData(orderForm);
    formData.append("access_key", "cb27ae46-cb83-4912-aa52-39ff6cf1214e");
    formData.append("subject", "New CookwithTama Order");

    const dishes = formData.getAll("dishes");
    formData.delete("dishes");
    formData.append("Dishes", dishes.join(", ") || "None selected");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        alert("Thank you! Your order inquiry has been sent to CookwithTama.");
        orderForm.reset();
      } else {
        alert("Something went wrong. Please try again or email cookwithtama@gmail.com.");
      }
    } catch (error) {
      alert("Network error. Please check your connection and try again.");
    } finally {
      submitBtn.innerHTML = originalBtnHTML;
      submitBtn.disabled = false;
    }
  });
}