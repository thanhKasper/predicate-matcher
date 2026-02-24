import { AndPredicateComparison } from "../../andPredicate/AndPredicateComparison";
import { EqualPredicateComparison } from "../../equalPredicate/EqualPredicateComparison";
import { LessThanPredicateComparison } from "../../lessThanPredicate/LessThanPredicateComparison";
import { IPredicateComparison } from "../predicateComparison/IPredicateComparison";
import { NonePredicateComparison } from "../predicateComparison/NonePredicateComparison";
import { EPredicateIdentifier, TPredicate } from "../TPredicate";
import { IValueExtractor } from "../valueExtractor/IValueExtractor";

export const predicateComparionRegistry: Record<
  EPredicateIdentifier,
  <T, TValueType>(kwargs?: {
    predicate: TPredicate<TValueType>;
    valueExtractor: IValueExtractor<T, TValueType>;
  }) => IPredicateComparison<T>
> = {
  [EPredicateIdentifier.EMPTY]: () =>
    new NonePredicateComparison(EPredicateIdentifier.EMPTY),
  [EPredicateIdentifier.EQUAL]: (kwargs) => {
    if (!kwargs)
      throw new Error("This predicate require arguments, please provide");
    const { predicate, valueExtractor } = kwargs;
    return new EqualPredicateComparison(predicate, valueExtractor);
  },
  [EPredicateIdentifier.AND]: () => new AndPredicateComparison(),
  [EPredicateIdentifier.LESS_THAN]: (kwargs) => {
    if (!kwargs)
      throw new Error("This predicate require arguments, please provide");
    const { predicate, valueExtractor } = kwargs;
    return new LessThanPredicateComparison(predicate, valueExtractor);
  },
};
