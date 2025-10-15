const { Basket, addToBasket, removeFromBasket } = require('./ecommerce');
const assert = require('assert');

// Créer un panier vide
const basket = new Basket();
assert.strictEqual(basket.totalPrice, 0);
assert.deepStrictEqual(basket.items, []);
console.log('Panier initial créé avec succès.');

// Ajouter un produit       
const item = { name: "Carte mère", price: 100 };
addToBasket(basket, item);
assert.strictEqual(basket.totalPrice, 100);
assert.deepStrictEqual(basket.items, [item]);
console.log('Produit ajouté avec succès.');
// Vérifier que basket.totalPrice vaut 100 après l’ajout
assert.strictEqual(basket.totalPrice, 100);
console.log('Le total du panier est correct après l\'ajout.');
// Ajouter un autre produit
const item2 = { name: "Processeur", price: 200 };
addToBasket(basket, item2);
assert.strictEqual(basket.totalPrice, 300);
assert.deepStrictEqual(basket.items, [item, item2]);
console.log('Deuxième produit ajouté avec succès.');

// Vérifier que basket.totalPrice vaut 300 après l’ajout
assert.strictEqual(basket.totalPrice, 300);
console.log('Le total du panier est correct après l\'ajout du deuxième produit.');
// Retirer un produit
removeFromBasket(basket, item);
assert.strictEqual(basket.totalPrice, 200);
assert.deepStrictEqual(basket.items, [item2]);
console.log('Produit retiré avec succès.');     
// Vérifier que basket.totalPrice vaut 200 après le retrait
assert.strictEqual(basket.totalPrice, 200);
console.log('Le total du panier est correct après le retrait.');    
console.log('Tous les tests sont passés avec succès.');

/*Question 3*/

function testAddRemove() {
  const basket = new Basket();
  const item = { name: "Carte mère", price: 100 };
    addToBasket(basket, item);
    assert.strictEqual(basket.totalPrice, 100);
    assert.deepStrictEqual(basket.items, [item]);
    console.log('Produit ajouté avec succès dans testAddRemove.');
    removeFromBasket(basket, item);
    assert.strictEqual(basket.totalPrice, 0);
    assert.deepStrictEqual(basket.items, []);
    console.log('Produit retiré avec succès dans testAddRemove.');
    console.log('testAddRemove a réussi toutes les vérifications.');
}   
testAddRemove();

/*Question 4 */

function transactionAllowed(user, amount) {
  return user.balance >= amount;
}
function testTransactionAllowed() {
  const user = { balance: 500 };
  assert.strictEqual(transactionAllowed(user, 400), true);
  console.log('Transaction de 400€ autorisée comme prévu.');
  assert.strictEqual(transactionAllowed(user, 600), false);
  console.log('Transaction de 600€ refusée comme prévu.');
  console.log('testTransactionAllowed a réussi toutes les vérifications.');
}
testTransactionAllowed();

/*Question 5 */

function payBasket(user, basket) {
  if (transactionAllowed(user, basket.totalPrice)) {
    user.balance -= basket.totalPrice;
    basket.items = [];
    basket.totalPrice = 0;
    return true;
  }
    return false;
}
function testPayBasket() {
    const user = { balance: 500 };
    const basket = new Basket([{ name: "Carte graphique", price: 300 }], 300);
    const firstPayment = payBasket(user, basket);
    assert.strictEqual(firstPayment, true);
    assert.strictEqual(user.balance, 200);
    assert.strictEqual(basket.totalPrice, 0);
    assert.deepStrictEqual(basket.items, []);
    console.log('Premier paiement réussi, solde et panier mis à jour correctement.');
    const secondPayment = payBasket(user, basket);
    assert.strictEqual(secondPayment, false);
    assert.strictEqual(user.balance, 200);
    console.log('Second paiement échoué comme prévu, solde inchangé.');
    console.log('testPayBasket a réussi toutes les vérifications.');
}
testPayBasket();

/* Question 6 */


function testAdd() {
  try {
    const basket = new Basket();
    const item = { name: "Carte mère", price: 100 };
    addToBasket(basket, item);
    assert.strictEqual(basket.totalPrice, 100);
    assert.deepStrictEqual(basket.items, [item]);
    return true;
  } catch (error) {
    return false;
  } 
}
function testRemove() {
  try {
    const basket = new Basket();
    const item = { name: "Carte mère", price: 100 };
    addToBasket(basket, item);
    removeFromBasket(basket, item);
    assert.strictEqual(basket.totalPrice, 0);
    assert.deepStrictEqual(basket.items, []);
    return true;
  } catch (error) {
    return false;
  } 
}

function testAppEcommerce() {
  let success = true;
  success = success && testAdd();
  success = success && testRemove();
  success = success && testAddRemove();
  success = success && testTransactionAllowed();
  success = success && testPayBasket();
  if (success) {
    console.log("OK");
  } else {
    console.log("ERREUR");
  }
}   
testAppEcommerce(); 
