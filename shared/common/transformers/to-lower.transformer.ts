import { Transform } from 'class-transformer';

export const ToLowerCase = () => Transform(({ value }) => value?.toLowerCase());
