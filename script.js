// REVEAL ANIMATION

function revealOnScroll() {

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {

    const windowHeight = window.innerHeight;

    const elementTop =
      element.getBoundingClientRect().top;

    const visible = 100;

    if (elementTop < windowHeight - visible) {

      element.classList.add("active");

    }

  });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// CONTACT MODAL

const modal =
  document.getElementById("contactModal");

const openBtn =
  document.getElementById("openContact");


// OPEN MODAL

if (openBtn && modal) {

  openBtn.addEventListener("click", function (e) {

    e.preventDefault();

    modal.classList.add("show");

  });

}

const closeButtons =
  document.querySelectorAll(".close");

closeButtons.forEach((button) => {

  button.addEventListener("click", function () {

    modal.classList.remove("show");

  });

});

window.addEventListener("click", function (e) {

  if (e.target === modal) {

    modal.classList.remove("show");

  }

});

const form =
  document.getElementById("contactForm");

if (form) {

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
      document.getElementById("name").value;

    const email =
      document.getElementById("email").value;

    const message =
      document.getElementById("message").value;


    console.log("Ім'я:", name);

    console.log("Email:", email);

    console.log("Повідомлення:", message);


    alert("Дані успішно відправлено!");


    form.reset();


    modal.classList.remove("show");

  });

}