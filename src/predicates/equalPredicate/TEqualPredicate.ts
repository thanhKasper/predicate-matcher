import { TObjectCondition } from "../base/TPredicate";

declare global {
  namespace PredicateMatcher {
    interface CustomPredicateTypes<T = unknown> {
      equal: TObjectCondition<T> | T;
    }
  }
}

export {};
