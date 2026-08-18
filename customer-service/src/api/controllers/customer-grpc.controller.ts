import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { 
  CreateCustomerUseCase, 
  FindCustomerByIdUseCase, 
  UpdateGatewayCustomerIdUseCase 
} from '../../application/use-cases/customer.use-cases';
import { 
  AddAddressUseCase, 
  UpdateAddressUseCase, 
  RemoveAddressUseCase, 
  SetDefaultAddressUseCase, 
  GetCustomerAddressUseCase, 
  GetCustomerAddressesUseCase 
} from '../../application/use-cases/address.use-cases';
import { SubscriptionOrchestrationService } from '../../application/use-cases/subscription.use-cases';
import { 
  AddToWishlistUseCase, 
  RemoveFromWishlistUseCase, 
  WishlistQueryService 
} from '../../application/use-cases/wishlist.use-cases';

@Controller()
export class CustomerGrpcController {
  constructor(
    private readonly createCustomer: CreateCustomerUseCase,
    private readonly findCustomerById: FindCustomerByIdUseCase,
    private readonly updateGatewayCustomerId: UpdateGatewayCustomerIdUseCase,
    private readonly addAddress: AddAddressUseCase,
    private readonly updateAddress: UpdateAddressUseCase,
    private readonly removeAddress: RemoveAddressUseCase,
    private readonly setDefaultAddress: SetDefaultAddressUseCase,
    private readonly getCustomerAddress: GetCustomerAddressUseCase,
    private readonly getCustomerAddresses: GetCustomerAddressesUseCase,
    private readonly subscriptionOrchestration: SubscriptionOrchestrationService,
    private readonly addToWishlist: AddToWishlistUseCase,
    private readonly removeFromWishlist: RemoveFromWishlistUseCase,
    private readonly wishlistQuery: WishlistQueryService
  ) {}

  @GrpcMethod('CustomerService', 'CreateCustomer')
  async handleCreateCustomer(data: any) { return this.createCustomer.execute(data); }

  @GrpcMethod('CustomerService', 'FindCustomerById')
  async handleFindCustomerById(data: any) { return this.findCustomerById.execute(data); }

  @GrpcMethod('CustomerService', 'UpdateGatewayCustomerId')
  async handleUpdateGatewayCustomerId(data: any) { return this.updateGatewayCustomerId.execute(data); }

  @GrpcMethod('CustomerService', 'AddAddress')
  async handleAddAddress(data: any) { return this.addAddress.execute(data); }

  @GrpcMethod('CustomerService', 'UpdateAddress')
  async handleUpdateAddress(data: any) { return this.updateAddress.execute(data); }

  @GrpcMethod('CustomerService', 'RemoveAddress')
  async handleRemoveAddress(data: any) { return this.removeAddress.execute(data); }

  @GrpcMethod('CustomerService', 'SetDefaultAddress')
  async handleSetDefaultAddress(data: any) { return this.setDefaultAddress.execute(data); }

  @GrpcMethod('CustomerService', 'GetCustomerAddress')
  async handleGetCustomerAddress(data: any) { return this.getCustomerAddress.execute(data); }

  @GrpcMethod('CustomerService', 'GetCustomerAddresses')
  async handleGetCustomerAddresses(data: any) { return this.getCustomerAddresses.execute(data); }

  @GrpcMethod('CustomerService', 'AddToWishlist')
  async handleAddToWishlist(data: any) { return this.addToWishlist.execute(data); }

  @GrpcMethod('CustomerService', 'RemoveFromWishlist')
  async handleRemoveFromWishlist(data: any) { return this.removeFromWishlist.execute(data); }

  @GrpcMethod('CustomerService', 'GetWishlist')
  async handleGetWishlist(data: any) { return this.wishlistQuery.getWishlist(data.customerId); }
}
