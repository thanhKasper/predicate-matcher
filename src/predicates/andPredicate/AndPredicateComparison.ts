import { ICompoundPredicateComparison } from "../base/ICompoundPredicateComparison";
import { TPredicate } from "../base/TPredicate";

export class AndPredicateComparison<
  T,
> extends ICompoundPredicateComparison<T> {
    public addPredicate(predicate: TPredicate<T>): void {
        throw new Error("Method not implemented.");
    }
    public validate(content: T): boolean {
        throw new Error("Method not implemented.");
    }
}
