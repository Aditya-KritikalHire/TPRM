export class CreateContractDto {
  name: string;
  contractType: 'MSA' | 'DPA' | 'NDA' | 'SLA' | 'ORDER_FORM' | 'OTHER';

  vendorId: string; // ObjectId as string
  engagementId: string; // ObjectId as string

  status?: 'DRAFT' | 'ACTIVE' | 'EXPIRED' | 'TERMINATED';

  agreementSummary?: string;
  expiryDate?: string; // ISO date string (e.g. "2025-12-31")
  contractUrl?: string;

  attachmentUrls?: string[];
}
