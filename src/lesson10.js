class product {
  set setProductName(value) {
    this.productName = value;
  }

  get getProductName() {
    return this.productName;
  }
}

let apple = new product();
apple.setProductName = 'Red Apple'
console.log(apple.getProductName);
