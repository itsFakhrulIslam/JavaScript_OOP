class math {
  constructor(num, num1) {
    let add = num + num1;
    let sub = num - num1;
    let mul = num * num1;
    let div = num / num1;

    console.log(`add ${add}`);
    console.log(`sub ${sub}`);
    console.log(`mul ${mul}`);
    console.log(`div ${div}`);
  }
}

let result = new math(10, 20);

class greet {
  constructor(name = "guest") {
    console.log(`hello ${name}`);
  }
}
let say = new greet()
let sayMiraj = new greet('miraj')