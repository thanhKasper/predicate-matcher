import { matchesPredicate } from "./predicates/utils";

// This will be a test place to build a predicate matcher
interface Student {
  name: string;
  age: number;
  courses: string[];
  family: {
    name: string;
    relationship: string;
  }[];
}

console.log(
  matchesPredicate<Student>(
    {
      name: "Kieu Tien Thanh",
      age: 23,
      courses: ["CO2001", "CO3025", "CO4011"],
      family: [
        {
          name: "NVA",
          relationship: "Father",
        },
        {
          name: "TTB",
          relationship: "mother",
        },
      ],
    },
    {
      or: [
        {
          equal: {
            age: 12,
          },
        },
        {
          and: [
            {
              lessThan: {
                "family.[$last].name": "TTB",
              },
            },
          ],
        },
      ],
    },
  ),
);
