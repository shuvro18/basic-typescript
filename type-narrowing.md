# What is Type Narrowing in TypeScript?

TypeScript is great at catching errors early, but sometimes the type of a value isn’t clear right away. That’s where **type narrowing** comes in.

Type narrowing is the process of refining a broad type into a more specific one based on runtime checks. Once TypeScript understands the more specific type, it gives you better autocomplete and safer code.

Here are three practical ways to narrow types:

### 1. Using `typeof`
The `typeof` operator is perfect for checking primitive types like `string`, `number`, or `boolean`.
so here value can be either string or number. if the value is a string 

```ts
function printValue(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase()); // narrowed to string
  } else {
    console.log(value.toFixed(2)); // narrowed to number
  }
}
```

### 2. Using instanceofUse `instanceof`
 when working with class instances.

 ```ts
 class Dog {
  bark() {
    console.log("Woof!");
  }
}

class Cat {
  meow() {
    console.log("Meow!");
  }
}

function makeSound(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    animal.bark(); // narrowed to Dog
  } else {
    animal.meow(); // narrowed to Cat
  }
}
```

### 3. Using the in `operator`
The `in` operator checks whether a property exists on an object. It’s useful when dealing with different object shapes.

```ts
type Car = { drive: () => void };
type Boat = { sail: () => void };

function move(vehicle: Car | Boat) {
  if ("drive" in vehicle) {
    vehicle.drive(); // narrowed to Car
  } else {
    vehicle.sail(); // narrowed to Boat
  }
}
```

Type narrowing bridges the gap between JavaScript’s dynamic runtime behavior and TypeScript’s static type safety. Instead of forcing types with as assertions (which bypass compiler checks and hide bugs), rely on typeof, in, discriminated unions, and custom type predicates so the compiler can verify your logic automatically.