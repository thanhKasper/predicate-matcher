import { IPredicateComparison } from "../IPredicateComparison";
import { EPredicateIdentifier, TPredicate } from "../TPredicate";

export interface IPredicateBuilder<T> {
  build(predicate: TPredicate): IPredicateComparison<T>;
  // getCurrentPredicateIdentifier(predicate: TPredicate<T>): EPredicateIdentifier;
  // isLeafPredicate(predicate: TPredicate<T>): boolean;
}
