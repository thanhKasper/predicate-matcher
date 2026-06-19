import { IPredicateComparison } from "./IPredicateComparison";

export abstract class ICompoundPredicateComparison<
  T,
> extends IPredicateComparison<T> {
  protected childrenPredicates: IPredicateComparison<T>[] = [];
  public addPredicate(predicate: IPredicateComparison<T>): void {
    this.childrenPredicates.push(predicate);
  }
}
