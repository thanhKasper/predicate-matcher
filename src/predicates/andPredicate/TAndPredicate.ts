import { TUnionPredicate } from "../base/TPredicate";

declare global {
  namespace PredicateMatcher {
    interface CustomPredicateTypes<T = unknown> {
      and: TUnionPredicate<T>[];
    }
  }
}

export {};
