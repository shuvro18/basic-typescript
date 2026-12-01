# Type vs Interface in TypeScript

One of the most common questions in TypeScript is: should I use `type` or `interface`?

Both can describe the shape of an object, but they have important differences.

**Interfaces** are best for object shapes. They support declaration merging, so you can declare the same interface multiple times and TypeScript will combine them. They can also be extended easily, which makes them useful for public APIs and object-oriented patterns.

**Types** are more flexible. With `type` you can create unions, intersections, tuples, and even complex mapped types. Types do not support declaration merging, but they give you more power when working with advanced type logic.

Here’s a simple rule many developers follow:

- Use `interface` when defining object shapes that might be extended later.
- Use `type` when you need unions, intersections, or more advanced types.

In modern TypeScript the two are often interchangeable for simple objects. Many teams just pick one style and stick with it. The real difference only matters when you need merging (interface) or advanced type features (type).

Choose the one that best fits what you’re trying to model.


Here are some examples:

**Declaration Merging** (`interface` **Only**)
You can declare the same `interface` more than once, and TypeScript merges the properties together. Doing this with `type` causes a duplicate identifier error.

```ts
interface User {
  id: number;
  name: string;
}

// Merged automatically with the User interface above
interface User {
  email: string;
}

const user: User = {
  id: 1,
  name: "Amina",
  email: "amina@example.com",
};
```

**Extending Object Shapes**
Both `interface` and `type` can build on existing structures, though `interface` uses `extends` and `type` uses intersection (`&`)

```ts
interface BaseEntity {
  id: string;
  createdAt: Date;
}

interface Article extends BaseEntity {
  title: string;
  published: boolean;
}

type AdminBadge = {
  role: "admin";
};

type AdminArticle = Article & AdminBadge;
```