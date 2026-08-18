// @ts-nocheck
export class LegalDocument {
  id: string;
  title: string;
  type: string;
  content: string;
  version: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(props: any) {
    this.id = props.id;
    Object.assign(this, props);
  }
}
