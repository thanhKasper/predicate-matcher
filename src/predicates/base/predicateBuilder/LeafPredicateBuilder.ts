import { PathAccessValueExtractor } from "../valueExtractor/PathAccessValueExtractor";
import { PrimitiveValueExtractor } from "../valueExtractor/PrimitiveValueExtractor";
import { TObjectCondition, TPredicate } from "../TPredicate";
import { IPredicateBuilder } from "./IPredicateBuilder";
import { predicateComparisonRegistry } from "./predicateRegistry";
import { getPredicateIdentifier } from "./utils";
import { IPredicateComparison } from "../predicateComparison/IPredicateComparison";
import { IValueExtractor } from "../valueExtractor/IValueExtractor";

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
    const leafPredicateComparison = predicateComparisonRegistry[
      getPredicateIdentifier(predicate)
    ]({ predicate, valueExtractor });

    return leafPredicateComparison;
  }
}
