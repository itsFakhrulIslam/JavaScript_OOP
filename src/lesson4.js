function myInfo() {
  this.name = "miraj hossen";
  this.age = 24;
  this.address = "dhaka narayanganj";
  this.sayHi = () => {
    console.log(`hello mr. ${this.name}`);
  };
}

const myInfo_instance = new myInfo();

console.log(myInfo_instance);
console.log(myInfo_instance.sayHi());
