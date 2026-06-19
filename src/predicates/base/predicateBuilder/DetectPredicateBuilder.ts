import { IPredicateComparison } from "../predicateComparison/IPredicateComparison";
import { NonePredicateComparison } from "../predicateComparison/NonePredicateComparison";
import { PredicateTreeConstruct } from "../PredicateTreeConstruct";
import { EPredicateIdentifier, TPredicate } from "../TPredicate";
import { CompoundPredicateBuilder } from "./CompoundPredicateBuilder";
import { IPredicateBuilder } from "./IPredicateBuilder";
import { LeafPredicateBuilder } from "./LeafPredicateBuilder";
import { getPredicateContent } from "./utils";

export class DetectPredicateBuilder<T> implements IPredicateBuilder<T> {
  private predicateTree: PredicateTreeConstruct;
  constructor(predicateTreeConstruct: PredicateTreeConstruct<T>) {
    this.predicateTree = predicateTreeConstruct;
  }
  build(predicate: TPredicate): IPredicateComparison<T> {
    const predicateContent = getPredicateContent(predicate);
    if (!predicateContent) {
      return new NonePredicateComparison("empty");
    } else if (Array.isArray(predicateContent)) {
      this.predicateTree.changePredicateBuilder(
        new CompoundPredicateBuilder<T>(this.predicateTree),
      );
      return this.predicateTree.buildTree(predicate);
    } else {
      this.predicateTree.changePredicateBuilder(new LeafPredicateBuilder());
      return this.predicateTree.buildTree(predicate);
    }
  }
}
