document.addEventListener("DOMContentLoaded", function () {
  function updateTotal() {
    let total = 0;
    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {
      const unitPriceText = card.querySelector(".unit-price").textContent;
      const unitPrice = parseFloat(unitPriceText.replace("$", "").trim());
      const quantity = parseInt(card.querySelector(".quantity").textContent);

      total += unitPrice * quantity;
    });

    document.querySelector(".total").textContent = `${total} $`;
  }

  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const plusBtn = card.querySelector(".fa-plus-circle");
    const minusBtn = card.querySelector(".fa-minus-circle");
    const deleteBtn = card.querySelector(".fa-trash-alt");
    const heartBtn = card.querySelector(".fa-heart");
    const quantitySpan = card.querySelector(".quantity");

    plusBtn.addEventListener("click", function () {
      let quantity = parseInt(quantitySpan.textContent);
      quantity++;
      quantitySpan.textContent = quantity;
      updateTotal();
    });

    minusBtn.addEventListener("click", function () {
      let quantity = parseInt(quantitySpan.textContent);
      if (quantity > 0) {
        quantity--;
        quantitySpan.textContent = quantity;
        updateTotal();
      }
    });

    deleteBtn.addEventListener("click", function () {
      // Supprime le conteneur global de la carte
      const cardContainer = card.closest(".card-body");
      cardContainer.remove();
      updateTotal();
    });

    heartBtn.addEventListener("click", function () {
      heartBtn.classList.toggle("liked");
    });
  });

  updateTotal();
});