import { AndPredicateComparison } from "../../andPredicate/AndPredicateComparison";
import { EqualPredicateComparison } from "../../equalPredicate/EqualPredicateComparison";
import { LessThanPredicateComparison } from "../../lessThanPredicate/LessThanPredicateComparison";
import { OrPredicateComparison } from "../../orPredicate/orPredicateComparison";
import { IPredicateComparison } from "../predicateComparison/IPredicateComparison";
import { NonePredicateComparison } from "../predicateComparison/NonePredicateComparison";
import { EPredicateIdentifier, TPredicate } from "../TPredicate";
import { IValueExtractor } from "../valueExtractor/IValueExtractor";

type FactoryMethod = <T, TValueType = unknown>(kwargs?: {
  predicate: TPredicate<TValueType>;
  valueExtractor: IValueExtractor<T, TValueType>;
}) => IPredicateComparison<T>;

export const predicateComparisonRegistry: {
  [k: string]: FactoryMethod;
} = {
  empty: () => new NonePredicateComparison("empty"),
  equal: (kwargs) => {
    if (!kwargs)
      throw new Error("This predicate require arguments, please provide");
    const { predicate, valueExtractor } = kwargs;
    return new EqualPredicateComparison(predicate, valueExtractor);
  },
  and: () => new AndPredicateComparison(),
  lessThan: (kwargs) => {
    if (!kwargs)
      throw new Error("This predicate require arguments, please provide");
    const { predicate, valueExtractor } = kwargs;
    return new LessThanPredicateComparison(predicate, valueExtractor);
  },
  or: () => new OrPredicateComparison(),
};

export function registerPredicateComparison<T>(
  identifier: EPredicateIdentifier,
  factory: <T, TValueType = unknown>(kwargs?: {
    predicate: TPredicate<TValueType>;
    valueExtractor: IValueExtractor<T, TValueType>;
  }) => IPredicateComparison<T>,
) {
  predicateComparisonRegistry[identifier] = factory;
}
