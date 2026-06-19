import { IPredicateComparison } from "../base/predicateComparison/IPredicateComparison";
import { TPredicate } from "../base/TPredicate";
import { IValueExtractor } from "../base/valueExtractor/IValueExtractor";

export class LessThanPredicateComparison<
  T,
  TValueType,
> extends IPredicateComparison<T> {
  private predicate: TPredicate;
  private valueExtractor: IValueExtractor<T, TValueType>;
  constructor(
    predicate: TPredicate,
    valueExtractor: IValueExtractor<T, TValueType>,
  ) {
    super("lessThan");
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
