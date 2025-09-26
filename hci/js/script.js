// Data produk paling dipesan
const mostOrderedProducts = [
  {
    id: 1,
    name: "Signature Latte",
    description: "Campuran khas kami dengan susu kukus yang lembut",
    price: 45000,
    priceText: "Rp 45.000",
    rating: 4.8,
    image: "assets/images/products/signature-latte.jpg", // ← DIGANTI
  },
  {
    id: 2,
    name: "Espresso Klasik",
    description: "Shot espresso murni dengan rasa yang kuat dan autentik",
    price: 35000,
    priceText: "Rp 35.000",
    rating: 4.9,
    image: "assets/images/products/espresso-klasik.jpg", // ← DIGANTI
  },
  {
    id: 3,
    name: "Cappuccino Spesial",
    description: "Perpaduan sempurna espresso, susu, dan busa yang creamy",
    price: 42000,
    priceText: "Rp 42.000",
    rating: 4.7,
    image: "assets/images/products/cappuccino-spesial.jpg", // ← DIGANTI
  },
  {
    id: 4,
    name: "Americano Premium",
    description: "Kopi hitam dengan cita rasa yang kaya dan aroma yang menggoda",
    price: 38000,
    priceText: "Rp 38.000",
    rating: 4.6,
    image: "assets/images/products/americano-premium.jpg", // ← DIGANTI
  },
  {
    id: 5,
    name: "Mocha Delight",
    description: "Kombinasi sempurna kopi dan cokelat yang memanjakan lidah",
    price: 48000,
    priceText: "Rp 48.000",
    rating: 4.8,
    image: "assets/images/products/mocha-delight.jpg", // ← DIGANTI
  },
]

// Shopping cart
let cart = []

// DOM Elements
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("nav-menu")
const navbar = document.getElementById("navbar")
const newsletterForm = document.getElementById("newsletter-form")
const newsletterMessage = document.getElementById("newsletter-message")
const orderForm = document.getElementById("order-form")

// Mobile Navigation Toggle
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Navbar scroll effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Smooth scrolling function
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

// Load most ordered products
function loadMostOrderedProducts() {
  const productsGrid = document.getElementById("products-grid")

  if (productsGrid) {
    productsGrid.innerHTML = ""

    mostOrderedProducts.forEach((product) => {
      const productCard = createProductCard(product)
      productsGrid.appendChild(productCard)
    })
  }
}

// Create product card element
function createProductCard(product) {
  const card = document.createElement("div")
  card.className = "product-card"

  card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 250%22><rect width=%22300%22 height=%22250%22 fill=%22%23f5f5f5%22/><text x=%22150%22 y=%22125%22 text-anchor=%22middle%22 fill=%22%23666%22 font-size=%2220%22>☕ ${product.name}</text></svg>'">
        <div class="product-info">
            <div class="product-header">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span>⭐</span>
                    <span>${product.rating}</span>
                </div>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">${product.priceText}</span>
                <button class="btn btn-secondary btn-small" onclick="addToCart(${product.id})">
                    Tambah ke Pesanan
                </button>
            </div>
        </div>
    `

  return card
}

// Add to cart function
function addToCart(productId) {
  const product = mostOrderedProducts.find((p) => p.id === productId)
  if (product) {
    const existingItem = cart.find((item) => item.id === productId)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({
        ...product,
        quantity: 1,
      })
    }

    updateCartDisplay()
    showNotification(`${product.name} ditambahkan ke pesanan!`)
  }
}

// Update cart display
function updateCartDisplay() {
  const cartItems = document.getElementById("cart-items")
  const totalPrice = document.getElementById("total-price")

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Belum ada item dipilih</p>"
    totalPrice.textContent = "Rp 0"
    return
  }

  let cartHTML = ""
  let total = 0

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity
    total += itemTotal

    cartHTML += `
            <div class="cart-item">
                <span>${item.name} x${item.quantity}</span>
                <span>Rp ${itemTotal.toLocaleString("id-ID")}</span>
            </div>
        `
  })

  cartItems.innerHTML = cartHTML
  totalPrice.textContent = `Rp ${total.toLocaleString("id-ID")}`
}

// Show notification function
function showNotification(message) {
  const notification = document.createElement("div")
  notification.className = "notification"
  notification.textContent = message
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification)
      }
    }, 300)
  }, 3000)
}

// Form validation functions
function validateName(name) {
  if (name.length < 2) {
    return "Nama harus minimal 2 karakter"
  }
  if (name.length > 50) {
    return "Nama tidak boleh lebih dari 50 karakter"
  }
  return ""
}

function validateEmail(email) {
  if (email.length === 0) {
    return "Email tidak boleh kosong"
  }
  if (!email.includes("@")) {
    return "Email harus mengandung @"
  }
  if (!email.includes(".")) {
    return "Email harus mengandung titik"
  }
  const parts = email.split("@")
  if (parts.length !== 2) {
    return "Email tidak valid"
  }
  if (parts[0].length === 0 || parts[1].length === 0) {
    return "Email tidak valid"
  }
  return ""
}

function validateAddress(address) {
  if (address.length < 10) {
    return "Alamat harus minimal 10 karakter"
  }
  if (address.length > 200) {
    return "Alamat tidak boleh lebih dari 200 karakter"
  }
  return ""
}

function validatePhone(phone) {
  if (phone.length < 10) {
    return "Nomor telepon harus minimal 10 digit"
  }
  if (phone.length > 15) {
    return "Nomor telepon tidak boleh lebih dari 15 digit"
  }
  // Check if contains only numbers, +, -, (, ), and spaces
  const phoneRegex = /^[0-9+\-$$$$\s]+$/
  if (!phoneRegex.test(phone)) {
    return "Nomor telepon hanya boleh mengandung angka dan karakter +, -, (, )"
  }
  return ""
}

function validateCart() {
  if (cart.length === 0) {
    return "Silakan pilih minimal satu produk"
  }
  return ""
}

// Newsletter form submission
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const email = document.getElementById("newsletter-email").value

    const emailError = validateEmail(email)
    if (emailError) {
      newsletterMessage.textContent = emailError
      newsletterMessage.className = "newsletter-message error"
    } else {
      newsletterMessage.textContent = "Terima kasih! Anda telah berlangganan newsletter kami."
      newsletterMessage.className = "newsletter-message success"
      newsletterForm.reset()
    }

    setTimeout(() => {
      newsletterMessage.textContent = ""
      newsletterMessage.className = "newsletter-message"
    }, 5000)
  })
}

// Order form submission
if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form values
    const name = document.getElementById("customer-name").value.trim()
    const email = document.getElementById("customer-email").value.trim()
    const address = document.getElementById("customer-address").value.trim()
    const phone = document.getElementById("phone-number").value.trim()

    // Clear previous errors
    document.querySelectorAll(".error-message").forEach((el) => {
      el.textContent = ""
    })

    // Validate all fields
    let hasError = false

    const nameError = validateName(name)
    if (nameError) {
      document.getElementById("name-error").textContent = nameError
      hasError = true
    }

    const emailError = validateEmail(email)
    if (emailError) {
      document.getElementById("email-error").textContent = emailError
      hasError = true
    }

    const addressError = validateAddress(address)
    if (addressError) {
      document.getElementById("address-error").textContent = addressError
      hasError = true
    }

    const phoneError = validatePhone(phone)
    if (phoneError) {
      document.getElementById("phone-error").textContent = phoneError
      hasError = true
    }

    const cartError = validateCart()
    if (cartError) {
      showNotification(cartError)
      hasError = true
    }

    if (!hasError) {
      // Simulate order submission
      showNotification("Pesanan berhasil dikirim! Kami akan menghubungi Anda segera.")
      orderForm.reset()
      cart = []
      updateCartDisplay()
    }
  })
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  loadMostOrderedProducts()
  updateCartDisplay()

  // Add smooth scrolling to navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
})

// Add some interactive effects
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section")
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      section.style.opacity = "1"
      section.style.transform = "translateY(0)"
    }
  })
})

// Initialize sections with fade effect
document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0"
  section.style.transform = "translateY(20px)"
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease"
})

// Show first section immediately
document.querySelector("section").style.opacity = "1"
document.querySelector("section").style.transform = "translateY(0)"
