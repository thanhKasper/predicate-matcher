import { TUnionPredicate } from "../base/TPredicate";

export type TAndPredicate<T> = {
  and: TUnionPredicate<T>[];
};
