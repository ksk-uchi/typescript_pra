/*
 - タプルに要素を追加してもエラーにならない
*/
const aaa: [number, number, number] = [1, 2, 3];

console.log(aaa);
aaa.push(4);
console.log(aaa);

/*
 - readonly が難しい
*/
interface SomethingInterface {
  readonly prop: string;
}

// readonly の実装なのに readonly をつけなくてもエラーにならない
class Something implements SomethingInterface {
  constructor(public prop: string) {}
}

// readonly にしていないクラスで型を縛っていると prop を上書きしてもエラーにならない
let item: Something;
item = new Something("abc");
item.prop = "def";

console.log(item);

// インターフェースの方で型を縛っておくとエラーにしてくれる
let item2: SomethingInterface;
item2 = new Something("abc");
// item2.prop = "def";

/*
  - 交差型に対する型ガードができていない？
*/
type Admin = {
  name: string;
  previleges: string[];
};

type Employee = {
  name: string;
  startDate: Date;
};

type ElevatedEmployee = Admin & Employee;

const e1: ElevatedEmployee = {
  name: "Max",
  previleges: ["create-server"],
  startDate: new Date(),
};

type UnknownEmployee = Employee | Admin;

// UnknownEmployee は Employee or Admin なので Admin & Employee なオブジェクトを入れるとエラーになるべきでは？
function printEmployeeInformation(emp: UnknownEmployee) {
  console.log(emp.name);
  if ("previleges" in emp) {
    console.log("Privileges: " + emp.previleges);
  }
  if ("startDate" in emp) {
    console.log("Start Date: " + emp.startDate);
  }
}

printEmployeeInformation(e1);
