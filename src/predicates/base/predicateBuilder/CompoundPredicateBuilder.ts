import { ICompoundPredicateComparison } from "../predicateComparison/ICompoundPredicateComparison";
import { IPredicateComparison } from "../predicateComparison/IPredicateComparison";
import { PredicateTreeConstruct } from "../PredicateTreeConstruct";
import { TPredicate } from "../TPredicate";
import { DetectPredicateBuilder } from "./DetectPredicateBuilder";
import { IPredicateBuilder } from "./IPredicateBuilder";
import { predicateComparisonRegistry } from "./predicateRegistry";
import { getPredicateContent, getPredicateIdentifier } from "./utils";

// This State design pattern is overkill consider an easier solution, this is for learning purposes.
export class CompoundPredicateBuilder<T> implements IPredicateBuilder<T> {
  private predicateTree: PredicateTreeConstruct;
  constructor(predicateTree: PredicateTreeConstruct) {
    this.predicateTree = predicateTree;
  }
  build(predicate: TPredicate<TPredicate[]>): IPredicateComparison<T> {
    const predicates = getPredicateContent(predicate) ?? [];
    const andPredicateComparison = predicateComparisonRegistry[
      getPredicateIdentifier(predicate)
    ]() as ICompoundPredicateComparison<T>;

    for (const predicate of predicates) {
      this.predicateTree.changePredicateBuilder(
        new DetectPredicateBuilder(this.predicateTree),
      );
      andPredicateComparison.addPredicate(
        this.predicateTree.buildTree(predicate),
      );
    }

    return andPredicateComparison;
  }
}
