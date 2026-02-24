import { IPredicateComparison } from "../base/predicateComparison/IPredicateComparison";
import { EPredicateIdentifier } from "../base/TPredicate";
import { IValueExtractor } from "../base/valueExtractor/IValueExtractor";
import { TLessThanPredicate } from "./TLessThanPredicate";

export class LessThanPredicateComparison<
  T,
  TValueType,
> extends IPredicateComparison<T> {
  private predicate: TLessThanPredicate;
  private valueExtractor: IValueExtractor<T, TValueType>;
  constructor(
    predicate: TLessThanPredicate,
    valueExtractor: IValueExtractor<T, TValueType>,
  ) {
    super(EPredicateIdentifier.LESS_THAN);
    this.predicate = predicate;
    this.valueExtractor = valueExtractor;
  }

  validate = (content: T) => {
    let isValid: boolean = true;
    this.valueExtractor.iterateOverPredicateConditions(
      (expect, actual) => {
        if (expect < actual) {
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
