import { matchesPredicate } from "./predicates/utils";

// This will be a test place to build a predicate matcher
interface Student {
  name: string;
  age: number;
  courses: string[];
}
console.log(
  matchesPredicate<Student>(
    {
      name: "Kieu Tien Thanh",
      age: 23,
      courses: ["CO2001", "CO3025", "CO4011"],
    },
    {
      and: [
        {
          equal: {
            age: 23,
          },
        },
        {
          equal: {
            "courses.[1]": "CO3025",
          },
        },
      ],
    },
  ),
);
