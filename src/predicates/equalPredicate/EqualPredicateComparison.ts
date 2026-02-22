import { IPredicateComparison } from "../base/IPredicateComparison";
import { IValueExtractor } from "../base/IValueExtractor";
import { EPredicateIdentifier } from "../base/TPredicate";
import { TEqualPredicate } from "./TEqualPredicate";

export class EqualPredicateComparison<
  T,
  TValueType,
> extends IPredicateComparison<T> {
  private predicate: TEqualPredicate<T>;
  private valueExtractor: IValueExtractor<T, TValueType>;
  constructor(
    predicate: TEqualPredicate<T>,
    valueExtractor: IValueExtractor<T, TValueType>,
  ) {
    super(EPredicateIdentifier.EQUAL);
    console.log("Equal predicate in constructor: ", predicate);
    this.predicate = predicate;
    this.valueExtractor = valueExtractor;
  }

  validate = (content: T) => {
    let isValid: boolean = true;
    this.valueExtractor.iterateOverPredicateConditions(
      (expect, actual) => {
        if (expect !== actual) {
          isValid = false;
        }
      },
      this.predicateIdentifier,
      content,
      this.predicate,
    );
    return isValid;
  };
}
