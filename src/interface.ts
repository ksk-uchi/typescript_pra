// type AddFn = (a: number, b: number) => number;

interface AddFn {
  (a: number, b: number): number;
}

let add: AddFn;

add = (n1: number, n2: number) => {
  return n1 + n2;
};

interface Named {
  readonly name: string;
  outputName?: string;
}

interface Greetable extends Named {
  greet(phrase: string): void;
}

interface HasAge {
  age: number;
}

class NewPerson implements Greetable, HasAge {
  constructor(public name: string, public age: number) {}

  greet(phrase: string) {
    console.log(`${phrase} ${this.name} ${this.age}`);
  }
}

let user1: Greetable;

user1 = new NewPerson("Max", 30);
user1.greet("Hello I am");
