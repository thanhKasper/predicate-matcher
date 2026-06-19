import { TUnionPredicate } from "../base/TPredicate";

declare global {
  namespace PredicateMatcher {
    interface CustomPredicateTypes<T = unknown> {
      or: TUnionPredicate<T>[];
    }
  }
}

export {};
