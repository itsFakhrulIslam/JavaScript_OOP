class personInfo {
  name = "miraj hossen";
  age = 24;
  address = "dhaka narayanganj";
  greet() {
    console.log(`hey ${this.name}`);
  }
}

const miraj =new personInfo()
const siraj=new personInfo()
console.log(miraj.name);
console.log(siraj.greet());