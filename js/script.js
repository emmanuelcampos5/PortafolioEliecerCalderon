document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar")
  const hamburger = document.querySelector(".hamburger")
  const navLinks = document.querySelector(".nav-links")
  const links = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll("section")

  // Menú móvil
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active")
    navLinks.classList.toggle("active")
  })

  links.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active")
      navLinks.classList.remove("active")
    })
  })

  // Enlace activo y barra compacta al hacer scroll
  const onScroll = () => {
    let current = ""
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 200) current = section.id
    })
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`)
    })
    navbar.classList.toggle("scrolled", window.scrollY > 50)
  }
  window.addEventListener("scroll", onScroll)
  onScroll()

  // Aparición suave de tarjetas y textos
  const revealItems = document.querySelectorAll(".service-card, .contact-card, .about-text")
  revealItems.forEach((el) => el.classList.add("reveal"))
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible")
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.15 })
  revealItems.forEach((el) => observer.observe(el))

  // Año del pie de página
  document.getElementById("year").textContent = new Date().getFullYear()
})
