export abstract class BaseEntity<TProps = any> {
  protected readonly _id: string;
  protected readonly props: TProps;

  constructor(id: string, props: TProps) {
    this._id = id;
    this.props = props;
  }

  public get id(): string {
    return this._id;
  }

  public equals(object?: BaseEntity<TProps>): boolean {
    if (object == null || object == undefined) {
      return false;
    }
    if (this === object) {
      return true;
    }
    return this._id === object._id;
  }
}
