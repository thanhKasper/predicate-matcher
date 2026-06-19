import { TObjectCondition } from "../base/TPredicate";

declare global {
  namespace PredicateMatcher {
    interface CustomPredicateTypes<T = unknown> {
      lessThan: TObjectCondition<T> | T;
    }
  }
}

export {};
