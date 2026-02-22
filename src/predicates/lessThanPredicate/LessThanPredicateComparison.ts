import { IPredicateComparison } from "../base/IPredicateComparison";
import { IValueExtractor } from "../base/IValueExtractor";
import { EPredicateIdentifier } from "../base/TPredicate";
import { TLessThanPredicate } from "./TLessThanPredicate";

export class LessThanPredicateComparison<
  T,
  TValueType,
> extends IPredicateComparison<T> {
  private predicate: TLessThanPredicate<T>;
  private valueExtractor: IValueExtractor<T, TValueType>;
  constructor(
    predicate: TLessThanPredicate<T>,
    valueExtractor: IValueExtractor<T, TValueType>,
  ) {
    super(EPredicateIdentifier.LESS_THAN);
    console.log("Less than predicate IN CONSTRUCTOR: ", predicate);
    this.predicate = predicate;
    this.valueExtractor = valueExtractor;
  }

  validate = (content: T) => {
    console.log("Validate less than");
    console.log(content);
    let isValid: boolean = true;
    this.valueExtractor.iterateOverPredicateConditions(
      (expect, actual) => {
        console.log("Expect: ", expect);
        console.log("Actual: ", actual);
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
