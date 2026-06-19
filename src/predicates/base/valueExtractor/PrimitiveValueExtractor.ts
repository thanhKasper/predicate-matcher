import { EPredicateIdentifier, TPredicate } from "../TPredicate";
import { IValueExtractor } from "./IValueExtractor";

export class PrimitiveValueExtractor<T> implements IValueExtractor<T, T> {
  public iterateOverPredicateConditions(
    callback: (expect: T, actual: T) => void,
    predicateKey: EPredicateIdentifier,
    actual: T,
    leafPredicate: TPredicate<T>,
  ): void {
    if (!leafPredicate[predicateKey]) return;
    callback(leafPredicate[predicateKey], actual);
  }
}
