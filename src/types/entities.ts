export interface Entity {
  id: string; name: string; status: string; description?: string; date?: string;
  email?: string; phone?: string; address?: string; customerId?: string; organizationId?: string;
  type?: string; time?: string; endTime?: string; guests?: number; amount?: number;
  category?: string; method?: string; packageId?: string; notes?: string; url?: string;
  visible?: boolean; featured?: boolean; services?: string[]; slug?: string; content?: string;
  title?: string; subtitle?: string; buttonText?: string; buttonLink?: string;
  alternateDate?: string; decoration?: string; extras?: string[]; kvkk?: boolean;
  deadline?: string; venue?: string; done?: boolean; order?: number; metaTitle?: string;
  metaDescription?: string; ogTitle?: string; ogDescription?: string; canonical?: string;
  indexable?: boolean; source?: string; rating?: number; isDemo?: boolean;
}
export interface BusinessSettings { name: string; phone: string; address: string; whatsapp: string; instagram: string; maps: string; currency: string; defaultTime: string; defaultEndTime: string }
export interface User extends Entity { email: string }
export interface Customer extends Entity { phone: string; email: string }
export interface Organization extends Entity { customerId: string; date: string; time: string; endTime: string; guests: number; amount: number; type: string }
export interface OrganizationCategory extends Entity { slug: string }
export interface VenueArea extends Entity {}
export interface ReservationRequest extends Entity { phone: string; type: string; date: string }
export interface Package extends Entity { services: string[]; visible: boolean }
export interface Service extends Entity { amount: number }
export interface OrganizationService extends Entity { organizationId: string; amount: number }
export interface Contract extends Entity { organizationId: string }
export interface ContractTemplate extends Entity { content: string }
export interface Payment extends Entity { organizationId: string; amount: number; method: string; date: string }
export interface PaymentSchedule extends Entity { organizationId: string; amount: number; deadline: string }
export interface Expense extends Entity { amount: number; category: string; date: string }
export interface Task extends Entity { organizationId: string; done: boolean }
export interface Note extends Entity { organizationId: string; content: string }
export interface MediaAsset extends Entity { url: string; category: string; visible: boolean }
export interface BlogPost extends Entity { slug: string; content: string; category: string }
export interface BlogCategory extends Entity {}
export interface CustomerReview extends Entity { rating: number; source: string; isDemo: boolean }
export interface FAQ extends Entity { content: string }
export interface WebsitePage extends Entity { slug: string }
export interface WebsiteSection extends Entity { title: string; subtitle: string; visible: boolean }
export interface SEOSettings extends Entity { metaTitle: string; metaDescription: string }
export interface ActivityLog extends Entity { date: string }
export const collections = ['customers','organizations','requests','packages','services','payments','expenses','contracts','templates','media','blog','reviews','faq','pages','sections','seo','tasks','notes','activity','categories','venues','schedules'] as const;
export type Collection = typeof collections[number];
export type DemoDatabase = Record<Collection,Entity[]> & { business: BusinessSettings };
