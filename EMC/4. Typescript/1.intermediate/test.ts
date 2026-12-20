// npx tsc --noEmit test.ts -> to run ts in vs integrated terminal

// Primitive
let data: number = 10;
let userName: string = "vijay";
let check: boolean = true;

// Non-Primitive
let arr: number[] = [1, 2, 3, 4];
let strs: string[] = ["vijay", "anand"];

let datas: any[] = [1, "vijay", true];

// customized data type
type User = {
  name: string;
  age: number;
  address: {
    // address1: string;
    // address2: string;
    // address3: string;
    // address4: string;
    // address5: string;
    // address6: string;
    [key: string]: string;
    // zipCode: number;
  };
};

let user: User = {
  name: "vijay",
  age: 44,
  address: {
    address1: "abc",
    address2: "xyz",
    zipCode: "123456",
  },
};


// Function
function sum(a: number, b: number): void {
  return;
  // return a + b
  // return{
  //     ans: a + b
  // }
}
const ans = sum(1, 2);


// // Normal function,not Genetic
// function getNumber(val: number): number {
//     return val
// }

// function getString(val: string): string {
//     return val
// }

// function getBoolean(val: boolean): boolean {
//     return val
// }

//Generic
function getValue<T>(val: T): T {
  return val;
}

const num = getValue<number>(100);
const str = getValue<string>("vijay");
const boo = getValue<boolean>(true);


// Generics
function getFirstDataFromArray<T>(arr: T[]): T | undefined {
    return arr[0]
}

const first = getFirstDataFromArray<number>([100, 300, 500, 600])
const first1 = getFirstDataFromArray<number>([])