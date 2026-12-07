//! its called object litaral

const myInfo = {
  name: "fakhrul islam",
  age: 25,
  addreess: "Dhaka narayan",
  sayHello: () => {
    console.log(`hello ${myInfo.name}`);
  },
};
console.log(myInfo);
console.log(myInfo.sayHello());