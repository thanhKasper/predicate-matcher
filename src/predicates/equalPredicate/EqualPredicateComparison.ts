import { IPredicateComparison } from "../base/predicateComparison/IPredicateComparison";
import { EPredicateIdentifier } from "../base/TPredicate";
import { IValueExtractor } from "../base/valueExtractor/IValueExtractor";
import { TEqualPredicate } from "./TEqualPredicate";

export class EqualPredicateComparison<
  T,
  TValueType,
> extends IPredicateComparison<T> {
  private predicate: TEqualPredicate;
  private valueExtractor: IValueExtractor<T, TValueType>;
  constructor(
    predicate: TEqualPredicate,
    valueExtractor: IValueExtractor<T, TValueType>,
  ) {
    super(EPredicateIdentifier.EQUAL);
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
