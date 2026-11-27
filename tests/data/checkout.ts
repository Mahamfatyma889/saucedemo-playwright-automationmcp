export interface CheckoutInformationData {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}

export const validCheckoutInformation: CheckoutInformationData = {
  firstName: 'Alex',
  lastName: 'Tester',
  postalCode: '10001',
};
