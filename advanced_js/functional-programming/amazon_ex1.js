const user = {
    name: "Klaus",
    active: true,
    cart: [],
    purchases: [],
    history: [],
}

const addToCart = function ( id, name, price) {
    if (!user.active) return;
    priceWithTax = price + ( price * 0.3 );
    user.cart.push(
        {
            id,
            name,
            price: priceWithTax
        }
    )
    trackHistory("cart", name);
}

const buyItem = function ( productId ) {
    if (!user.active) return;
    let element = null;
    const updatedCart = user.cart.filter(function(el) {
        if (el.id === productId) element = el
        return el.id !== productId
    })
    if (element) user.purchases.push(element);
    user.cart = updatedCart
    trackHistory("purchase", element.name);
}

const trackHistory = function ( type, product)  {
    const message = type === "purchase" ? `Customer ${user.name} purchased ${product}` : `Customer ${user.name} added ${product} to the cart`;
    user.history.push({type, message});
}

addToCart(1, "product 1", 300);
addToCart(2, "product 2", 400);
addToCart(3, "product 3", 500);

buyItem(1)
console.log(user);
