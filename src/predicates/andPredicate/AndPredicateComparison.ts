import { ICompoundPredicateComparison } from "../base/predicateComparison/ICompoundPredicateComparison";
import { IPredicateComparison } from "../base/predicateComparison/IPredicateComparison";

export class AndPredicateComparison<T> extends ICompoundPredicateComparison<T> {
  constructor() {
    super("and");
  }
  public addPredicate(predicate: IPredicateComparison<T>): void {
    this.childrenPredicates.push(predicate);
  }
  public validate(content: T): boolean {
    return this.childrenPredicates.reduce((accResult, current) => {
      return accResult && current.validate(content);
    }, true);
  }
}
