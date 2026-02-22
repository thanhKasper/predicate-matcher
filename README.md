# Predicate Matcher

A small library written in Typescript supporting the value matching for multiple use cases.

# Features

- Supporting complex conditional matching to support further use cases.
- Matching with Primitive type or Reference type.
- Allow to define new conditional matching by adhering to the predefined interface
- Type recommendation to ensure the user complying to the predicate format.

# APIs

## `matchesPredicate<T>(content: T, predicate: TUnionPredicate<T>): boolean`

A function to perform the predicate matching return true if the `content` satisfy all the condition defined by the `predicate`

```typescript
interface Animal {
  type: string;
  name: string;
  age: number;
}

const myAnimal: Animal = {
  type: "dog",
  name: "Teo",
  age: 12,
};

const animalPredicate: IUnionPredicate = {
  equal: {
    type: "dog",
  },
};

const unmatchPredicate: IUnionPredicate = {
  equal: {
    age: 13,
  },
};

matchesPredicate<Animal>(myAnimal, animalPredicate); // return true
matchesPredicate<Animal>(myAnimal, unmatchPredicate); // return false
```
