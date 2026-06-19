import { ICompoundPredicateComparison } from "../base/predicateComparison/ICompoundPredicateComparison";

export class OrPredicateComparison<T> extends ICompoundPredicateComparison<T> {
  constructor() {
    super("or");
  }
  public validate(content: T): boolean {
    return this.childrenPredicates.reduce(
      (accResult, currentPredicate) =>
        accResult || currentPredicate.validate(content),
      false,
    );
  }
}
