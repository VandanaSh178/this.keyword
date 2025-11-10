const cart={
  items:[],
  total:0,

  addItem(name,price){
    this.items.push({name,price});
    this.total+=price;
    this.renderCart();
  },

  renderCart(){
    const list=document.getElementById('cart-list');
    const totalEl=document.getElementById('total');
    list.innerHTML='';
    this.items.forEach(item=>{
      const li=document.createElement('li');
      li.textContent=`${item.name}-$${item.price}`;
      list.appendChild(li);
    });
    totalEl.textContent=this.total;
  }
};

// Event listener for Add buttons
const buttons = document.querySelectorAll('.add-btn');

buttons.forEach(function (btn) {
  btn.addEventListener('click', function() {
    // "this" refers to the clicked button
    const product = this.parentElement;
    const name = product.querySelector('h3').textContent;
    const price = parseInt(product.querySelector('p').textContent.replace('$', ''));

    // Use "this" inside object method
    cart.addItem(name, price);
  });
});
