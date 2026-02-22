import { IPredicateComparison } from "../IPredicateComparison";
import { TPredicate } from "../TPredicate";

export interface IPredicateBuilder<T> {
  build(predicate: TPredicate): IPredicateComparison<T>;
}
