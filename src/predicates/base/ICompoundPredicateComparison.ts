import { IPredicateComparison } from "./IPredicateComparison";

export abstract class ICompoundPredicateComparison<
  T,
> extends IPredicateComparison<T> {
  protected childrenPredicates: IPredicateComparison<T>[] = [];
  public abstract addPredicate(predicate: IPredicateComparison<T>): void;
}
