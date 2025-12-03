export class UpdateContractDto {
  name?: string;
  contractType?: 'MSA' | 'DPA' | 'NDA' | 'SLA' | 'ORDER_FORM' | 'OTHER';

  vendorId?: string;
  engagementId?: string;

  status?: 'DRAFT' | 'ACTIVE' | 'EXPIRED' | 'TERMINATED';

  agreementSummary?: string;
  expiryDate?: string;
  contractUrl?: string;

  attachmentUrls?: string[];
}
