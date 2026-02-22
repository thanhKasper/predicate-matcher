import { IPredicateComparison } from "./IPredicateComparison";
import { TPredicate } from "./TPredicate";

export abstract class ICompoundPredicateComparison<
  T,
> extends IPredicateComparison<T> {
  protected childrenPredicates: IPredicateComparison<T>[] = [];
  public abstract addPredicate(predicate: TPredicate<T>): void;
}
