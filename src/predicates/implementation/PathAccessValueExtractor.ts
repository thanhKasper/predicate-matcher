import { IValueExtractor } from "../base/IValueExtractor";
import {
  EPredicateIdentifier,
  PathValue,
  TArrayIndex,
  TObjectCondition,
  TPathAccessor,
  TPredicate,
} from "../base/TPredicate";

export class PathAccessValueExtractor<T> implements IValueExtractor<
  T,
  PathValue<T, TPathAccessor<T>>
> {
  iterateOverPredicateConditions(
    callback: (
      expect: PathValue<T, TPathAccessor<T>>,
      actual: PathValue<T, TPathAccessor<T>>,
    ) => void,
    predicateKey: EPredicateIdentifier,
    actual: T,
    leafPredicate: TPredicate<TObjectCondition<T>>,
  ): void {
    console.log("Less Than Predicate: ", leafPredicate);
    const predicateObj = leafPredicate[predicateKey];
    if (!predicateObj) return;
    const predicateAccessorPaths = Object.keys(
      predicateObj,
    ) as TPathAccessor<T>[];

    predicateAccessorPaths.forEach((path) => {
      const expect = predicateObj[path];
      const actualValue = this.accessActualValue(actual, path);
      if (expect) {
        callback(expect, actualValue);
      }
    });
  }

  accessActualValue(
    actual: T,
    path: TPathAccessor<T>,
  ): PathValue<T, TPathAccessor<T>> {
    const fields = path.split(".");
    let current: any = actual;
    console.log(fields);
    console.log("Current:", current);
    for (const field of fields) {
      if (Array.isArray(current) && field.startsWith("[")) {
        const index = field.slice(1, -1) as TArrayIndex;
        if (index === "$first") {
          current = current[0];
        } else if (index === "$last") {
          current = current[current.length - 1];
        } else {
          const numIdx = Number(index);
          if (Number.isInteger(numIdx) && !isNaN(numIdx) && numIdx >= 0) {
            current = current[index];
          } else {
            throw new Error(
              "Invalid index, make sure it contains these value: number | '$last' | '$first'",
            );
          }
        }
      } else if (
        typeof current === "object" &&
        current &&
        current[field as keyof typeof current]
      ) {
        console.log("This is object");
        current = current[field];
        console.log("Current:", current);
      }
    }
    return current;
  }
}
