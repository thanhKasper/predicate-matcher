import { EPredicateIdentifier, TPredicate } from "./TPredicate";

export interface IValueExtractor<T, TValueType> {
  iterateOverPredicateConditions(
    callback: (expect: TValueType, actual: TValueType) => void,
    predicateKey: EPredicateIdentifier,
    actual: T,
    leafPredicate: TPredicate,
  ): void;
}
