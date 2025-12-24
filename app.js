const cartWrapper = document.querySelector('.cart-wrapper');

window.addEventListener("click", function (event) {
    if (event.target.hasAttribute('data-action')) {
		const counterWrapper = event.target.closest('.counter-wrapper');
		const counter = counterWrapper.querySelector('[data-counter]');

		if (event.target.dataset.action === 'plus') {
			counter.innerText = ++counter.innerText;
		}

		else if (event.target.dataset.action === 'minus') {
			if (counter.innerText > 1) {
				counter.innerText--;
			}
			else {
				if (counterWrapper.closest('.cart-wrapper')) {
					counterWrapper.closest('.cart-item').remove();
					updateFinalPrice();
					updateEmptyBlock();
				}
				counter.innerText = 1;
			}
		}
		updatePriceTag(event);
		if (counterWrapper.closest('.cart-wrapper')) {
			updateCartTotalPrice();
		}
    }
    if (event.target.hasAttribute('data-cart')) {
        const card = event.target.closest('.card');
		const productInfo = {
			id: card.dataset.id,
			title: card.querySelector('.card-title').innerText,
			imgSrc: card.querySelector('.product-image').getAttribute('src'),
			counter: +card.querySelector('[data-counter]').innerText,
			singlePrice: +card.querySelector('.price__currency').dataset.singlePrice
		};
		const existingItem = cartWrapper.querySelector(`.cart-item[data-id="${productInfo.id}"]`);
		if (!existingItem) {
			const cartItemHtml = `<div class="cart-item" data-id="${productInfo.id}">
				<div class="cart-item__top">
					<div class="cart-item__img">
						<img src="${productInfo.imgSrc}">
					</div>
					<div class="cart-item__desc">
						<div class="cart-item__title">${productInfo.title}</div>
						<div class="cart-item__details">
							<div class="items items--small counter-wrapper">
								<div class="items__control" data-action="minus">-</div>
								<div class="items__current" data-counter>${productInfo.counter}</div>
								<div class="items__control" data-action="plus">+</div>
							</div>
							<div class="price">
								<p class="price__currency" data-single-price="${productInfo.singlePrice}">
									<span class="total-price">${productInfo.counter * productInfo.singlePrice}</span>
									<span class="hryvnia">грн</span>
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>`;
			cartWrapper.insertAdjacentHTML('beforeend', cartItemHtml);
			updateFinalPrice();
			updateEmptyBlock();
		}
    }
});
function updatePriceTag(event) {
	const counterWrapper = event.target.closest('.counter-wrapper');
	const counter = counterWrapper.querySelector('[data-counter]');
	let priceWrapper;
	const detailsWrapper = event.target.closest('.details-wrapper');
	if (detailsWrapper) {
		priceWrapper = detailsWrapper.querySelector('.price__currency');
	} else {
		const cartItemDetails = event.target.closest('.cart-item__details');
		priceWrapper = cartItemDetails.querySelector('.price__currency');
	}
	const singlePrice = +priceWrapper.dataset.singlePrice;
	const totalPrice = priceWrapper.querySelector('.total-price');
	totalPrice.innerText = counter.innerText * singlePrice;
	if (event.target.closest('.cart-wrapper')) {
		updateFinalPrice();
	}
}
function updateEmptyBlock() {
	const cartItems = document.querySelectorAll('.cart-item');
	const cartEmptyBlock = document.querySelector('[data-cart-empty]');
	if (cartItems.length === 0) {
		cartEmptyBlock.classList.remove('none');
	} else {
		cartEmptyBlock.classList.add('none');
	}
}
function updateFinalPrice() {
	const cartItems = document.querySelectorAll('.cart-item');
	const totalPriceEl = document.querySelector('.cart-total .total-price');
	let total = 0;
	cartItems.forEach(item => {
		const priceEl = item.querySelector('.price__currency');
		const singlePrice = +priceEl.dataset.singlePrice;
		const counter = +item.querySelector('[data-counter]').innerText;

		total += singlePrice * counter;
	});
	totalPriceEl.innerText = total;
	const deliveryEl = document.querySelector('.delivery-cost');
	if (total >= 300 || total == 0) {
		deliveryEl.innerText = 'безкоштовна';
		deliveryEl.classList.add('free');
	} else {
		deliveryEl.innerText = '50 грн';
		deliveryEl.classList.remove('free');
	}
}
