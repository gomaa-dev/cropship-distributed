// src/modules/supplier/application/commands/create-supplier.command.ts
import { SupplierType } from '@shared/domain/enums';

import { CreateFarmerCommand } from './create-farmer.command';
import { CreateWholesalerCommand } from './create-wholesaler.command';

export type CreateSupplierCommand =
  | ({ type: SupplierType.FARMER } & CreateFarmerCommand)
  | ({ type: SupplierType.WHOLESALER } & CreateWholesalerCommand);
