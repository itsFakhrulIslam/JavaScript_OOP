//! কনস্ট্রাক্টর মেথড ব্যবহার করে ক্লাসের মধ্যকার এক্সিস্টিং প্রপার্টিগুলোর মান অথবা ভ্যালু চেঞ্জ করে দেওয়া

class calculation {
  num = 10;
  num1 = 20;

  constructor(newNum = 0, newNum1 = 0) {
    this.num = newNum;
    this.num1 = newNum1;
  }

  add2num() {
    return this.num + this.num1;
  }
}

let result = new calculation();
let result1 = new calculation(100, 200);

console.log(result.add2num());
console.log(result1.add2num());
