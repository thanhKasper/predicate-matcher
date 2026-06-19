import { DetectPredicateBuilder } from "./predicateBuilder/DetectPredicateBuilder";
import { IPredicateBuilder } from "./predicateBuilder/IPredicateBuilder";
import { IPredicateComparison } from "./predicateComparison/IPredicateComparison";
import { TPredicate } from "./TPredicate";

export class PredicateTreeConstruct<T = unknown> {
  private predicateBuilder: IPredicateBuilder<T>;
  constructor() {
    this.predicateBuilder = new DetectPredicateBuilder(this);
  }

  changePredicateBuilder(newPredicateBuilder: IPredicateBuilder<T>) {
    this.predicateBuilder = newPredicateBuilder;
  }

  buildTree(predicate: TPredicate): IPredicateComparison<T> {
    return this.predicateBuilder.build(predicate);
  }
}
