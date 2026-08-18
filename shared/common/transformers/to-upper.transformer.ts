import { Transform } from 'class-transformer';

export const ToUpperCase = () => Transform(({ value }) => value?.toUpperCase());
