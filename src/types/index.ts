// src/types/index.ts

export type Id = string | number;

export type Task = {
  id: Id;
  columnId: Id;
  content: string;
};

export type Column = {
  id: Id;
  title: string;
};