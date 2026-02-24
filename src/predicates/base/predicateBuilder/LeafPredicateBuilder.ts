import { PathAccessValueExtractor } from "../valueExtractor/PathAccessValueExtractor";
import { PrimitiveValueExtractor } from "../valueExtractor/PrimitiveValueExtractor";
import { IPredicateComparison } from "../IPredicateComparison";
import { IValueExtractor } from "../IValueExtractor";
import { TObjectCondition, TPredicate } from "../TPredicate";
import { IPredicateBuilder } from "./IPredicateBuilder";
import { predicateComparionRegistry } from "./predicateRegistry";
import { getPredicateIdentifier } from "./utils";

// This State design pattern is overkill consider an easier solution, this is for learning purposes.
export class LeafPredicateBuilder<T> implements IPredicateBuilder<T> {
  build(
    predicate: TPredicate<TObjectCondition<T> | T>,
  ): IPredicateComparison<T> {
    let valueExtractor: IValueExtractor<T>;
    if (typeof predicate[getPredicateIdentifier(predicate)] !== "object") {
      valueExtractor = new PrimitiveValueExtractor();
    } else {
      valueExtractor = new PathAccessValueExtractor();
    }
    const leafPredicateComparison = predicateComparionRegistry[
      getPredicateIdentifier(predicate)
    ]({ predicate, valueExtractor });

    return leafPredicateComparison;
  }
}
