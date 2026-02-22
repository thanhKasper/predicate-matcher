import { IPredicateComparison } from "../base/IPredicateComparison";
import { IValueExtractor } from "../base/IValueExtractor";
import { IPredicateBuilder } from "../base/predicateBuilder/IPredicateBuilder";
import { PathAccessValueExtractor } from "../implementation/PathAccessValueExtractor";
import { PrimitiveValueExtractor } from "../implementation/PrimitiveValueExtractor";
import { LessThanPredicateComparison } from "./LessThanPredicateComparison";
import { TLessThanPredicate } from "./TLessThanPredicate";

export class LessThanPredicateBuilder<T> implements IPredicateBuilder<T> {
  build(predicate: TLessThanPredicate<unknown>): IPredicateComparison<T> {
    let valueExtractor: IValueExtractor<T, unknown>;
    if (typeof predicate.lessThan === "object") {
      valueExtractor = new PathAccessValueExtractor();
    } else {
      valueExtractor = new PrimitiveValueExtractor();
    }
    return new LessThanPredicateComparison(predicate, valueExtractor);
  }
}
