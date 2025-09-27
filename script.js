const productNameInput = document.getElementById('product-name')
const productPriceInput = document.getElementById('product-price')
const addProductButton = document.getElementById('add-product')
const cart = document.getElementById('cart')
const totalPriceSpan = document.getElementById('total-price')

let totalPrice = 0

function updateTotalPrice(amount) {
  totalPrice += amount
  totalPriceSpan.textContent = totalPrice.toFixed(2)
}

function removeItem(e) {
  const item = e.target.closest('li')
  const price = parseFloat(item.dataset.price)
  updateTotalPrice(-price)
  item.remove()
}

addProductButton.addEventListener('click', () => {
  const name = productNameInput.value.trim()
  const price = parseFloat(productPriceInput.value)
  if (!name || isNaN(price) || price <= 0) return
  const li = document.createElement('li')
  li.className = 'cart-item'
  li.dataset.price = price
  const span = document.createElement('span')
  span.textContent = `${name} - $${price.toFixed(2)}`
  const button = document.createElement('button')
  button.textContent = 'Remove'
  button.addEventListener('click', removeItem)
  li.appendChild(span)
  li.appendChild(button)
  cart.appendChild(li)
  updateTotalPrice(price)
  productNameInput.value = ''
  productPriceInput.value = ''
})
