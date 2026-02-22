import { IPredicateComparison } from "../base/IPredicateComparison";
import { IValueExtractor } from "../base/IValueExtractor";
import { IPredicateBuilder } from "../base/predicateBuilder/IPredicateBuilder";
import { TPredicate } from "../base/TPredicate";
import { PathAccessValueExtractor } from "../implementation/PathAccessValueExtractor";
import { PrimitiveValueExtractor } from "../implementation/PrimitiveValueExtractor";
import { EqualPredicateComparison } from "./EqualPredicateComparison";

export class EqualPredicateBuilder<T> implements IPredicateBuilder<T> {
  build(predicate: TPredicate): IPredicateComparison<T> {
    let valueExtractor: IValueExtractor<T, unknown>;
    if (typeof predicate.equal === "object") {
      valueExtractor = new PathAccessValueExtractor();
    } else {
      valueExtractor = new PrimitiveValueExtractor();
    }
    return new EqualPredicateComparison(predicate, valueExtractor);
  }
}
